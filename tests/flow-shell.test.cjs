const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const html = readFileSync(join(__dirname, '../skills/toss-inspired-ux/assets/flow-shell.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const storageKey = 'flow-shell-answers';

// Run the real example script with a small DOM and history harness. The mock
// server request settles on demand so Back-before-response is deterministic.
function openFlow({ saved, step = null } = {}) {
  const entries = [step === null ? null : { step }];
  const storage = new Map(saved ? [[storageKey, JSON.stringify(saved)]] : []);
  const requests = [];
  let index = 0;
  let handlers;
  let nodes;

  function move(change) {
    if (index + change < 0 || index + change >= entries.length) return;
    index += change;
    handlers.popstate({ state: entries[index] });
  }

  const history = {
    get state() { return entries[index]; },
    replaceState(state) { entries[index] = state; },
    pushState(state) { entries.splice(++index, entries.length - index, state); },
    back() { move(-1); },
  };

  function node() {
    const attributes = new Map();
    return {
      events: {},
      textContent: '',
      addEventListener(name, callback) { this.events[name] = callback; },
      getAttribute(name) { return attributes.get(name) ?? null; },
      setAttribute(name, value) { attributes.set(name, value); },
      removeAttribute(name) { attributes.delete(name); },
      focus() {},
    };
  }

  function reload() {
    handlers = {};
    nodes = Object.fromEntries(['screen', 'flow', 'cta', 'back', 'toast', 'h1'].map(id => [id, node()]));
    nodes.toast.classList = { add() {}, remove() {} };
    nodes.screen.querySelector = () => nodes.h1;
    Object.defineProperty(nodes.screen, 'innerHTML', {
      set(markup) {
        delete nodes.field;
        delete nodes.error;
        nodes.h1.textContent = markup.match(/<h1[^>]*>(.*?)<\/h1>/)[1].replaceAll('&#39;', "'");
        const input = markup.match(/<input[^>]* value="([^"]*)">/);
        if (input) {
          nodes.field = node();
          nodes.field.value = input[1];
          nodes.error = node();
        }
      },
    });
    const context = vm.createContext({
      history,
      location: { pathname: '/signup', search: '' },
      window: {},
      document: {
        documentElement: { dataset: {} },
        getElementById: id => nodes[id],
        addEventListener() {},
      },
      sessionStorage: {
        getItem: key => storage.get(key) ?? null,
        setItem: (key, value) => storage.set(key, value),
      },
      addEventListener: (name, callback) => { handlers[name] = callback; },
      matchMedia: () => ({ matches: true }),
      setTimeout() {},
      clearTimeout() {},
      createAccount: answers => new Promise((resolve, reject) => { requests.push({ answers, resolve, reject }); }),
    });
    vm.runInContext(script, context);
    vm.runInContext('api.createAccount = createAccount', context);
  }

  reload();
  return {
    requests,
    reload,
    get current() { return history.state.step; },
    get cta() { return nodes.cta.textContent; },
    get busy() { return nodes.cta.getAttribute('aria-busy'); },
    get heading() { return nodes.h1.textContent; },
    get draft() { return nodes.field?.value; },
    get readOnly() { return nodes.field?.readOnly; },
    get toast() { return nodes.toast.textContent; },
    get persisted() { return JSON.parse(storage.get(storageKey)); },
    type(value) {
      assert.equal(nodes.field.readOnly, false);
      nodes.field.value = value;
      nodes.screen.events.input({ target: nodes.field });
    },
    submit() { return nodes.flow.events.submit({ preventDefault() {} }); },
    browserBack() { move(-1); },
    browserForward() { move(1); },
    buttonBack() { nodes.back.events.click(); },
  };
}

async function enterEmail(flow) {
  await flow.submit();
  flow.type('  Mina  ');
  await flow.submit();
  flow.type('mina@example.com');
}

test('an unsubmitted draft survives the Back button and reload', async () => {
  const flow = openFlow();
  await flow.submit();
  flow.type('  Mina ');
  flow.buttonBack();
  assert.equal(flow.current, 0);
  await flow.submit();
  assert.equal(flow.draft, '  Mina ');
  flow.reload();
  assert.equal(flow.current, 1);
  assert.equal(flow.draft, '  Mina ');
});

test('Back during submit keeps its destination and Forward shows the saved result', async () => {
  const flow = openFlow();
  await enterEmail(flow);
  const submission = flow.submit();
  assert.equal(flow.requests.length, 1);
  assert.equal(flow.requests[0].answers.name, 'Mina');
  assert.equal(flow.busy, 'true');
  await flow.submit();
  assert.equal(flow.requests.length, 1);
  flow.browserBack();
  assert.equal(flow.current, 1);
  assert.equal(flow.cta, 'Next');
  assert.equal(flow.busy, null);
  flow.requests[0].resolve();
  await submission;
  assert.equal(flow.current, 1);
  assert.equal(flow.cta, 'View result');
  assert.equal(flow.readOnly, true);
  flow.browserForward();
  assert.equal(flow.current, 3);
  assert.equal(flow.heading, "You're in, Mina");
  assert.equal(flow.requests.length, 1);
});

test('successful submit replaces the form entry and Done clears answers without resetting completion', async () => {
  const flow = openFlow();
  await enterEmail(flow);
  const submission = flow.submit();
  flow.requests[0].resolve();
  await submission;
  assert.equal(flow.current, 3);
  flow.browserBack();
  assert.equal(flow.current, 1);
  assert.equal(flow.cta, 'View result');
  assert.equal(flow.readOnly, true);
  await flow.submit();
  await flow.submit();
  assert.deepEqual(flow.persisted, { answers: {}, completed: true });
  flow.reload();
  assert.equal(flow.heading, "You're in");
  assert.equal(flow.requests.length, 1);
  flow.browserBack();
  flow.browserBack();
  assert.equal(flow.current, 0);
});

test('a failed submission allows a retry with the same input', async () => {
  const flow = openFlow();
  await enterEmail(flow);
  const submission = flow.submit();
  flow.requests[0].reject(new Error('Try again in a moment.'));
  await submission;
  assert.equal(flow.current, 2);
  assert.equal(flow.toast, 'Try again in a moment.');
  assert.equal(flow.busy, null);
  assert.equal(flow.draft, 'mina@example.com');
  assert.equal(flow.readOnly, false);
  const retry = flow.submit();
  assert.equal(flow.requests.length, 2);
  flow.requests[1].resolve();
  await retry;
  assert.equal(flow.current, 3);
});

test('a valid draft from an earlier release cannot skip submission', () => {
  const flow = openFlow({ saved: { name: 'Mina', email: 'mina@example.com' }, step: 3 });
  assert.equal(flow.current, 2);
  assert.equal(flow.cta, 'Create my account');
  assert.equal(flow.draft, 'mina@example.com');
  assert.equal(flow.requests.length, 0);
});

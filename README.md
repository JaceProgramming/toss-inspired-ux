# toss-inspired-ux

토스가 공개한 디자인 원칙에서 영감을 받아 만든 AI 에이전트용 UI/UX 가이드예요.
Claude, ChatGPT, Codex 등에서 화면 흐름을 설계하거나 기존 화면을 리뷰하고 UX 문구를 다듬을 때 쓸 수 있어요.

> **비공식 프로젝트예요.** 토스(비바리퍼블리카)와 관련이 없고, 토스의 로고·폰트·아이콘·컴포넌트를 포함하지 않아요. 토스가 공개한 글과 가이드를 읽고 원칙을 직접 다시 정리했어요. 출처는 [SOURCES.md](SOURCES.md)에 있어요.

[English](#english)

## 무엇이 달라지나요

에이전트에게 "회원가입 화면 만들어 줘"라고 하면 보통 입력 칸 여러 개와 버튼이 한 화면에 나열돼요. 이 Skill을 설치하면 에이전트가 화면을 그리기 전에 먼저 흐름을 설계해요.

- **한 화면에 한 가지 일.** 화면마다 목적 하나, 주요 버튼 하나.
- **가치 먼저, 비용은 나중에.** 입력이나 권한을 요청하기 전에 무엇을 얻는지 보여 줘요.
- **3초 안에 답할 수 있는 질문.** 시스템이 알 수 있는 건 묻지 않고, 추천과 기본값을 줘요.
- **끊기지 않는 화면 전환.** 이전에 입력한 내용이 계속 보이고, 뒤로 가기는 항상 뒤로 가고, 빈 화면이나 갑작스러운 팝업이 없어요.
- **이유 있는 모션.** 정지 화면으로 충분하면 넣지 않고, 넣을 땐 방향·시간·감속 규칙을 지켜요.
- **말하듯 쓴 문구.** 한국어는 해요체, 능동형, 긍정형으로 쓰고, 버튼은 누르면 일어나는 일을 말해요.
- **길을 알려 주는 에러 메시지.** 무슨 일인지, 왜 그런지, 지금 할 수 있는 일.
- **다크패턴 없음.** 진입을 막는 팝업, 뒤로 가기 가로채기, 거절할 수 없는 화면을 만들지 않아요.
- **접근성 기본.** 큰 글씨, 스크린 리더, 동작 줄이기 설정에서도 쓸 수 있게 만들어요.

### 예시: 결제 화면 리뷰하고 고치기

문제를 일부러 심어 둔 테스트용 결제 화면을 주고 "UX 리뷰하고 고쳐 줘"라고 요청한 결과예요.

| 원본 (테스트용으로 만든 화면) | Skill을 적용해 고친 화면 |
|---|---|
| <img src="docs/checkout-before.png" width="220" alt="진입하자마자 할인 팝업이 뜨고, 가짜 타이머와 미리 체크된 옵션이 있는 결제 화면"> | <img src="docs/checkout-after.png" width="640" alt="플랜 선택, 배송지, 카드, 약관, 결제 확인으로 나뉜 다섯 단계 화면"> |

진입 팝업, 가짜 타이머, 미리 체크된 옵션과 동의, 뒤로 가기 가로채기를 없애고, 한 화면에 몰려 있던 입력을 다섯 단계로 나눴어요. 마지막 화면은 오늘 낼 금액과 다음 달부터 낼 금액, 해지 방법을 결제 전에 보여 줘요.

## 설치

### Skill ZIP 받기

[GitHub Releases](https://github.com/JaceProgramming/toss-inspired-ux/releases)에 `toss-inspired-ux-v0.2.0.zip`이 있으면 다운로드하세요. 이 파일에는 `toss-inspired-ux/` 폴더 아래에 `SKILL.md`, 참고 문서, 예제, MIT 라이선스가 함께 들어 있어요.

릴리스 파일이 아직 없다면 Python 3으로 현재 버전의 ZIP을 만들 수 있어요. 저장소를 내려받고 루트에서 실행하세요.

```bash
git clone https://github.com/JaceProgramming/toss-inspired-ux.git
cd toss-inspired-ux
python3 scripts/package_skill.py
```

v0.2.0 소스에서 실행하면 `dist/toss-inspired-ux-v0.2.0.zip`이 만들어져요.

### Claude 웹과 데스크톱

1. Claude 설정에서 **Code execution and file creation** 또는 **Create and edit files**를 켜세요. Team·Enterprise 계정은 조직의 정책이 적용돼요.
2. **Plugins → Add → Upload plugin**에서 Skill ZIP을 올리세요. 사이드바에 **Customize**가 보이면 **Customize → Skills → + → Create skill → Upload a skill**을 사용하세요.
3. Skill을 활성화하고 새 대화에서 아래 [사용 예시](#사용법) 중 하나를 요청하세요.

[Claude의 Skill 공식 안내](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

### ChatGPT

**개인 Skill 업로드** 메뉴가 보이면 **Plugins → Skills → Add → Upload from your computer**에서 위의 Skill ZIP을 선택하세요. 업로드 후 Skill 상세 화면의 **Try in chat**으로 새 대화에서 사용할 수 있어요. 메뉴는 계정과 워크스페이스 설정에 따라 달라요. 이번 검증에서는 ChatGPT Pro 웹 환경에서 이 경로를 사용했어요. [ChatGPT Skill 공식 안내](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

**워크스페이스 배포**는 관리자가 **Admin → Plugins → Add → Import marketplace**에서 이 저장소의 루트 URL을 입력하고 `Path`를 비워 진행할 수 있어요. 가져온 플러그인은 설치 권한을 부여받은 멤버가 사용할 수 있어요. 외부 독자에게 공개하는 ChatGPT·Codex 공용 디렉터리에는 별도의 제출과 심사가 필요해요. [워크스페이스 가져오기](https://learn.chatgpt.com/docs/enterprise/plugin-management#configure-a-marketplace-sync) · [공용 디렉터리 제출](https://developers.openai.com/plugins/deploy/submission)

### Claude Code

터미널에서 두 명령을 순서대로 실행하세요.

```bash
claude plugin marketplace add JaceProgramming/toss-inspired-ux
claude plugin install toss-inspired-ux@toss-inspired-ux
```

Claude Code 세션 안에서는 `/plugin marketplace add JaceProgramming/toss-inspired-ux` 다음에 `/plugin install toss-inspired-ux@toss-inspired-ux`를 입력해요.

### Codex

```bash
codex plugin marketplace add JaceProgramming/toss-inspired-ux
codex plugin add toss-inspired-ux@toss-inspired-ux
```

Codex IDE 확장에서는 아래 직접 복사 경로를 사용하세요. [Codex 플러그인 지원 범위](https://learn.chatgpt.com/docs/plugins#use-plugins-from-a-supported-surface)

### 직접 복사와 다른 코딩 에이전트

이 저장소의 `skills/toss-inspired-ux` 폴더 전체를 아래 위치에 복사하세요. 예를 들어 Codex 프로젝트에서 `SKILL.md`는 `.agents/skills/toss-inspired-ux/SKILL.md`에 있어야 해요.

| 에이전트 | 내 모든 프로젝트 | 한 프로젝트만 |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `<프로젝트>/.claude/skills/` |
| Codex | `~/.agents/skills/` | `<프로젝트>/.agents/skills/` |
| VS Code GitHub Copilot | `~/.copilot/skills/` | `<프로젝트>/.github/skills/` |

Cursor/Grok Build나 Gemini CLI처럼 Agent Skills를 지원하는 에이전트에서도 같은 폴더를 쓸 수 있어요. 각 앱의 Skill 위치를 확인하세요. [Agent Skills 사양](https://agentskills.io/specification) · [Cursor/Grok Build](https://docs.grok.com/build/agents-window/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/#discovery-tiers) · [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference#_skill-locations)

`gh skill`을 지원하는 GitHub CLI에서는 프로젝트 폴더에서 아래처럼 설치할 수도 있어요. 대상에 따라 `codex`를 `claude-code`, `cursor`, `gemini-cli` 등으로 바꾸세요. 모든 프로젝트에서 쓰려면 `--scope user`를 추가하세요. [GitHub CLI 안내](https://cli.github.com/manual/gh_skill_install)

```bash
gh skill install JaceProgramming/toss-inspired-ux toss-inspired-ux --agent codex
```

## 사용법

UI 작업을 요청하면 에이전트가 요청에 맞는 Skill을 선택할 수 있어요. 요청에 "토스"가 들어갈 필요는 없어요.

```
회원가입 플로우 만들어 줘. 이름, 휴대폰 번호, 약관 동의를 받아야 해.
```

```
이 결제 화면 UX 리뷰해 줘.
```

```
결제 실패했을 때 보여 줄 에러 메시지 써 줘. 카드 한도 초과, 네트워크 오류, 점검 중.
```

직접 부르려면 Claude Code 플러그인에서는 `/toss-inspired-ux:toss-inspired-ux`, Codex에서는 `$toss-inspired-ux`를 입력하세요. Claude Code에서 폴더로 설치했다면 `/toss-inspired-ux`를 써요.

이미 디자인 시스템이 있는 프로젝트라면 그 컴포넌트와 색상은 그대로 두고, 화면 구조·흐름·문구·동작에만 이 원칙을 적용해요.

## 들어 있는 것

```
skills/toss-inspired-ux/
├── SKILL.md                     핵심 규칙과 작업 순서 (에이전트가 항상 읽는 부분)
├── assets/
│   └── flow-shell.html          단계형 흐름의 동작 예제 (뒤로 가기, 전환, 로딩 버튼, 토스트)
└── references/                  필요할 때만 읽는 세부 문서
    ├── principles.md            제품 원칙 10가지와 적용 방법
    ├── screen-patterns.md       질문 화면, 폼, 동의, 확인, 결과, 목록 등 화면 패턴
    ├── flow-continuity.md       화면 전환의 연속성, 모션 규칙, 로딩 처리
    ├── motion-recipes.md        웹·React Native·SwiftUI·Compose·Flutter 구현 코드
    ├── ux-writing.md            문구 원칙, 에러 메시지, 알림 문구
    ├── ux-writing-ko.md         한국어 문구 규칙 (해요체, 능동형, 긍정형, 표기)
    ├── visual-defaults.md       디자인 시스템이 없을 때 쓰는 기본 토큰
    ├── accessibility.md         접근성과 시니어 사용자 고려 사항
    ├── dark-patterns.md         다크패턴 목록과 대안
    └── review-checklist.md      기존 화면을 리뷰하는 기준과 보고 형식
```

에이전트용 문서는 영어로, 한국어 문구 규칙은 한국어로 썼어요.

## 검증한 것

### v0.2.0

- Claude Code 2.1.345에서 마켓플레이스를 추가하고 플러그인을 설치한 뒤, v0.2.0이 활성화된 상태로 표시되는지 확인했어요.
- Skill ZIP을 두 번 만들어 결과가 일치하는지, 들어 있는 13개 파일이 원본과 일치하는지 확인했어요.
- `flow-shell.html`의 테스트 5개가 통과했어요. 입력 복원, 요청 중 뒤로 가기, 중복 전송 방지, 실패 후 재시도, 이전 버전 초안 복구를 확인해요. 저장소 루트에서 `node --test tests/flow-shell.test.cjs`를 실행하세요.
- 헤드리스 Chrome 158에서 브라우저 뒤로·앞으로 가기, 새로고침, 중복 전송 방지, 실패 후 재시도와 동작 줄이기 설정을 확인했어요.
- Claude와 ChatGPT 웹에 같은 ZIP을 올려 새 대화에서 Skill을 호출했어요. 두 서비스 모두 `references/review-checklist.md`의 세 항목과 검사 절차를 원문대로 인용했어요.

### v0.1.0

- **설치.** Claude Code 2.1.293과 Codex CLI 0.160.1에서 마켓플레이스 추가, 플러그인 설치, Skill 인식을 확인했어요.
- **코드 예제.** 참고 문서의 웹 예제와 `flow-shell.html`을 헤드리스 Chrome 155에서 실행해 확인했어요(화면 전환, 뒤로 가기, 바텀시트, 토스트, 동작 줄이기, 다크 모드). React Native, SwiftUI, Compose, Flutter 예제는 실행해 보지 못했어요.
- **효과.** 같은 과제를 Skill을 적용한 에이전트와 적용하지 않은 에이전트에게 한 번씩 맡기고, 미리 정한 기준으로 채점했어요.

| 과제 | 모델 | Skill 적용 | 미적용 |
|---|---|---|---|
| 회원가입 플로우 만들기 | Claude Opus 5.5 | 13/13 | 13/13 |
| 결제 화면 리뷰하고 고치기 | Claude Opus 5.5 | 18/18 | 17/18 |
| 에러 메시지 쓰기 | Claude Opus 5.5 | 8/8 | 8/8 |
| 회원가입 플로우 만들기 | Claude Haiku 4.5 | 10/13 | 5/13 |

읽을 때 주의할 점이에요.

- **큰 모델은 Skill 없이도 잘해요.** Opus는 미적용 버전도 기준을 거의 다 통과했어요. 차이는 점수가 아니라 구조에서 났어요. 위 결제 화면 예시처럼 긴 폼을 단계로 나누고, 리뷰를 "어디, 원칙, 사용자가 겪는 일, 고치는 방법"과 문구 전후 표로 정리한 쪽이 Skill 적용 버전이에요.
- **작은 모델에서 차이가 커요.** Haiku 미적용 버전은 휴대폰 인증 단계에서 막혀 가입을 끝낼 수 없었어요. 다만 Skill을 적용해도 작은 모델은 구현 버그를 냈어요. 테스트 뒤 Skill을 고쳐 다시 돌린 실행(11/13)에서는 뒤로 가기와 약관 표기는 고쳐졌지만, 약관 화면에서 스크립트 오류로 진행이 막혔어요. 결과물은 직접 실행해서 확인하세요.
- **토큰이 더 들어요.** 세 과제에서 5%, 54%, 60% 더 썼어요. 참고 문서를 읽는 비용이에요. 테스트 뒤 과제별로 읽을 문서를 좁히도록 고쳤지만, 고친 뒤의 비용을 Opus로 다시 재지는 않았어요.
- **과제당 한 번씩만 실행했어요.** 편차는 알 수 없으니 방향을 보는 정도로만 읽어 주세요.
- **Codex에서는 설치만 확인했어요.** 결과물 품질은 Claude 모델로만 비교했어요.

## 알아 둘 점

- **토스의 공식 디자인 시스템이 아니에요.** 토스가 공개한 글에서 원칙을 읽고 직접 다시 쓴 가이드예요. 토스의 문장, 그래픽, 컴포넌트를 옮겨 오지 않았어요.
- **토스처럼 보이게 만드는 도구가 아니에요.** 토스의 색상, 폰트, 아이콘은 들어 있지 않아요. 만드는 제품의 브랜드를 그대로 쓰고, 토스의 사고방식만 가져와요.
- **모션 시간, 간격, 색상 같은 수치는 토스의 스펙이 아니에요.** 토스는 모션에 대한 생각을 공개했지만 수치는 공개하지 않았어요. 이 가이드의 수치는 플랫폼에서 널리 쓰는 기본값이에요.
- **앱인토스 미니앱을 만든다면** 토스의 [공식 가이드](https://developers-apps-in-toss.toss.im/)가 우선이에요.
- 코드 품질과 접근성 구현은 토스가 직접 공개한 [frontend-fundamentals](https://github.com/toss/frontend-fundamentals) 플러그인과 함께 쓰면 좋아요.

## 라이선스

[MIT](LICENSE). 이 저장소의 글과 코드에 적용돼요. "토스"와 "Toss"는 비바리퍼블리카의 상표이고, 이 저장소는 그 이름을 출처를 밝히는 용도로만 써요.

---

## English

An agent skill for Claude, ChatGPT, Codex, and other assistants. It draws on the design principles Toss has shared publicly to help you plan product flows, review existing interfaces, and write UX copy. The guidance covers one task per screen, value before cost, continuous screen transitions, purposeful motion, plain language, helpful errors, and dark pattern alternatives.

**Unofficial.** Not affiliated with Toss or Viva Republica. It contains no Toss assets and restates published ideas in its own words. See [SOURCES.md](SOURCES.md). Numeric defaults (motion timing, spacing, colours) are common platform conventions, not Toss specifications.

### Get the skill ZIP

Download `toss-inspired-ux-v0.2.0.zip` from [GitHub Releases](https://github.com/JaceProgramming/toss-inspired-ux/releases) when the asset is available. The archive contains the `toss-inspired-ux/` folder with `SKILL.md`, references, examples, and the MIT license.

If the release asset is unavailable, build the archive from the repository root with Python 3.

```bash
git clone https://github.com/JaceProgramming/toss-inspired-ux.git
cd toss-inspired-ux
python3 scripts/package_skill.py
```

The command writes `dist/toss-inspired-ux-v0.2.0.zip` when run from the v0.2.0 source.

### Claude web and desktop

1. In Claude settings, turn on **Code execution and file creation** or **Create and edit files**. Organization policies apply to Team and Enterprise accounts.
2. Go to **Plugins → Add → Upload plugin** and select the skill ZIP. If your sidebar shows **Customize**, go to **Customize → Skills → + → Create skill → Upload a skill**.
3. Enable the skill and start a new chat. For example, ask Claude to review a checkout flow or write a Korean error message.

[Claude Skills guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

### ChatGPT

**Upload a personal skill** via **Plugins → Skills → Add → Upload from your computer** if the menu is available. Select the skill ZIP above, then open the uploaded skill and choose **Try in chat**. Availability depends on your account and workspace settings. We verified this path on ChatGPT Pro on the web. [ChatGPT Skills guide](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

**Import for a workspace** as an admin via **Admin → Plugins → Add → Import marketplace**. Enter this repository's root URL and leave `Path` blank. Workspace members need permission to install the imported plugin. Listing in the public ChatGPT and Codex directory requires a separate submission and review. [Workspace import](https://learn.chatgpt.com/docs/enterprise/plugin-management#configure-a-marketplace-sync) · [Public directory submission](https://developers.openai.com/plugins/deploy/submission)

### Claude Code

```bash
claude plugin marketplace add JaceProgramming/toss-inspired-ux
claude plugin install toss-inspired-ux@toss-inspired-ux
```

In a Claude Code session, run `/plugin marketplace add JaceProgramming/toss-inspired-ux` followed by `/plugin install toss-inspired-ux@toss-inspired-ux`.

### Codex

```bash
codex plugin marketplace add JaceProgramming/toss-inspired-ux
codex plugin add toss-inspired-ux@toss-inspired-ux
```

For the Codex IDE extension, use the manual install below. [Codex plugin availability](https://learn.chatgpt.com/docs/plugins#use-plugins-from-a-supported-surface)

### Manual install and other coding agents

Copy the entire `skills/toss-inspired-ux` folder to one of the locations below. For example, in a Codex project the entry point is `.agents/skills/toss-inspired-ux/SKILL.md`.

| Agent | All projects | One project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `<project>/.claude/skills/` |
| Codex | `~/.agents/skills/` | `<project>/.agents/skills/` |
| VS Code GitHub Copilot | `~/.copilot/skills/` | `<project>/.github/skills/` |

The same folder also works with agents that support Agent Skills. Check the app's skill locations. [Agent Skills specification](https://agentskills.io/specification) · [Cursor/Grok Build](https://docs.grok.com/build/agents-window/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/#discovery-tiers) · [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference#_skill-locations)

If your GitHub CLI supports `gh skill`, run this command in your project directory. Swap `codex` for your agent, such as `claude-code`, `cursor`, or `gemini-cli`. Add `--scope user` to install for all projects. [GitHub CLI manual](https://cli.github.com/manual/gh_skill_install)

```bash
gh skill install JaceProgramming/toss-inspired-ux toss-inspired-ux --agent codex
```

Invoke it directly with `/toss-inspired-ux:toss-inspired-ux` for the Claude Code plugin, `/toss-inspired-ux` for a Claude Code folder install, or `$toss-inspired-ux` in Codex.

The skill is written in English. Korean copywriting rules live in a Korean reference file and apply only when the product's interface is in Korean.

For v0.2.0, we installed and enabled the plugin in Claude Code 2.1.345 and verified that two ZIP builds produced the same archive containing all 13 files. All five `flow-shell.html` regression tests passed. Run them from the repository root with `node --test tests/flow-shell.test.cjs`. We also exercised browser Back and Forward, reload, duplicate submission prevention, error recovery, and reduced motion in headless Chrome 158.

We uploaded the same ZIP to Claude and ChatGPT on the web and used the installed skill in a new conversation on each service. Both quoted three matching checks from `references/review-checklist.md`. The earlier installation, examples, and quality checks are documented under [v0.1.0](#v010).

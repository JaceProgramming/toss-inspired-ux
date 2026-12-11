"""Build the standalone Agent Skill ZIP from the current checkout."""

import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def main():
    root = Path(__file__).resolve().parents[1]
    manifest = json.loads((root / "plugin.json").read_text(encoding="utf-8"))
    name = manifest["name"]
    skill = root / "skills" / name
    if not (skill / "SKILL.md").is_file():
        raise SystemExit(f"Missing skill entry point: {skill / 'SKILL.md'}")

    entries = {
        path.relative_to(skill.parent).as_posix(): path
        for path in skill.rglob("*")
        if path.is_file() and not any(part.startswith(".") for part in path.relative_to(skill).parts)
    }
    entries[f"{name}/LICENSE"] = root / "LICENSE"

    output = root / "dist" / f"{name}-v{manifest['version']}.zip"
    output.parent.mkdir(exist_ok=True)
    with ZipFile(output, "w") as archive:
        for archive_path, source in sorted(entries.items()):
            archive.writestr(ZipInfo(archive_path), source.read_bytes(), compress_type=ZIP_DEFLATED)
    print(output)


if __name__ == "__main__":
    main()

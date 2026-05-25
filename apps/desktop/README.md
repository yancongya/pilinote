# PiliNote Desktop Packaging

## Install dependencies

```bash
pnpm --dir apps/desktop install
```

## Local desktop development

```bash
pnpm --dir apps/desktop dev
```

This starts:
- `apps/web` dev server (`http://127.0.0.1:5173`)
- `apps/api` uvicorn server (`http://127.0.0.1:8000`)
- Electron shell

## Package app (unsigned)

```bash
pnpm --dir apps/desktop pack:mac
pnpm --dir apps/desktop pack:win
pnpm --dir apps/desktop pack:linux
```

Each `pack:*` command now runs full preflight automatically:
- build web
- build/sync backend binary for that platform
- verify required inputs
- run electron-builder

## Frontend artifact policy (`web-dist`)

- `apps/desktop/web-dist/` is a build artifact and is intentionally **not committed**.
- Before packaging, always generate the latest frontend bundle from `apps/web`.

If you only want preflight without packaging:

```bash
pnpm --dir apps/desktop prepare:mac
pnpm --dir apps/desktop prepare:win
pnpm --dir apps/desktop prepare:linux
```

## Backend binary expectations

Before packaging, provide API executables:

- `apps/desktop/resources/backend/mac/pilinote-api-macos`
- `apps/desktop/resources/backend/win/pilinote-api.exe`

Manual helper commands (normally not needed because `pack:*` already calls them):

```bash
pnpm --dir apps/desktop build:api:mac
pnpm --dir apps/desktop build:api:win
pnpm --dir apps/desktop sync:api:mac
pnpm --dir apps/desktop sync:api:win
```

`pack:mac` / `pack:win` now run build+sync automatically.

## Docs launcher binary

Build a standalone docs launcher binary (serves `apps/docs/.vitepress/dist`):

```bash
./build-docs-binary.command mac
./build-docs-binary.command win
./build-docs-binary.command linux
```

Output locations:

- `apps/desktop/resources/docs/mac/`
- `apps/desktop/resources/docs/win/`
- `apps/desktop/resources/docs/linux/`

One-click full packaging from repo root:

```bash
./pack-installers.command
```

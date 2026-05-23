# Contributing

Thanks for taking the time to contribute. This document covers the workflow and conventions for the PixelMeet frontend.

## Prerequisites

- **Node.js** 20+
- **pnpm** 10+ (required — this repo is pnpm-only; do not use `npm` or `yarn`)

## Setup

```bash
git clone https://github.com/FizanMuhammedFaisal/pixelmeet-frontend.git
cd pixelmeet-frontend
pnpm install
cp .env.example .env   # then fill in the values
pnpm dev
```

## Before opening a PR

Run all three locally:

```bash
pnpm typecheck   # tsc --noEmit
pnpm lint        # eslint
pnpm build       # full production build
```

Husky runs hooks on commit; do **not** bypass them with `--no-verify`.

## Branching

- `main` — stable
- Feature branches: `feat/<short-name>`
- Fix branches: `fix/<short-name>`
- Chore/docs branches: `chore/<short-name>`, `docs/<short-name>`

Keep branches focused — one logical change per PR.

## Commit conventions

This repo uses **commitlint** with the conventional config (see `commitlint.config.ts`). Use `pnpm commit` to launch the interactive commitizen prompt, or write commits manually in the form:

```
<type>(<scope>): <subject>
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

Examples:

- `feat(auth): add OTP resend cooldown`
- `fix(mapEditor): prevent layer drag past last index`
- `refactor(api): collapse axios interceptors`
- `docs(readme): document VITE_S3_BASE_URL`

Subject: imperative mood, max ~50 chars, no trailing period.

## Code style

- TypeScript strict mode — no `any` unless unavoidable; prefer `unknown` + narrowing.
- Prettier formats on save (`.prettierrc` is in the repo). Run `pnpm format` to apply repo-wide.
- ESLint must pass. Add ignore comments only with a justification on the same line.
- No `console.log` in committed code. Use `console.warn` / `console.error` for genuine warnings.
- Import paths: use the `@/` alias for anything inside `src/`. No deep relative imports like `../../../shared/...`.

## Project structure

The canonical layout is documented in [`docs/projectStructure.md`](docs/projectStructure.md). New code should fit one of:

- `src/features/<feature>/` — feature-scoped (components, hooks, services, schema)
- `src/shared/` — used by 2+ features
- `src/components/ui/` — only for shadcn-style primitives
- `src/app/` — providers, routes, global stores

Avoid putting feature-specific logic in `src/shared/` "just in case."

## UI conventions

- Use the existing primitives in `src/components/ui/` before introducing a new dependency.
- Use Tailwind tokens (`bg-background`, `text-foreground`, `bg-destructive/10`, etc.) — never raw hex.
- For empty / error / success placeholders, reuse `empty-state.tsx`, `error-state.tsx`, `succes-state.tsx`.

## Reporting issues

Open an issue with: what you expected, what you saw, steps to reproduce, browser/OS. Screenshots help a lot for editor/game bugs.

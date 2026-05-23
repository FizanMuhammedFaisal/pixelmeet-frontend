# PixelMeet — Frontend

A 2D virtual collaborative platform inspired by Gather.town. Real-time social interactions in customizable pixel-art spaces.

This repo is the **frontend** (React + TypeScript + Vite). The backend lives separately.

## Status

Active development. Implemented surfaces:

- **Game world** — players spawn in a tile-based world and move an avatar. Built with Phaser.
- **Map editor** — admin tool for building/editing maps (layers, tilesets, tiles, brushes, dnd-kit-powered panels). Built with Pixi.js + `pixi-viewport` + `@pixi/tilemap`.
- **Auth** — email/password + Google OAuth, password reset, OTP verification.
- **Admin dashboard** — assets, tags, categories, maps, users, avatars, settings.

Planned (not yet implemented in this repo): WebRTC proximity audio/video, in-world chat.

## Tech stack

- **Build**: Vite 7
- **Language**: TypeScript 5.8 (strict)
- **UI**: React 19, Tailwind CSS v4, shadcn-style components, Radix primitives, lucide-react
- **State**: Zustand 5 (in-memory; no persist), Tanstack Query 5
- **Forms & validation**: react-hook-form 7 + Zod 4
- **Routing**: react-router v7
- **Game engine**: Phaser 3 (world), Pixi.js 8 (map editor)
- **Auth**: `@react-oauth/google`, axios with refresh-token interceptor

## Getting started

This project uses **pnpm** (declared via `packageManager` in `package.json`). Do not use npm or yarn — the lockfile is `pnpm-lock.yaml`.

```bash
# install
pnpm install

# dev server
pnpm dev

# typecheck only
pnpm typecheck

# lint
pnpm lint

# production build (runs tsc -b first)
pnpm build

# preview production build
pnpm preview
```

## Configuration

Copy `.env.example` to `.env` and fill in:

```env
VITE_BACKEND_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
VITE_S3_BASE_URL=https://your-bucket.s3.region.amazonaws.com
```

`.env` is gitignored.

## Project layout

See [`docs/projectStructure.md`](docs/projectStructure.md) for the canonical folder layout. High-level:

```
src/
├── app/          # providers, routes, guards, global zustand stores
├── api/          # axios config + endpoint constants
├── components/ui # shadcn-style primitives
├── features/     # feature-scoped code (auth, game, mapEditor, dashboard, space)
├── pages/        # thin route wrappers (admin, user)
└── shared/       # cross-feature: layout, hooks, lib, services, schema, types
```

## Game controls

World:

- **WASD / Arrow keys** — move avatar
- **E** — interact
- **Space** — action
- **Tab** — open menu
- **V** — toggle video
- **N** — toggle microphone

Map editor: hotkeys are defined in `src/features/mapEditor/components/Editor/ToolControls.ts`.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for commit conventions and workflow. This repo uses commitlint + husky; commits must follow Conventional Commits.

## Links

- [Project structure](docs/projectStructure.md)
- [Issues](https://github.com/FizanMuhammedFaisal/pixelmeet-frontend/issues)

# Workspace

## Overview

pnpm workspace monorepo using TypeScript. This is the **Jatek Platform** — a food delivery platform (similar to Uber Eats) with 3 Expo mobile apps and a shared API server.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo (React Native)

## Apps

| Artifact | Kind | Description | Source Code | Port |
|---|---|---|---|---|
| Jatek (Client) | mobile | Customer-facing ordering app | `temp-client/artifacts/jatek-mobile/` | 25896 |
| Jatek Driver | mobile | Driver delivery app | `temp-driver/artifacts/jatek-driver/` | 21669 |
| Marchand | web* | Merchant/restaurant management app | `temp-merchant/artifacts/marchand/` | Metro: 20480 |
| API Server | api | Shared backend Express API | `artifacts/api-server/` | 8080 |

> *Marchand is registered as `kind=web` (Replit limit: max 2 mobile artifacts). A health-check HTTP server runs on port 20471 via `artifacts/marchand/start.mjs`. The actual Expo Metro bundler runs on port 20480 as a child process with auto-restart.

## Architecture

- **Client app** (Jatek): Consumer-facing — browse restaurants, place orders, track delivery
- **Driver app** (Jatek Driver): Driver-facing — accept/manage deliveries, navigation
- **Merchant app** (Marchand): Restaurant-facing — manage menu, orders, availability
- **API Server**: Shared backend at `/api` path, OpenAPI-first with Drizzle ORM

## Expo App Access (Phone)

- **Jatek (Client)**: Uses `exp+jatek-mobile://` development build scheme via expo-domain routing
- **Jatek Driver**: Uses `exp://` Expo Go scheme via expo-domain routing
- **Marchand**: Metro bundler QR code is shown in the `artifacts/marchand: web` workflow logs — scan with Expo Go

## Source Code Layout

All 3 Expo apps are cloned from private GitHub repos into temp directories and run from there:
- `temp-client/artifacts/jatek-mobile/` — Client (has node_modules)
- `temp-driver/artifacts/jatek-driver/` — Driver (has node_modules)
- `temp-merchant/artifacts/marchand/` — Merchant (has node_modules)

The `artifacts/jatek-mobile/` and `artifacts/jatek-driver/` dirs are stubs (no node_modules) — the real code runs from `temp-*`.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

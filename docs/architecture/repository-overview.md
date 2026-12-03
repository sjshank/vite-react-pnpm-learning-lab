# Repository Overview

## Scope and evidence

This document describes repository contents and behavior visible in source/configuration. It does not infer production infrastructure from local development settings. The repository's [Copilot instructions](../../.github/copilot-instructions.md) describe an enterprise monorepo, Hexagonal Architecture, and AWS, but those statements are guidance; the implementation evidence below is smaller and demo-oriented.

## Workspace inventory

The pnpm workspace includes `apps/*` and `packages/*`, as configured in [`pnpm-workspace.yaml`](../../pnpm-workspace.yaml). The repository root uses pnpm 12.18.0 and Turbo; its [`package.json`](../../package.json) exposes `build`, `lint`, `typecheck`, `task:graph`, and `all` scripts. `all` runs Turbo typecheck, lint, and build. [`turbo.json`](../../turbo.json) makes package builds depend on dependency builds, typechecks depend on dependency typechecks, and marks `dev` tasks persistent and uncached.

### Applications

| Application           | Runtime responsibility                                                                              | Main source/configuration                                                                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@learning/app-web`   | React/Vite browser host. Renders demonstrations, loads the tasks remote, and requests `/api/tasks`. | [`apps/web/src/main.tsx`](../../apps/web/src/main.tsx), [`apps/web/src/App.tsx`](../../apps/web/src/App.tsx), [`apps/web/vite.config.ts`](../../apps/web/vite.config.ts)               |
| `@learning/app-tasks` | React/Vite standalone UI and Module Federation remote exposing task and greeting components.        | [`apps/tasks/src/main.tsx`](../../apps/tasks/src/main.tsx), [`apps/tasks/src/index.ts`](../../apps/tasks/src/index.ts), [`apps/tasks/vite.config.ts`](../../apps/tasks/vite.config.ts) |
| `@learning/api`       | Fastify process exposing sample task and catch-all GET routes.                                      | [`apps/api/src/server.ts`](../../apps/api/src/server.ts), [`apps/api/package.json`](../../apps/api/package.json)                                                                       |

### Packages

| Package            | Exported responsibility                                                                                                                                            | Evidence                                                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@learning/shared` | React `AuthContext`, `useAuth`, and `AuthState`. Its package export map exposes `./context`; it also contains a separate Vite starter app not exposed by that map. | [`packages/shared/package.json`](../../packages/shared/package.json), [`packages/shared/src/context/auth-context.ts`](../../packages/shared/src/context/auth-context.ts), [`packages/shared/src/App.tsx`](../../packages/shared/src/App.tsx) |
| `@learning/types`  | Zod task/status schemas and inferred TypeScript types.                                                                                                             | [`packages/types/src/index.ts`](../../packages/types/src/index.ts)                                                                                                                                                                           |
| `@learning/ui-kit` | `UiButton` and `SampleNameEmailForm`; Storybook stories provide component examples.                                                                                | [`packages/ui-kit/src/index.tsx`](../../packages/ui-kit/src/index.tsx), [`packages/ui-kit/package.json`](../../packages/ui-kit/package.json)                                                                                                 |

## Technologies and tooling

- Frontend: React, TypeScript, Vite, Radix Themes, React Hook Form, and Zod.
- Inter-app UI composition: `@module-federation/vite`; `web` consumes modules exposed by `tasks`.
- Backend: Node.js and Fastify. The API dev script uses `tsx watch`.
- Workspace/build: pnpm workspaces and Turbo task orchestration.
- Component tests: Storybook's Vitest integration with Playwright/Chromium, configured in [`packages/ui-kit/vitest.config.ts`](../../packages/ui-kit/vitest.config.ts) and [`packages/ui-kit/.storybook/main.ts`](../../packages/ui-kit/.storybook/main.ts).

## CI and deployment evidence

[`ci.yml`](../../.github/workflows/ci.yml) runs on pushes to `main` and pull requests. It installs with a frozen lockfile, installs Chromium, runs UI-kit Storybook tests and Storybook build, then runs `pnpm all`. Some package-specific steps are commented out; that does not remove the root `pnpm all` invocation.

Targeted repository searches found no Docker/Compose, Terraform, Kubernetes, or common platform deployment configuration. This means deployment is not documented by those repository files; it does not establish that no external deployment system exists. No build/test commands were executed during discovery, so CI outcomes are unverified.

## Current shape

```mermaid
flowchart LR
  Web["apps/web<br/>React host"] -->|"Module Federation<br/>localhost:4174"| Tasks["apps/tasks<br/>React remote"]
  Web -->|"/api through Vite dev proxy<br/>localhost:5001"| API["apps/api<br/>Fastify"]
  API --> Sample["In-memory sample response"]
  Web --> Shared["packages/shared<br/>AuthContext"]
  Tasks --> Shared
  Web -.-> Types["packages/types"]
  API -.-> Types
  Web --> UI["packages/ui-kit"]
  Tasks --> UI
```

The graph combines declared workspace imports with runtime links. The `web` to `tasks` and `web` to `api` edges are runtime relationships, not pnpm workspace dependencies.

## Unresolved

Production hosting, remote URL configuration, authentication provider, authorization rules, data ownership/persistence, and API contract expectations are not established by the inspected source. See [External Integrations](external-integrations.md) and [Authentication and Authorization](authentication-and-authorization.md).

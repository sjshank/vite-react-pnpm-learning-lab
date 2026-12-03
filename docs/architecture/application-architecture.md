# Application Architecture

## System view

The repository contains two React/Vite applications and one Fastify server. `web` is both a standalone browser application and the host for remote UI components from `tasks`. It also issues a development-time HTTP request to `api`.

```mermaid
flowchart LR
  Browser[Browser] --> Web["apps/web: Root and App"]
  Web -->|"lazy import app-tasks/components"| Remote["apps/tasks: Tasks and HelloWorld"]
  Web -->|"GET /api/tasks"| Proxy["Vite dev proxy"]
  Proxy -->|"http://localhost:5001"| API["Fastify server"]
  API -->|"hard-coded Task[]"| Response[JSON response]
  Web --> Shared["AuthContext provider"]
  Remote --> Shared
  Web --> UI["@learning/ui-kit"]
  Remote --> UI
```

## Applications and responsibilities

### Web host

[`apps/web/src/main.tsx`](../../apps/web/src/main.tsx) creates the React root, wraps it in `StrictMode`, and renders `Root`. `Root` uses [`useTheme`](../../apps/web/src/hooks/use-theme.ts) and Radix `Theme`, then passes appearance controls to `App`.

[`apps/web/src/App.tsx`](../../apps/web/src/App.tsx) composes local demonstrations: a counter, disclosure hook, sample task state, profile forms, UI-kit examples, and the auth provider. It requests `/api/tasks` in an effect, parses the response as JSON, and logs it. The returned data is not connected to the visible local task state.

### Tasks application/remote

[`apps/tasks/src/main.tsx`](../../apps/tasks/src/main.tsx) renders a standalone `App`, which composes `Tasks` and `HelloWorld`. [`apps/tasks/src/index.ts`](../../apps/tasks/src/index.ts) exports those components for federation. `Tasks` consumes `useAuth` from the shared package and renders the current boolean state with a toggle action.

The remote exposes `./components` in [`apps/tasks/vite.config.ts`](../../apps/tasks/vite.config.ts). The host declares the remote module and lazy imports it in `App`; [`apps/web/src/tasks-remote.d.ts`](../../apps/web/src/tasks-remote.d.ts) supplies TypeScript declarations.

### API

[`apps/api/src/server.ts`](../../apps/api/src/server.ts) constructs one Fastify server, defines `GET /api/tasks` and a catch-all `GET *`, then listens on port 5001. The task route returns one in-memory object. There are no separate route, controller, service, repository, or domain modules in the application source.

## Architectural layers as implemented

| Layer/concern            | Current implementation                                                                                                | Dependency or boundary                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Presentation             | React components in `web` and `tasks`; reusable UI in `ui-kit`.                                                       | Components depend on React, Radix, and local/shared packages.                      |
| Routing                  | No client-side router was found. API route declarations are in the Fastify server.                                    | Browser navigation is not divided into application routes in the inspected source. |
| State                    | Component-local React state, shared React context, localStorage for theme, and sessionStorage for the profile wizard. | Browser memory/storage; no external state service is present.                      |
| Application/domain logic | No distinct use-case or domain layer was found. Sample tasks are hard-coded.                                          | Types are shared, but business behavior is not separated from UI/HTTP handlers.    |
| HTTP/API                 | A direct `fetch` from `App`; Fastify route handlers in `server.ts`.                                                   | Development proxy is configured by the web Vite server.                            |
| Infrastructure           | Vite dev servers, Module Federation configuration, and Fastify listener.                                              | No database, cloud SDK, or deployment adapter was found.                           |

## State and validation notes

`App` initializes `isLoggedIn` to `true`, and its provider value toggles that state. `useTheme` initializes appearance from localStorage and writes updates back. The form examples use React Hook Form and Zod for local input validation; this is not API request validation. See [Authentication and Authorization](authentication-and-authorization.md) and [API Request Lifecycle](api-request-lifecycle.md).

## Unresolved

The code does not establish whether the two frontend applications are intended for separate production deployment, whether the API is only a learning fixture, or how the current local URLs map to production. No client router, persistence layer, or deployment adapter was found.

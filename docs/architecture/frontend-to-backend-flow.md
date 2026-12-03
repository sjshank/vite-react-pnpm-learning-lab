# Frontend-to-Backend Flow

## Current development request path

The web app issues one visible API request from an effect in [`apps/web/src/App.tsx`](../../apps/web/src/App.tsx). The Vite development server in [`apps/web/vite.config.ts`](../../apps/web/vite.config.ts) forwards `/api` to the Fastify listener at port 5001. The API returns an in-memory sample task from [`apps/api/src/server.ts`](../../apps/api/src/server.ts).

```mermaid
sequenceDiagram
  participant Browser
  participant Web as React App (App.tsx)
  participant Vite as Vite dev server (5173)
  participant API as Fastify (5001)

  Browser->>Web: Mount App
  Web->>Vite: GET /api/tasks
  Vite->>API: Proxy /api to localhost:5001
  API->>API: Match GET /api/tasks
  API-->>Vite: Return Task[] sample
  Vite-->>Web: Forward HTTP response
  Web->>Web: Parse response JSON
  Web->>Browser: console.log(data)
```

The source does not specify a request body or API client abstraction. The client does not check `response.ok`, validate the parsed JSON, or update visible task state. `App` separately initializes a local `Task[]` with a different sample status and renders that local value; it is not populated by the HTTP response.

## Concurrent remote UI flow

The same host lazily imports `Tasks` and `HelloWorld` from `app-tasks/components`. The Vite federation configuration points that module name at `http://localhost:4174/remoteEntry.js`. The host wraps those components in `Suspense` with a loading fallback and supplies the shared auth context. This is a browser module-loading flow, not an HTTP API call to the Fastify server.

```mermaid
sequenceDiagram
  participant Web as apps/web
  participant Remote as apps/tasks remote
  participant Context as @learning/shared/context
  Web->>Remote: Load remoteEntry.js and ./components
  Web->>Context: Provide AuthContext value
  Remote->>Context: useAuth()
  Remote-->>Web: Render Tasks and HelloWorld
```

The singleton configuration for React and the shared context appears in both Vite federation configs. The remote also has its own standalone entry point.

## Request contract currently visible

| Element            | Implementation                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Method/path        | `GET /api/tasks`                                                                                                                                             |
| Development target | `http://localhost:5001` via the web Vite proxy                                                                                                               |
| Request validation | No request payload or validation schema is used by this route.                                                                                               |
| Response           | One hard-coded task with `id`, `title`, and `status`; TypeScript return type is `Promise<Task[]>`.                                                           |
| Runtime schema     | `TaskSchema` exists in `packages/types`, but the route does not parse its response through it.                                                               |
| Client handling    | Calls `response.json()` and logs the value. No status handling, runtime contract validation, user-facing error state, or response-driven rendering is shown. |

## Unresolved

This flow documents Vite development configuration only. Production origins, CORS policy, API authentication, retry/time-out behavior, API versioning, and task persistence are not established by the source.

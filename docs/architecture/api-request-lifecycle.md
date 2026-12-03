# API Request Lifecycle

## Server startup and route registration

The API development script in [`apps/api/package.json`](../../apps/api/package.json) runs `tsx watch src/server.ts`. In [`apps/api/src/server.ts`](../../apps/api/src/server.ts), the module constructs a Fastify instance, registers two GET handlers, and calls `listen` on port 5001.

```mermaid
flowchart TD
  Start["pnpm --filter @learning/api dev"] --> Run["tsx watch src/server.ts"]
  Run --> Fastify["Fastify()"]
  Fastify --> TaskRoute["GET /api/tasks"]
  Fastify --> CatchAll["GET *"]
  Fastify --> Listen["listen on port 5001"]
  TaskRoute --> TaskResponse["Return one in-memory Task[]"]
  CatchAll --> StatusResponse["Return { status: 'ok' }"]
```

## `GET /api/tasks` lifecycle

1. The browser-side effect in [`apps/web/src/App.tsx`](../../apps/web/src/App.tsx) calls `fetch("/api/tasks")` when `App` mounts.
2. During Vite development, the `/api` proxy in [`apps/web/vite.config.ts`](../../apps/web/vite.config.ts) forwards the request to `http://localhost:5001`.
3. Fastify matches `GET /api/tasks` in `server.ts`.
4. The handler returns an array containing `{ id: "1", title: "Sample Task", status: "in-progress" }`, annotated as `Promise<Task[]>`.
5. The client parses the body using `response.json()` and logs it. It does not render this response or merge it into the separately initialized local task state.

The catch-all GET route returns `{status: "ok"}` for other GET paths handled by that route. No additional methods, route modules, request schemas, or explicit response schemas were found in this server file.

## Validation and contract boundary

[`packages/types/src/index.ts`](../../packages/types/src/index.ts) defines `TaskSchema`, `TaskStatusSchema`, and inferred types. The API imports `Task` as a TypeScript type only; there is no runtime `parse`/`safeParse` call in the route. A return annotation can help type checking but does not validate inbound or outbound JSON at runtime.

There is no request body for the visible task GET route. No authentication check, authorization policy, pagination, persistence call, or downstream service call appears in the handler.

## Unresolved

The production server entry point and deployment command are not established by the repository. API versioning, error response format, validation requirements, authentication, rate limiting, and persistence expectations remain unspecified.

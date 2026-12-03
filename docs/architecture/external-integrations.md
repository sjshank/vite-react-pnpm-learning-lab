# External Integrations

## Verified runtime integrations

| Integration          | Use in repository                                                | Configuration/evidence                                                                                                                                                                                                                                                       |
| -------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Module Federation    | `web` loads components exposed by `tasks` at runtime.            | Host remote URL in [`apps/web/vite.config.ts`](../../apps/web/vite.config.ts); remote exposure and port/CORS configuration in [`apps/tasks/vite.config.ts`](../../apps/tasks/vite.config.ts); exposed exports in [`apps/tasks/src/index.ts`](../../apps/tasks/src/index.ts). |
| Fastify HTTP server  | `web` requests the API route through the Vite development proxy. | Proxy in [`apps/web/vite.config.ts`](../../apps/web/vite.config.ts); routes/listener in [`apps/api/src/server.ts`](../../apps/api/src/server.ts).                                                                                                                            |
| Radix Themes         | UI components/theme provider in the React apps and UI kit.       | App imports and dependencies in [`apps/web/package.json`](../../apps/web/package.json), [`apps/tasks/package.json`](../../apps/tasks/package.json), and [`packages/ui-kit/package.json`](../../packages/ui-kit/package.json).                                                |
| Storybook/Playwright | UI-kit stories and browser-based component tests.                | [`packages/ui-kit/.storybook/main.ts`](../../packages/ui-kit/.storybook/main.ts), [`packages/ui-kit/vitest.config.ts`](../../packages/ui-kit/vitest.config.ts), and [CI workflow](../../.github/workflows/ci.yml).                                                           |

## Federation flow

```mermaid
sequenceDiagram
  participant Host as apps/web (5173)
  participant Remote as apps/tasks (4174)
  Host->>Remote: Load remoteEntry.js
  Host->>Remote: Import app-tasks/components
  Remote-->>Host: Tasks and HelloWorld exports
  Note over Host,Remote: React and @learning/shared/context configured as singletons
```

The remote URL is hard-coded to localhost in the host Vite config. The remote config sets its base/origin to `http://localhost:4174`, exposes `./components`, and allows the local web origin in development and preview. No environment-driven production remote URL was found in these files.

## Backend integration

The API uses Fastify and returns inline sample data. The API package depends on `@learning/types`, but the visible route does not connect to a database or downstream service. The web app's Vite server forwards `/api` to port 5001 for development.

## Not found in inspected repository

Targeted source/configuration inspection found no database driver/ORM, external service SDK/client, AWS SDK/resource configuration, container manifest, infrastructure-as-code, or common deployment-platform configuration. This is a repository finding, not proof that external systems are absent from separately managed infrastructure.

## Security and operations boundaries

- Localhost federation and proxy URLs are development-oriented and should not be assumed to be production-safe origins.
- The Vite proxy is a development-server feature; it does not establish production reverse-proxy behavior.
- The API route has no auth check or request validation in the inspected implementation. See [Authentication and Authorization](authentication-and-authorization.md) and [API Request Lifecycle](api-request-lifecycle.md).
- No secrets or credentials are required by the visible integrations, and no secret-management configuration was found.

## Unresolved

Production origins, CORS policy, deployment ownership, the intended AWS footprint, monitoring, secret handling, and any externally configured data services remain unknown. The repository instructions mention AWS, but the runtime dependencies and inspected infrastructure files do not establish an AWS integration.

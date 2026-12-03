# Package Dependency Map

## Declared workspace dependencies

`pnpm-workspace.yaml` includes all direct children of `apps/` and `packages/`. The package manifests declare these workspace dependency edges:

```mermaid
flowchart LR
  Web["@learning/app-web"] --> Shared["@learning/shared"]
  Web --> Types["@learning/types"]
  Web --> UI["@learning/ui-kit"]
  Tasks["@learning/app-tasks"] --> Shared
  Tasks --> UI
  API["@learning/api"] --> Types
```

This graph is derived from [`apps/web/package.json`](../../apps/web/package.json), [`apps/tasks/package.json`](../../apps/tasks/package.json), [`apps/api/package.json`](../../apps/api/package.json), and the package manifests. It does not include runtime network relationships.

## Runtime relationships outside the workspace graph

```mermaid
flowchart LR
  Web["apps/web"] -. "Module Federation remote<br/>localhost:4174/remoteEntry.js" .-> Tasks["apps/tasks"]
  Web -. "GET /api/tasks via Vite proxy<br/>localhost:5001" .-> API["apps/api"]
```

`web` does not declare `@learning/app-tasks` as a workspace dependency. The host declares the remote in [`apps/web/vite.config.ts`](../../apps/web/vite.config.ts), while `tasks` exposes `./components` in [`apps/tasks/vite.config.ts`](../../apps/tasks/vite.config.ts). The host's module declaration is in [`apps/web/src/tasks-remote.d.ts`](../../apps/web/src/tasks-remote.d.ts).

The HTTP relationship is likewise configured outside the package dependency graph: `web` calls `/api/tasks`, and the web Vite dev server proxies `/api` to `http://localhost:5001`.

## Package contracts

| Package            | Public exports                               | Consumers and observed use                                                                                                                             |
| ------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@learning/shared` | `./context` → `src/context/index.ts`         | `web` provides `AuthContext`; federated `tasks` calls `useAuth`. Federation config marks this context module as a singleton.                           |
| `@learning/types`  | `src/index.ts` via the package `types` field | `web` uses `Task` for local state; API uses `Task` as a route return type. `TaskSchema` and `TaskStatusSchema` are not used to parse the API response. |
| `@learning/ui-kit` | `.` → `src/index.tsx`                        | `web` and `tasks` consume `UiButton`; web also consumes `SampleNameEmailForm`. Other story components are not re-exported by the package entry point.  |

The `shared` package also contains a Vite starter `App` and `main` entry, but its package export map exposes only `./context`; those starter files are not part of the declared package API.

## Build graph implications

Turbo's `build` dependency rule follows package-manager dependency edges (`^build`). Because federation is configured by URL rather than a workspace package dependency, the Turbo graph does not express that the remote must be available before host runtime. This is a distinction between package build ordering and runtime deployment/orchestration; no production orchestration is present in the inspected repository.

## Unresolved

It is unknown whether the remote should remain independently deployed, whether `@learning/app-tasks` should become a formal workspace dependency for build orchestration, or how package exports should be versioned for future consumers.

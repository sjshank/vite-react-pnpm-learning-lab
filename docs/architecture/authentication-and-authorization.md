# Authentication and Authorization

## Observed implementation

The current auth-related code is a client-side React context, not an identity system:

- [`packages/shared/src/context/auth-context.ts`](../../packages/shared/src/context/auth-context.ts) defines `AuthState` (`isLoggedIn`, `logout`), creates `AuthContext`, and exports `useAuth`. The hook throws if no provider is present.
- [`apps/web/src/App.tsx`](../../apps/web/src/App.tsx) initializes `isLoggedIn` to `true`, then provides the state and a callback that toggles the boolean.
- [`apps/tasks/src/components/tasks.tsx`](../../apps/tasks/src/components/tasks.tsx) reads that context and renders the boolean. Its button invokes the callback; the callback toggles state despite being named `logout`.
- Both federation configs mark `@learning/shared/context` as a singleton so the host and remote use the same context module instance.

```mermaid
flowchart LR
  App["web App: isLoggedIn = true"] --> Provider["AuthContext.Provider"]
  Provider -->|"federated shared singleton"| Remote["tasks: useAuth()"]
  Remote --> Toggle["UI button calls logout callback"]
  Toggle --> State["React state toggles boolean"]
  State --> Provider
  API["Fastify routes"] -. "No auth check found" .-> Request["GET /api/tasks"]
```

## Security boundary

The boolean is presentation state. It is not backed by a credential, session, token, identity provider, or server-side verification in the inspected code. The API's routes do not consult this context and do not enforce authentication or authorization. Therefore, the current UI state does not protect API data or establish a trusted user identity.

No role model, permission policy, authorization middleware, cookie/session handling, token validation, or API security integration was found in the inspected source. This statement is scoped to the repository evidence; it does not rule out infrastructure configured outside the repository.

## Related state that is not authentication

The `appearance` setting is stored in browser `localStorage` by [`apps/web/src/hooks/use-theme.ts`](../../apps/web/src/hooks/use-theme.ts). Profile wizard data is written to `sessionStorage` by [`apps/web/src/components/rhf-demo/profile-wizard.tsx`](../../apps/web/src/components/rhf-demo/profile-wizard.tsx). Neither mechanism implements an auth session.

## Unresolved security decisions

Before treating this application as protected, the intended identity provider, session/token mechanism, authorization policy, API enforcement point, logout semantics, and handling of sensitive browser data must be specified. This document does not prescribe a design because none is established by current source.

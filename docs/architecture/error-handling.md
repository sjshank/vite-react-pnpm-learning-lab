# Error Handling

## API process startup

The `listen` callback in [`apps/api/src/server.ts`](../../apps/api/src/server.ts) checks the startup error argument. On error it writes the error to `console.error` and exits with status 1; on success it logs the bound address. No custom Fastify error handler or shared error-response mapping is defined in that file.

## API route failures

The two visible handlers return values directly and contain no explicit `try/catch`, validation failure branch, or domain error translation. Fastify's framework-level behavior may still apply, but the repository does not define application-specific route error semantics in the inspected server source. No custom not-found/error route was identified beyond the catch-all GET handler.

## Browser API request

The `fetch` promise chain in [`apps/web/src/App.tsx`](../../apps/web/src/App.tsx) calls `response.json()` and then `console.log`; it has no `.catch`, `response.ok` check, runtime schema validation, or user-facing error state. Consequently, this code does not explicitly handle network rejection or JSON parsing failure, and a non-success HTTP response is not explicitly treated as an error before parsing. This describes the shown chain, not every possible browser/framework behavior.

The task remote is rendered under `Suspense` with a loading fallback, but no React error boundary around the lazy imports was found in `App`. Loading fallback and failure recovery are different concerns.

## Form demonstrations

The profile form hook in [`apps/web/src/components/rhf-demo/hooks.ts`](../../apps/web/src/components/rhf-demo/hooks.ts) validates locally with React Hook Form and a Zod resolver. Its submission logs values, resets the form, and schedules a simulated root error with `setError`; another timer clears errors. These timers are demonstration behavior, not an API failure response. The profile wizard writes submitted values to `sessionStorage` and does not send them to the backend.

`useAuth` in [`packages/shared/src/context/auth-context.ts`](../../packages/shared/src/context/auth-context.ts) throws a descriptive error if the provider is missing. This makes provider misconfiguration visible but is not a user-facing recovery mechanism.

## Error path summary

```mermaid
flowchart TD
  Fetch["fetch /api/tasks"] -->|"network rejection"| Unhandled["No explicit catch in shown chain"]
  Fetch --> Response["HTTP response"]
  Response --> Parse["response.json()"]
  Parse -->|"parse rejection"| Unhandled
  Parse --> Log["console.log(data)"]
  Listen["Fastify listen callback"] -->|"startup error"| Exit["console.error + process.exit(1)"]
  Form["Profile form submit"] --> Simulated["setError after timeout"]
```

## Unresolved

No standard API error envelope, logging/monitoring policy, client retry strategy, correlation identifier, or production error-reporting integration was found. Expected behavior for invalid requests and upstream failures needs product/API decisions.

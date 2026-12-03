# Hexagonal Architecture: Current Evidence

## Summary

The repository's [Copilot instructions](../../.github/copilot-instructions.md) describe Hexagonal Architecture as a principle. The inspected source does not implement a recognizable domain/application/ports/adapters structure. The diagram and mapping below describe the current code, not a proposed target architecture.

## Expected concepts and repository evidence

| Concept               | Typical responsibility                                                   | Evidence in this repository                                                                                                                                                                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Domain                | Framework-independent entities, invariants, and business rules.          | [`packages/types/src/index.ts`](../../packages/types/src/index.ts) defines a Zod `TaskSchema` and inferred types. It provides a data shape, but no task behavior or domain invariants beyond schema constraints. Sample task data is inline in [`apps/api/src/server.ts`](../../apps/api/src/server.ts). |
| Application/use cases | Orchestrate domain operations through ports.                             | No application service or use-case module was found.                                                                                                                                                                                                                                                     |
| Ports                 | Interfaces owned by the application/domain for external capabilities.    | No repository, service, or integration port was found in the inspected backend source. `Task` is a data type, not an external dependency interface.                                                                                                                                                      |
| Adapters              | Translate an external protocol into an application port.                 | Fastify route handlers and the web `fetch` call exist, but they directly perform/return sample behavior without a port boundary. The Vite proxy is development infrastructure, not an application-owned port adapter.                                                                                    |
| Infrastructure        | Concrete persistence, network clients, and platform setup.               | Fastify server and Vite configs exist. Database access, external service clients, AWS resources, and deployment adapters were not found.                                                                                                                                                                 |
| Presentation          | Translate user interaction into application actions and present results. | React components exist in `apps/web` and `apps/tasks`; they currently contain sample state and UI behavior.                                                                                                                                                                                              |

## Current dependency shape

```mermaid
flowchart LR
  Web["React presentation: apps/web"] --> Types["Task type: packages/types"]
  Web --> Shared["React context: packages/shared"]
  Tasks["React presentation: apps/tasks"] --> Shared
  Web -->|"fetch /api/tasks"| Fastify["Fastify route + sample data<br/>apps/api/src/server.ts"]
  Fastify --> Types
  Fastify -. "No application service/port boundary found" .-> Missing["Use case / output port / repository"]
```

The source dependency from the API to `@learning/types` is for the TypeScript `Task` type. The API does not parse the returned object with `TaskSchema`. On the frontend, `Task` is also used as a compile-time type for local state.

## Consequences visible in the current code

- HTTP routing, response construction, and sample data are colocated in `server.ts`.
- The frontend makes an HTTP request directly; no generated client, API adapter package, or application service is visible.
- There is no persistence boundary, so replacing in-memory data with a database would currently require changing the route implementation directly.
- Shared packages provide UI/context/types, not domain use cases or infrastructure abstractions.

These are structural observations, not a claim that the demo is defective. Whether the architecture should be evolved depends on intended product scope and on whether the instruction document describes a future requirement.

## Unresolved

Confirm whether Hexagonal Architecture is mandatory for future changes or merely a learning guideline. Also confirm expected domain ownership, persistence technology, and whether API transport/domain contracts should be shared or independently versioned. No target design is inferred here.

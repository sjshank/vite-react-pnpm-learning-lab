# Enterprise Monorepo - GitHub Copilot Instructions

## 1. Project Context

This repository is an enterprise application built using a TypeScript monorepo.

It may contain multiple frontend applications, backend services, shared packages, domain modules and infrastructure components.

The architecture follows Hexagonal Architecture (Ports and Adapters).

Before making any changes, inspect the existing implementation and identify the relevant architectural layers.

## 2. Technology Stack

- Frontend: React, TypeScript, Vite
- Backend: Node.js
- API communication: REST
- Architecture: Hexagonal Architecture
- Package manager: pnpm
- Build orchestration: Turbo
- UI: Existing shared component library
- Infrastructure: Existing AWS services

Do not assume that every application uses the same technology. Verify package-level dependencies.

## 3. Architecture Principles

Follow these principles:

- Keep domain logic independent of frameworks.
- Keep business logic outside React components.
- Keep controllers thin.
- Keep external integrations inside adapters.
- Use ports/interfaces for external dependencies.
- Respect existing dependency injection patterns.
- Avoid circular dependencies.
- Follow existing module boundaries.

## 4. Frontend Development

- Use functional React components.
- Use TypeScript strict typing.
- Follow existing hooks and state-management patterns.
- Reuse shared UI components.
- Follow established API service conventions.
- Implement loading, error, empty and success states.
- Follow accessibility practices.
- Avoid unnecessary component re-rendering.

## 5. Backend Development

- Keep controllers responsible for HTTP concerns.
- Implement business workflows in application services/use cases.
- Keep domain rules inside the domain layer.
- Use adapters for external integrations.
- Validate incoming requests.
- Follow existing error-handling conventions.

## 6. Security

- Never expose secrets or credentials.
- Follow existing authentication and authorization mechanisms.
- Validate untrusted inputs.
- Respect role-based access controls.
- Never bypass existing security boundaries.
- Do not expose sensitive information in logs.

## 7. Testing

- Follow existing testing frameworks.
- Add tests for new behavior.
- Update existing tests when changing behavior.
- Run relevant lint, type-check, build and test commands.
- Report commands that could not be executed.
- Never claim a test passed unless it was actually executed.

## 8. Copilot Working Guidelines

Before implementing any feature:

1. Understand the business requirement.
2. Inspect the relevant existing source files.
3. Identify impacted frontend and backend packages.
4. Trace the existing execution flow.
5. Identify architectural dependencies.
6. Propose an implementation plan.
7. Wait for approval for significant architectural changes.

During implementation:

- Prefer existing patterns over introducing new ones.
- Avoid unrelated refactoring.
- Keep changes small and focused.
- Explain important design decisions.
- Identify assumptions and unknowns.

## 9. Documentation

When explaining architecture:

- Reference actual source files and symbols.
- Include Mermaid diagrams for complex workflows.
- Explain frontend-to-backend communication.
- Explain authentication, validation and error handling.
- Distinguish verified findings from assumptions.

## 10. Important Rule

The actual source code and existing project configuration are the source of truth.

Never invent files, classes, methods, APIs or architectural components.

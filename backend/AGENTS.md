# Backend agent instructions

The backend contains independent Java/Maven services, infrastructure services,
and the shared `platform-common` library. Read the
[backend knowledge base](../docs/knowledge/backend/README.md) for service
boundaries and important workflows; verify details in the relevant code.
For Java and Spring work, use the `java-spring-backend` skill when available.
The `java-spring-backend-engineer` custom agent can be selected for backend
implementation tasks.
Before implementation or review, check the
[backend experience memory](../docs/knowledge/backend/experience.md) and the
[shared experience workflow](../docs/knowledge/experience.md).

- Keep changes inside the appropriate service and follow its existing layer,
  DTO, security, and error-handling conventions.
- Trace callers and consumers before changing HTTP contracts, shared errors,
  configuration, events, or database behavior. Preserve compatibility unless
  the requested change explicitly requires otherwise.
- Treat remote service calls, database transactions, and RabbitMQ delivery as
  separate failure boundaries. Do not assume a local transaction makes a
  cross-service operation atomic or that messages are delivered exactly once.
- Keep credentials out of code, logs, examples, and documentation. Do not
  expose internal exception details or sensitive data in client-facing errors.
- Add focused tests for changed behavior and run the smallest relevant Maven
  test command for the affected module. Some services depend on
  `platform-common`; see the [root README](../README.md#shared-backend-errors)
  for installing it before a direct service build.
- When changing an integration or domain workflow, update the relevant
  knowledge document and its source links.

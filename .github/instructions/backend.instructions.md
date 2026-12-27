---
name: Backend Java
description: Guidance for Java changes in backend services
applyTo: backend/**/*.java
---

# Backend Java changes

Follow [backend agent instructions](../../backend/AGENTS.md) and consult the
[backend knowledge base](../../docs/knowledge/backend/README.md) for the
affected service or workflow.

- Preserve validation, authorization, error mapping, and transaction boundaries
  when changing an endpoint or business operation.
- Check existing service-specific tests and cover the affected success and
  failure behavior. Do not rely on a passing unit test as proof that remote
  services or message delivery are atomic.

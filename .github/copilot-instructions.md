# Full-stack game platform

Keep changes focused and preserve existing behavior and service boundaries.
Inspect the relevant code and tests before changing a contract or workflow.
Never commit credentials or put real secrets in documentation.

## Context and scoped guidance

- For the system overview and documentation map, read
  [architecture](../docs/knowledge/architecture.md).
- For backend work, follow [backend guidance](../backend/AGENTS.md) and consult
  the [backend knowledge base](../docs/knowledge/backend/README.md).
- For frontend work, follow [frontend guidance](../frontend/AGENTS.md) and the
  [frontend UI instructions](instructions/frontend-ui.instructions.md), and
  consult the [frontend knowledge base](../docs/knowledge/frontend/README.md).
- Before implementation or code review, follow the
  [experience memory workflow](../docs/knowledge/experience.md). Read the
  shared entries and the entries for each affected area:
  [backend](../docs/knowledge/backend/experience.md) and/or
  [frontend](../docs/knowledge/frontend/experience.md). Verify relevant
  experiences against current code and instructions and check for repeated
  mistakes before finishing. Record verified, reusable mistakes in the
  appropriate memory; ask for user approval before promoting an experience
  into a permanent rule.
- Update the relevant knowledge documents when architecture, contracts, or
  important workflows change. Verify them against the code; they are a map, not
  a substitute for reading the implementation.

# Platform architecture

This is a navigation map of the current implementation, not a substitute for
the code. Check the linked sources before changing a workflow; update this map
when the architecture or a contract changes.

## System overview

- [Frontend](frontend/README.md): Expo Router React Native application, with
  Android and iOS as primary targets.
- [Backend](backend/README.md): independently built Spring services plus the
  shared `platform-common` library.
- The [gateway configuration](../../backend/configserver/src/main/resources/config/api-gateway.yaml)
  defines external user, transaction, and community routes. Check its current
  configuration before assuming any other endpoint is exposed.
- [Config Server](../../backend/configserver/src/main/resources/config/) stores
  service configuration; Eureka provides service discovery.
- The local [Compose stack](../../compose.yaml) includes PostgreSQL, RabbitMQ,
  Redis, the services, and the gateway. Business services use separate
  PostgreSQL databases; see [database initialization](../../docker/init-databases.sql).

## Common cross-service flow

For a game transaction, the transaction service checks the user's balance,
calculates the outcome, and calls the balance service to apply the change. A
win also requires a user profile and results in a persisted event. The event
is published through RabbitMQ, enriched by the community service, and
consumed by the notification service. See the
[backend workflow](backend/README.md#transaction-and-win-notification-flow)
for ordering and failure boundaries.

## Where to go next

- [Backend services, integration points, and transaction flow](backend/README.md)
- [Frontend structure and API integration](frontend/README.md)
- [Development experience memory](experience.md): shared workflow and
  cross-cutting experiences, with separate backend and frontend memories.
- [Root README](../../README.md): setup, shared errors, transaction pagination,
  and deployment details.
- [Notification service README](../../backend/notificationservice/README.md):
  queue operations, delivery limitations, and setup.

Knowledge documents describe existing behavior. Keep instructions in
`AGENTS.md` or `.github/instructions/`, avoid duplicating long setup steps, and
never include credentials or real user data here.

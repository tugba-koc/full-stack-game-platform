# Backend knowledge base

Use this map to find the relevant implementation and tests. The code and
configuration are the source of truth; check them before changing a contract.
For backend working rules, see [backend/AGENTS.md](../../../backend/AGENTS.md).
For verified past mistakes, see [backend experience](experience.md).

## Services

| Module | Responsibility and entry points |
| --- | --- |
| [userservice](../../../backend/userservice/) | User authentication and account operations; see `webApi/controllers/UserController.java`. |
| [balanceservice](../../../backend/balanceservice/) | Balance reads and updates; see `webApi/controllers/BalanceController.java` and `business/concretes/BalanceManager.java`. |
| [transactionservice](../../../backend/transactionservice/) | Game transactions, history, responsible-gaming decisions, and win events; see `TransactionController.java` and `TransactionManager.java`. |
| [communityservice](../../../backend/communityservice/) | Communities and invitations, and forwarding win notifications to recipients; see `CommunityController.java` and `notification/WinNotificationForwarder.java`. |
| [notificationservice](../../../backend/notificationservice/) | Consumes notification messages and sends emails; see its [README](../../../backend/notificationservice/README.md). It has no gateway route or HTTP API. |
| [gateway](../../../backend/gateway/) | Gateway security and request processing; route definitions are in [Config Server](../../../backend/configserver/src/main/resources/config/api-gateway.yaml). |
| [configserver](../../../backend/configserver/) and [eureka](../../../backend/eureka/) | Central service configuration and service discovery. |
| [platform-common](../../../backend/platform-common/) | Shared backend error handling; see [shared backend errors](../../../README.md#shared-backend-errors) for scope and build instructions. |

Business service implementations generally separate controllers, business
logic, repositories, DTOs, and entities. Package layouts vary by module, so
inspect the target service instead of assuming every layer has the same path.

## User data in responses

The login response includes the token and first name used by the app;
registration and password-reset responses do not echo user details. Token
validation exposes only `valid`, although the user service keeps identity
information internally for account operations. Profile and community-member
responses include names and email for display, but not `userId`. Balance and
transaction-history responses do not include `userId` either. JWT claims and
internal database ownership checks are unchanged.

These are breaking changes for clients that relied on the removed fields.
Deploy compatible user and community services and mobile clients together;
the community app uses member email rather than `userId` as its display key.

## Transaction and win notification flow

Sources: [TransactionController](../../../backend/transactionservice/src/main/java/com/game/platform/transactionservice/webApi/controllers/TransactionController.java),
[TransactionManager](../../../backend/transactionservice/src/main/java/com/game/platform/transactionservice/business/concretes/TransactionManager.java),
[WinEventPublisher](../../../backend/transactionservice/src/main/java/com/game/platform/transactionservice/notification/WinEventPublisher.java),
[WinNotificationForwarder](../../../backend/communityservice/src/main/java/com/game/platform/communityservice/notification/WinNotificationForwarder.java),
and [notification operations](../../../backend/notificationservice/README.md).

1. The transaction endpoint passes the bearer token and request to the
   transaction service, which derives the user identity and reads the balance.
2. The service calculates a price and game outcome. On a win it also requests
   the user's profile. It records the responsible-gaming outcome and saves the
   transaction, then requests a balance update. After a successful balance
   update it saves a win event when applicable.
3. A scheduled publisher sends pending win events to `game.wins`. Community
   service finds accepted recipients, excludes the winner and duplicates, and
   publishes notifications to `game.notifications`.
4. Notification service sends emails. Failures can be retried and eventually
   routed to dead-letter queues; consult its README for operational details.

The transaction database transaction does not make the remote balance update
atomic with transaction or event persistence. Message retries and SMTP
delivery can also produce duplicates; do not assume exactly-once processing.
The [root README](../../../README.md#transaction-history-pagination) documents
pagination and the limitations of optional chart balance context.

## Working and validation

Each module has its own Maven project and tests under `src/test`. Use the
affected module's existing Maven wrapper and focused tests where possible.
Some modules depend on `platform-common`; follow the
[shared library build instructions](../../../README.md#shared-backend-errors)
before running a module directly. Local infrastructure and configuration setup
are described in the [root README](../../../README.md#local-development-with-docker).

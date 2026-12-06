# Notification service

The transaction service records a win event after the balance update succeeds.
It publishes pending events to the durable `game.wins` RabbitMQ queue. The
community service finds the winner's accepted community members, excludes the
winner and duplicates, and publishes to `game.notifications`. This service
sends each recipient an English email naming the winner, game, and their shared
communities. The winner's full name comes from their user profile; pending
invitations are not included. Older queued events do not contain these details
and receive a generic notification instead. The HTML email embeds the frontend's
`assets/images/splash-image.jpg` logo; build the service from the repository so
Maven can include that image.

## Setup

Use Java 21, Config Server, PostgreSQL, RabbitMQ and an SMTP account. The
Config Server loads `config/notification-service.yaml`. Create the PostgreSQL
database `game_platform_notification_db`, then set the following environment
variables for the notification service:

- `NOTIFICATION_DB_PASSWORD` (and optionally `NOTIFICATION_DB_URL` and
  `NOTIFICATION_DB_USERNAME`)
- `MAIL_HOST`, `MAIL_USERNAME`, `MAIL_PASSWORD` (and optionally `MAIL_PORT`)
- `RABBITMQ_USERNAME`, `RABBITMQ_PASSWORD` (and optionally `RABBITMQ_HOST`,
  `RABBITMQ_PORT`, `RABBITMQ_VHOST` and `RABBITMQ_SSL_ENABLED`)

For Gmail, use `smtp.gmail.com`, the Gmail address as `MAIL_USERNAME`, and a
Google App Password as `MAIL_PASSWORD`. A normal account password is not
accepted by Gmail SMTP. Never commit real mail or broker passwords.

The transaction and community services need RabbitMQ credentials and must use
the same server and virtual host. Configure dedicated broker accounts with
permissions limited to their queues, enable TLS outside local development, and
keep RabbitMQ and Config Server on a trusted network. Do not put credentials in
the configuration repository.

The notification service has no HTTP API or gateway route. Spring Security and
gateway JWT checks do not protect RabbitMQ messages; broker authentication,
queue permissions and TLS protect this communication instead.

Start those services, the notification service, and their existing dependencies.
When upgrading an existing deployment, restart the notification service first,
then the community service, and finally the transaction service so consumers
understand the updated event format before producers publish it. The transaction
service retrieves the winner's profile from the user service before updating the
balance; a win cannot be processed if that profile is unavailable.
From the repository root on Windows, run the notification service with:

```powershell
.\backend\transactionservice\mvnw.cmd -f .\backend\notificationservice\pom.xml spring-boot:run
```

Failed messages are retried five times, then routed to `game.wins.dead` or
`game.notifications.dead`; monitor those queues and replay messages after
resolving the cause. The notification service records successful sends to
reduce duplicates on redelivery. SMTP and database writes cannot be atomic,
so a crash immediately after an email is accepted can still cause a duplicate.
Run a single notification service instance to avoid concurrent duplicate sends.

Before starting on Windows, load the values from the Config Server `.env` file
and export them to the notification process. The `.env` file is ignored by Git
and must not contain the placeholder password in a real environment.
The existing balance update and win-event database write are separate operations;
an outage between them requires reconciliation.

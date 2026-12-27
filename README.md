# Local development with Docker

Start Docker Desktop. Copy `.env.example` to `.env` in the repository root
and fill in the values. `HOST_IP` is the local network IPv4 address of the
computer that the phone can reach; the phone and computer must be on the same
network.

The JWT secret must be identical across all services and should be a randomly
generated value of at least 32 bytes. If you want to preserve the current local
secret, copy the `JWT_SECRET` value from `backend/configserver/.env`.
The secret previously exposed in YAML files should be considered compromised
and rotated; rotating it invalidates existing tokens.

SMTP requires `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, and `MAIL_PASSWORD`.
For Gmail, use an app password instead of the regular account password. The
notification service requires an SMTP server with TLS support. Never commit
real credentials to Git.

```powershell
Copy-Item .env.example .env
# Edit .env and fill in the required values
docker compose up --build -d
```

Start Expo directly from the frontend directory:

```powershell
Push-Location frontend
npm ci
npx expo start --port 8082
Pop-Location
```

Set `EXPO_PUBLIC_API_URL` in `frontend/.env.local` to the computer's LAN
address, for example `http://192.168.1.10:8080`. Open the displayed Expo URL
on the mobile device with Expo Go or use the EAS development build. The phone
and computer must be on the same network, and local-network access to port
8080 may be required in the firewall.

The local Expo server is intended for mobile development; it is not a
published Android or iOS build and is not a production deployment. The
transaction image installs the Copilot CLI, but generated responsible-gaming
copy is enabled only when `COPILOT_GITHUB_TOKEN` is supplied to the
transaction-service environment; otherwise the approved local fallback text
is used.

```powershell
docker compose down
```

PostgreSQL and RabbitMQ data is stored in Docker volumes. The databases are
created only when a new PostgreSQL volume is initialized. Changing the
password in `.env` does not automatically update the password in an existing
volume. Config Server, Eureka, PostgreSQL, and RabbitMQ ports are not exposed
to the host.

When running services outside Docker through VS Code, define `JWT_SECRET` in
`backend/configserver/.env`; the existing launch configurations load this file.

### Shared backend errors

The HTTP business services and gateway use the `backend/platform-common`
library. When building a service directly, first install the library with a
Java 21 Maven installation (or one of the checked-in Maven wrappers):

```powershell
.\backend\userservice\mvnw.cmd -f backend\platform-common\pom.xml install
.\backend\userservice\mvnw.cmd -f backend\userservice\pom.xml package
```

Reinstall the library after changing it. Docker builds install it automatically.
HTTP errors handled by the shared MVC advice and gateway error handlers use
`code`, `errorMessage`, and `errorId`. The identifier is a per-error log
reference, not a distributed trace ID. Existing gateway fallback `error` and
`message` fields remain available for compatibility. Service-specific handlers
can add their own mappings; explicitly supplied `ResponseStatusException`
reasons must be safe to expose to clients. Security and message-listener
errors have separate handling and are not universally covered by MVC advice.

### Transaction history pagination

`GET /api/v1/transaction/page` accepts zero-based `page`, `size` (1-15),
`order` (`asc` or `desc`), and `includeBalanceContext` parameters. Defaults
are page 0, size 15, descending order, and no balance context. It returns the
requested transactions, page metadata, and overall win statistics. Existing
transaction endpoints remain unpaginated for compatibility.

The optional balance context supports the chart's existing approximation:
each Lotto Royale play costs 5 and other plays cost 1. It is not a ledger and
does not account for other balance changes or historical fee changes. Aggregate
statistics still scan transaction history. Hibernate creates an index on
`(user_id, date, id)` at startup; on large databases, plan for its creation
before deployment.

## Production deployment (backend only)

The Android app is built and distributed separately; this section covers the
backend services only, intended for a small always-on VM such as an Oracle
Cloud Always Free instance.

### 1. Images are built, published, and deployed automatically

`.github/workflows/docker-publish.yml` runs for relevant backend or deployment
changes pushed to `main`, or when manually dispatched. It detects changed
services, builds their images, and publishes them to the GitHub Container
Registry with `1.<workflow-run-number>` and commit SHA tags. A manual run builds
all backend services. Changes to `platform-common` rebuild its dependent
services.

After the changed images are published, the deploy job copies deployment
files to the VM, pulls the changed service images, and recreates those services.
It resolves unchanged service tags from existing containers or local images;
the job summary lists the previous and deployed tags. The VM pulls images
instead of building them. A deployment-only change can run the deploy job
without building or recreating a service.

The workflow currently copies `docker/init-databases.sql` into the deployment
directory, not its `docker/` subdirectory. Prepare the required
`docker/init-databases.sql` on the VM before the first start; later changes to
that file are not automatically copied to the mounted path. The deploy job
also does not automatically apply infrastructure-only Compose changes.

If GHCR packages require authentication, log in on the VM before pulling:

```bash
echo "$GHCR_PAT" | docker login ghcr.io -u <github-username> --password-stdin
```

Use a token authorized to read the packages. Store it only in the VM's
shell/credential helper, never in the repository. Docker retains its login
until the credentials expire, are rotated, or are removed.

### 2. Prepare the VM

Create the VM (for example an Oracle Cloud Always Free Ampere instance),
install Docker and the Compose plugin, and open inbound access to port 8080
only (not 5432, 5672, 8761, or 8888) in the cloud firewall/security list and
the OS firewall.

Copy three files to the VM, keeping the same relative layout:

- `compose.prod.yaml`
- `docker/init-databases.sql`
- `.env` (create from `.env.example`; `HOST_IP` is not used in production and
  can be left unset)

The deployment workflow does not upload `.env`; its values remain on the VM
and out of the repository. The SSH deployment credentials are stored
separately as GitHub Actions secrets.

Add these repository secrets under **Settings -> Secrets and variables ->
Actions** so the workflow can connect to the VM:

- `DEPLOY_HOST`: the VM public IP or hostname
- `DEPLOY_USER`: the SSH user, usually `ubuntu`
- `DEPLOY_SSH_KEY`: a private SSH key dedicated to GitHub Actions
- `DEPLOY_KNOWN_HOSTS`: the VM SSH host key, generated with
  `ssh-keyscan -H <vm-public-ip>`

The matching public key must be present in the VM user's
`~/.ssh/authorized_keys`. If the packages are private, the VM must also be
authenticated to GHCR.

### 3. Start the stack for the first time

Choose a tag that exists for every service, for example the `1.<run-number>`
tag from the successful image-build job of a manual workflow run. Set all
image tag variables in the shell before invoking Compose:

```bash
IMAGE_TAG=1.123 # Replace with the tag from your build.
export CONFIGSERVER_IMAGE_TAG="$IMAGE_TAG" EUREKA_IMAGE_TAG="$IMAGE_TAG"
export GATEWAY_IMAGE_TAG="$IMAGE_TAG" USERSERVICE_IMAGE_TAG="$IMAGE_TAG"
export BALANCESERVICE_IMAGE_TAG="$IMAGE_TAG" COMMUNITYSERVICE_IMAGE_TAG="$IMAGE_TAG"
export TRANSACTIONSERVICE_IMAGE_TAG="$IMAGE_TAG" NOTIFICATIONSERVICE_IMAGE_TAG="$IMAGE_TAG"
docker compose -f compose.prod.yaml pull
docker compose -f compose.prod.yaml up -d
docker compose -f compose.prod.yaml ps
```

Compose requires all eight tag variables, including for commands such as
`ps`. For later manual operations, use the actual deployed tag for each
service; they may differ.

The gateway listens on port 8080. Point the mobile app's
`EXPO_PUBLIC_API_URL` build configuration at `http://<vm-public-ip>:8080`
(or a domain name pointed at the VM, ideally behind TLS).

### 4. Deploy an update

Push relevant changes to `main`, or select **Actions -> Build and publish
backend images -> Run workflow** in GitHub. The deployment job runs after
the selected images have been published successfully, or when there were no
service images to build.

Only changed services are recreated; data in the `postgres-data` and
`rabbitmq-data` volumes is preserved. If the deployment job fails, inspect its
SSH, image-pull, or Compose output in the GitHub Actions run before retrying.

## Android APK builds

Changes under `frontend/` or to `.github/workflows/build-android-apk.yml`
trigger the Android workflow on `main`; it can also be started manually. It
installs dependencies, generates the native project with Expo prebuild, and
builds a release APK with Gradle. It uploads the APK and a download QR code as
an Actions artifact and attaches both to a GitHub Release. Release versions
use `YY.MM.patch` in UTC, incrementing the patch for the current month.

Set `EXPO_PUBLIC_API_URL` and `EXPO_PUBLIC_LOTTO_ROYALE_GAME_ID` as repository
Actions secrets before running the workflow. These `EXPO_PUBLIC_` values are
embedded in the app and must not contain secrets. APK and QR access depends on
the repository and release permissions.

This workflow does not use EAS Build, submit to Google Play, or build iOS.
The separate `frontend/eas.json` contains EAS profiles for builds started
through EAS; iOS distribution requires the appropriate Apple credentials.

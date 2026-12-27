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

The mobile app is published separately via EAS; this section covers the
backend services only, intended for a small always-on VM such as an Oracle
Cloud Always Free instance.

### 1. Images are built, published, and deployed automatically

`.github/workflows/docker-publish.yml` builds every backend service on each
push to `main` and publishes it to the GitHub Container Registry as
`ghcr.io/tugba-koc/full-stack-game-platform-<service>:latest` (and a
`:<commit-sha>` tag for rollback). After all images are published
successfully, the workflow uploads `compose.prod.yaml` and
`docker/init-databases.sql` to the VM, pulls the new images, and recreates the
stack. No manual `docker compose pull` or `docker compose up` step is required.
The VM only ever pulls images; it never builds from source.

The repository is private, so the published GHCR packages are private too.
Authenticate once on the VM before the first pull:

```bash
echo "$GHCR_PAT" | docker login ghcr.io -u <github-username> --password-stdin
```

`GHCR_PAT` is a personal access token (classic or fine-grained) with the
`read:packages` scope. Store it only in the VM's shell/credential helper, never
in the repository. The login persists in Docker's credential store, so this
is a one-time step unless the VM is rebuilt or the token is rotated/expires.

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

The deployment workflow does not upload `.env`; it remains only on the VM.
This keeps production secrets out of GitHub Actions and the repository.

Add these repository secrets under **Settings -> Secrets and variables ->
Actions** so the workflow can connect to the VM:

- `DEPLOY_HOST`: the VM public IP or hostname
- `DEPLOY_USER`: the SSH user, usually `ubuntu`
- `DEPLOY_SSH_KEY`: a private SSH key dedicated to GitHub Actions
- `DEPLOY_KNOWN_HOSTS`: the VM SSH host key, generated with
  `ssh-keyscan -H <vm-public-ip>`

The matching public key must be present in the VM user's
`~/.ssh/authorized_keys`. The VM must already be logged in to GHCR with a
token that has `read:packages`.

### 3. Start the stack for the first time

```bash
docker compose -f compose.prod.yaml pull
docker compose -f compose.prod.yaml up -d
docker compose -f compose.prod.yaml ps
```

The gateway listens on port 8080. Point the mobile app's
`EXPO_PUBLIC_API_URL` build configuration at `http://<vm-public-ip>:8080`
(or a domain name pointed at the VM, ideally behind TLS).

### 4. Deploy an update

Push changes to `main`, or select **Actions -> Build and publish backend
images -> Run workflow** in GitHub. The deployment job runs only after every
backend image has been built and published successfully.

Only changed services are recreated; data in the `postgres-data` and
`rabbitmq-data` volumes is preserved. If the deployment job fails, inspect its
SSH, image-pull, or Compose output in the GitHub Actions run before retrying.

## Mobile EAS builds

Changes under `frontend/` trigger
`.github/workflows/expo-build.yml` after they are pushed to `main`. The
workflow currently runs an EAS `preview` build for Android and creates an APK.
It does not submit the build to Google Play. iOS internal distribution will be
configured and enabled separately after Apple credentials and devices are
registered.

Create an Expo access token and add it as the repository secret
`EXPO_TOKEN` under **Settings -> Secrets and variables -> Actions**. The EAS
project must already be linked with `npx eas init`, and the `preview`
environment must contain `EXPO_PUBLIC_API_URL`. Android APKs can be installed
directly. iOS internal builds require an Apple Developer account and registered
device UDIDs.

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
docker compose logs -f frontend
```

Open `exp://HOST_IP:8082` on the mobile device with Expo Go or the development
build required by the project. The gateway is available at `HOST_IP:8080`.
If necessary, allow local-network access to ports 8080 and 8082 through the
firewall.

The Expo server uses the source files copied into the image. After making
changes, rebuild the frontend:

```powershell
docker compose up --build -d frontend
```

This setup is intended for mobile development; it is not a published Android
or iOS build and is not a production deployment. The transaction image does
not include the Copilot CLI, so responsible-gaming notifications use the
approved local fallback text.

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

## Production deployment (backend only)

The mobile app is published separately via EAS; this section covers the
backend services only, intended for a small always-on VM such as an Oracle
Cloud Always Free instance.

### 1. Images are built and published automatically

`.github/workflows/docker-publish.yml` builds every backend service on each
push to `main` and publishes it to the GitHub Container Registry as
`ghcr.io/tugba-koc/full-stack-game-platform-<service>:latest` (and a
`:<commit-sha>` tag for rollback). No manual build step is required; the VM
only ever pulls images, it never builds from source.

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

### 3. Start the stack

```bash
docker compose -f compose.prod.yaml pull
docker compose -f compose.prod.yaml up -d
docker compose -f compose.prod.yaml ps
```

The gateway listens on port 8080. Point the mobile app's
`EXPO_PUBLIC_API_URL` build configuration at `http://<vm-public-ip>:8080`
(or a domain name pointed at the VM, ideally behind TLS).

### 4. Deploy an update

After a push to `main` finishes publishing new images:

```bash
docker compose -f compose.prod.yaml pull
docker compose -f compose.prod.yaml up -d
```

Only changed services are recreated; data in the `postgres-data` and
`rabbitmq-data` volumes is preserved.

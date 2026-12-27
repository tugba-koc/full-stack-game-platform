# Frontend knowledge base

The frontend is an Expo React Native app using Expo Router. Android and iOS
are the primary targets. For working rules, see
[frontend/AGENTS.md](../../../frontend/AGENTS.md) and the
[frontend UI instructions](../../../.github/instructions/frontend-ui.instructions.md).
For verified past mistakes, see [frontend experience](experience.md).

## Navigation map

- [src/app](../../../frontend/src/app/): file-based routes and navigation.
- [src/components](../../../frontend/src/components/): atoms, molecules,
  organisms, templates, screens, and existing partials.
- [src/hooks](../../../frontend/src/hooks/): reusable data and interaction
  hooks, including balance and transaction hooks.
- [src/services](../../../frontend/src/services/): API operations, shared
  Axios client, and endpoint constants.
- [src/i18n](../../../frontend/src/i18n/): user-facing copy; the current
  initialization fixes the locale to English.
- [src/helper](../../../frontend/src/helper/), [src/constants](../../../frontend/src/constants/),
  and [src/theme](../../../frontend/src/theme/): shared helpers, constants,
  and theme tokens.

## API and session integration

API operations use `EXPO_PUBLIC_API_URL` and endpoint constants; see
[endpoint definitions](../../../frontend/src/services/constants/index.ts).
The [shared API client](../../../frontend/src/services/api-client.ts) handles
401 responses for bearer-token requests, checking the stored token before
clearing the session. Individual services construct requests and return API
data; hooks and components consume it. Inspect the relevant service and hook
before changing request or response contracts.

Profile, balance, and community-member responses do not provide `userId`;
community member rows use the displayed email as their key. The login response
still provides the first name used during registration. Existing installations
may retain an older stored user ID until logout clears it.

Do not assume every client endpoint is exposed by the gateway: compare the
client definitions with the current
[gateway routes](../../../backend/configserver/src/main/resources/config/api-gateway.yaml).
For the game and notification flow, see the
[backend knowledge base](../backend/README.md#transaction-and-win-notification-flow).

## Validation and setup

Run `npm run lint` and `npx tsc --noEmit` from `frontend` for UI changes.
Use a native emulator or device for runtime validation where relevant. The
[root README](../../../README.md#local-development-with-docker) describes the
local backend and Expo setup. The
[frontend README](../../../frontend/README.md#responsible-gaming-notices)
describes the responsible-gaming notice flow and its limitations.

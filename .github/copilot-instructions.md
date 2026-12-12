# Full-stack game platform

## Frontend scope

For files under `frontend/**`, follow the more specific rules in
`frontend/AGENTS.md` and `.github/instructions/frontend-ui.instructions.md`.
These rules apply to the Expo React Native mobile app only; do not apply them
to backend services. Treat Android and iOS native behavior as the primary
target, not a web application.

When changing frontend code:

- Keep user-facing copy and display formatting out of route components.
- Keep user-facing copy in the fixed-English i18n resources under
  `frontend/src/i18n`; do not add device-locale detection unless requested.
- Prefer existing shared components, tokens, hooks, and formatters over local
  replacements.
- Prefer atomic components with typed variants over caller-owned styling.
- Do not add inline React Native style objects at route/screen call sites or
  move styles mechanically into external files without improving ownership.
- Keep the change focused and preserve the existing Expo Router structure.

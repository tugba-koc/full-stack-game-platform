# Frontend agent instructions

This directory is an Expo SDK 54 React Native mobile application, not a web
project. The UI must work on Android and iOS through Expo Router; web support
is secondary and must not drive component or interaction decisions. Read the
relevant versioned Expo documentation before changing Expo APIs or
configuration.

For the app structure and integration map, see
[frontend knowledge](../docs/knowledge/frontend/README.md). For detailed UI
rules, follow [frontend UI instructions](../.github/instructions/frontend-ui.instructions.md).
Before implementation or review, check the
[frontend experience memory](../docs/knowledge/frontend/experience.md) and the
[shared experience workflow](../docs/knowledge/experience.md).

## UI quality rules

- Never leave raw user-facing strings or numbers in screens and reusable UI.
  Put copy in a typed constants/content module and format values through a
  shared formatter. Dynamic API data is allowed, but it must have an explicit
  loading, empty, and error state.
- Keep user-facing copy in `src/i18n` using the fixed English locale; do not
  add device-locale detection or locale switching unless requested.
- Build and refactor UI using the atomic hierarchy: atoms, molecules,
  organisms, templates, then screens. Reuse an existing component before
  adding a new primitive, and keep route files focused on composition and
  navigation.
- Expose visual and behavioral differences through typed component props and
  variants instead of repeating markup, classes, or style props at call sites.
- Components own their presentation. Do not solve an atomic-design problem by
  merely moving inline objects into external style files; styling extraction
  is only justified when it improves component ownership or reuse.
- Keep design tokens (colors, spacing, typography, radii, and elevation) behind
  shared primitives or component variants; do not introduce one-off visual
  constants in screens.
- Preserve accessibility, responsive behavior, and loading/error/empty states.
- Use React Native primitives and Expo APIs; do not introduce DOM, browser-only,
  CSS, or web layout assumptions into the app.
- After changes, run the smallest relevant check, normally `npm run lint`, and
  report any validation limitation explicitly.

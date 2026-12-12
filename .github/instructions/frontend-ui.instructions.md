---
name: Frontend UI quality
description: Rules for maintainable, consistent Expo React Native UI
applyTo: frontend/src/**/*.{ts,tsx,css}
---

# Frontend UI implementation rules

This is an Expo React Native app. Build for Android and iOS using React Native
and Expo Router primitives. Do not design it as a web application: avoid DOM
elements, browser-only APIs, CSS assumptions, and web-first interaction
patterns. React Native Web compatibility is useful only when it does not
weaken the native app experience.

## User-facing values

- Do not render raw literal copy directly in JSX. Store labels, headings,
  button text, accessibility labels, validation messages, and empty states in
  typed content/constants modules.
- User-facing copy belongs in the i18n resources under `frontend/src/i18n`.
  The current app intentionally uses the fixed `en` locale; do not query the
  device locale or add locale switching until the product explicitly requires
  it.
- Do not render unexplained raw numeric literals in JSX or style declarations.
  Use named design tokens, constants, or formatter functions.
- API values are not raw literals, but they must be transformed at the
  presentation boundary with shared formatters (for example currency, dates,
  counts, and durations).
- Every data-driven view must define loading, empty, error, and success
  rendering where those states are possible. Never hide an error behind a
  success-shaped fallback.

## Component-owned presentation

- The primary goal is atomic component ownership, not converting inline styles
  into external `StyleSheet` files.
- Do not use inline style objects at route/screen call sites. Let atoms and
  molecules own their presentation and expose typed `variant`, `size`, `tone`,
  and state props.
- Use NativeWind or `StyleSheet` inside the owning component when appropriate;
  extract styles only when they are shared, dynamic, platform-specific, or
  required by a native API. Do not create external style files as a mechanical
  migration.
- Use shared theme tokens through component variants. A one-off visual value
  requires a clear component-level reason.
- Keep layout responsive across native platforms and web; do not rely on
  device-specific magic numbers. Prefer `useWindowDimensions`, safe areas,
  platform-aware behavior, and Expo APIs over browser media-query assumptions.

## Atomic design

- Organize reusable UI as `atoms`, `molecules`, `organisms`, and `templates`;
  use route-level `screens` only to compose these pieces.
- Keep primitive APIs prop-driven: use typed `variant`, `size`, `tone`, and
  state props instead of repeating styling at call sites. Prefer a single
  shared primitive with variants over separate components that only differ by
  color or spacing.
- An atom has one visual responsibility, a molecule combines related atoms,
  and an organism owns a meaningful section or interaction.
- Keep business/data fetching logic in hooks or services rather than atoms.
- Before creating a component, search `frontend/src/components` and reuse or
  extend an existing component when its responsibility matches.
- New components need typed props, accessible labels/roles where applicable,
  explicit visual states, and a single clear responsibility.

## Review and validation

- Keep route files focused on navigation and screen composition.
- Preserve existing aliases and Expo Router conventions.
- Run `npm run lint` from `frontend` and `npx tsc --noEmit` after UI changes.
  For runtime validation, use the Expo native development server or an
  Android/iOS emulator/device; do not use a web preview as the primary check.
- Do not perform broad UI rewrites while fixing one component.

---
name: frontend-ui-quality
description: Build and review consistent Expo React Native UI using typed content, tokenized styling, and atomic design.
---

# Frontend UI quality skill

Use this skill for the Expo SDK 54 React Native mobile app under
`frontend/src`. Android and iOS are the primary targets; this is not a
web-first UI skill.

## Workflow

1. Inspect the target route/screen and search existing components, hooks,
   formatters, constants, and styles before adding anything.
2. Identify user-facing literals, display-only numbers, inline styles, and
   duplicated visual patterns in the requested scope.
3. Choose the smallest atomic component boundary that improves reuse:
   atom, molecule, organism, or template. Keep screens responsible for
   composition and route concerns.
4. Move copy and formatting to typed content/utility modules. Give visual
   ownership to the atomic component and expose meaningful differences through
   typed variants; do not mechanically move styles to external files.
   User-facing copy should use the fixed-English i18n resources under
   `frontend/src/i18n`; do not add device-locale detection by default.
5. Preserve loading, empty, error, accessibility, and responsive behavior.
6. Validate with `npm run lint` from `frontend`; run the available TypeScript
   check when contracts or public component props changed.

For runtime checks, start Expo with `npm start` and validate on an Android/iOS
emulator or device. Do not treat Expo Web as equivalent native validation.

## Required review checks

- No user-facing raw strings or unexplained raw numbers remain in JSX.
- No inline style objects are used at screen/route call sites.
- Atoms and molecules own their presentation; styles are extracted only when
  they are shared, dynamic, platform-specific, or required by a native API.
- New UI follows the atomic hierarchy, has a single responsibility, and does
  not duplicate an existing component.
- Repeated visual differences are represented by typed component variants,
  not by caller-provided style overrides.
- API-backed states are explicit and errors are surfaced.
- The change is limited to the requested frontend scope.
- The implementation uses React Native/Expo primitives and does not add
  browser-only or DOM assumptions.

Do not mass-migrate unrelated legacy components. When legacy code prevents a
safe change, document the boundary and improve only the touched path.

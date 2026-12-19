# @qlik/oxlint-config

## 0.8.11

### Patch Changes

- 401da20: chore: update npm dependencies

## 0.8.10

### Patch Changes

- 6daab57: chore: update npm dependencies

## 0.8.9

### Patch Changes

- ffb2a29: chore: update npm dependencies

## 0.8.8

### Patch Changes

- 7952558: chore: update npm dependencies

## 0.8.7

### Patch Changes

- a862ff2: chore: update npm dependencies

## 0.8.6

### Patch Changes

- f0f713b: chore: update npm dependencies

## 0.8.5

### Patch Changes

- b541c33: chore: update npm dependencies

## 0.8.4

### Patch Changes

- e82cd72: chore: update npm dependencies

## 0.8.3

### Patch Changes

- 0b5ff6a: chore: update npm dependencies

## 0.8.2

### Patch Changes

- 3487d4a: Allow unassigned import of .css and .scss

## 0.8.1

### Patch Changes

- 4753c82: chore: update npm dependencies

## 0.8.0

### Minor Changes

- 9d137bd: Bumping minor versions after comprimised packages has been unpublished

## 0.7.2

### Patch Changes

- 4fa171a: chore: update npm dependencies
- 4fa171a: chore: update npm dependencies

## 0.7.1

### Patch Changes

- 7a2286f: Update dependencies

## 0.7.0

### Minor Changes

- d5d24e9: Scope type-aware rules to TypeScript files internally

  - Type-aware rules (e.g. `typescript/no-floating-promises`, `typescript/no-unsafe-*`) are now automatically disabled for JS files (`**/*.{js,jsx,mjs,cjs}`) via an internal override. Mixed JS/TS repos no longer need a manual JS override to avoid false positives.
  - Test presets (`vitest`, `jest`) are now additive and environment-agnostic: they only add test plugins, globals, and rules, so they compose cleanly with any base preset via `extends: [esm, vitest]` without overriding base rules or environment settings.
  - Updated migration prompt to emphasize `extends: [config1, config2]` as the preferred composition pattern.

### Patch Changes

- 0aad104: chore: update npm dependencies

## 0.6.4

### Patch Changes

- 6e2080b: Stop restricting confusing browser globals in the oxlint preset to avoid false positives on shadowed callback parameters with oxlint 1.71.0, and port the ESLint preset's restricted global-property list.
- 71c2cba: ann/esm addition

## 0.6.3

### Patch Changes

- 9549105: Update repository metadata from an SSH URL to the public git+https Git URL

## 0.6.2

### Patch Changes

- ef712cb: chore: update deps

## 0.6.1

### Patch Changes

- 460b459: chore: update npm dependencies

## 0.6.0

### Minor Changes

- 8b6e93c: chore: update npm dependencies

## 0.5.2

### Patch Changes

- dbdd04f: fix: disable conflicting stylistic rules

## 0.5.1

### Patch Changes

- dc4026c: fix: disable new nitty test related rules

## 0.5.0

### Minor Changes

- 40286b6: feat(oxlint-config): add warning-level Jest and Vitest rules

### Patch Changes

- e2a111e: fix: apply jest and vitest presets correctly when extending configs

## 0.4.0

### Minor Changes

- 32f519e: feat: add jest config, fix scoping for test rules

## 0.3.3

### Patch Changes

- ed61ee1: fix: enable react/no-array-index-key with error level

## 0.3.2

### Patch Changes

- bf58f2e: chore: update npm dependencies
- 3c32ec1: Enable react/no-array-index-key in the oxlint React preset and disable import/no-unassigned-import in the esm oxlint preset.

## 0.3.1

### Patch Changes

- 6b4da1f: fix: disable overly strict 'typescript/no-unsafe-type-assertion' rule

## 0.3.0

### Minor Changes

- 349467b: Enable typed oxlint defaults and document the updated oxlint migration guidance.

## 0.2.0

### Minor Changes

- 3ab2760: feat: add `no-console` and `no-empty-object-type` rules to configurations

## 0.1.2

### Patch Changes

- 2cf6def: fix: disable react-in-jsx-scope rule

## 0.1.1

### Patch Changes

- 8da15aa: Add the initial `@qlik/oxlint-config` release with native-first shared presets for recommended, React, Vitest, ESM, and CommonJS projects.

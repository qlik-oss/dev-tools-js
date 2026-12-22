// @ts-check
import reactRules from "./shared/default-rules/react.js";
import { baseBrowserConfig, browserCommonjsOverride, jsFilesTypeAwareOff } from "./shared/base.js";
import { reactPlugins } from "./shared/plugins.js";

/** @type {import("oxlint").OxlintConfig} */
const react = {
  ...baseBrowserConfig,
  plugins: reactPlugins,
  rules: {
    ...baseBrowserConfig.rules,
    ...reactRules,
  },
  overrides: [browserCommonjsOverride, jsFilesTypeAwareOff],
};

export default react;

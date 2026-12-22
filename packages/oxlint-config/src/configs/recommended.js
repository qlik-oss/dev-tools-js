// @ts-check
import { baseBrowserConfig, browserCommonjsOverride, jsFilesTypeAwareOff } from "./shared/base.js";

/** @type {import("oxlint").OxlintConfig} */
const recommended = {
  ...baseBrowserConfig,
  overrides: [browserCommonjsOverride, jsFilesTypeAwareOff],
};

export default recommended;

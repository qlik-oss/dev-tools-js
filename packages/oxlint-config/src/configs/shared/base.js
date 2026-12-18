// @ts-check
import { fileURLToPath } from "node:url";
import recommendedRules from "./default-rules/recommended.js";
import { basePlugins } from "./plugins.js";
import { jsFilesTypeAwareOff } from "./type-aware-rules.js";

/** @type {NonNullable<import("oxlint").OxlintConfig["categories"]>} */
const categories = {
  correctness: "error",
  suspicious: "error",
};

/** @type {NonNullable<import("oxlint").OxlintConfig["env"]>} */
const browserEnv = {
  builtin: true,
  browser: true,
};

/** @type {NonNullable<import("oxlint").OxlintConfig["env"]>} */
const nodeEnv = {
  builtin: true,
  node: true,
};

/** @type {NonNullable<import("oxlint").OxlintConfig["env"]>} */
const commonjsEnv = {
  ...nodeEnv,
  commonjs: true,
};

/** @type {Pick<import("oxlint").OxlintConfig, "options">} */
const typedLinting = {
  options: {
    typeAware: true,
    typeCheck: true,
  },
};

/** @type {import("oxlint").OxlintConfig} */
const baseBrowserConfig = {
  ...typedLinting,
  plugins: basePlugins,
  jsPlugins: [{ name: "qlik", specifier: fileURLToPath(new URL("../../plugins/fetch.js", import.meta.url)) }],
  env: browserEnv,
  categories,
  rules: {
    ...recommendedRules,
    "qlik/no-native-fetch": "warn",
  },
};

/** @type {import("oxlint").OxlintConfig} */
const baseNodeConfig = {
  ...typedLinting,
  plugins: basePlugins,
  env: nodeEnv,
  categories,
  rules: {
    ...recommendedRules,
    "no-console": "off",
  },
};

/** @type {import("oxlint").OxlintConfig} */
const baseCommonjsConfig = {
  ...baseNodeConfig,
  env: commonjsEnv,
};

/** @type {NonNullable<import("oxlint").OxlintConfig["overrides"]>[number]} */
const commonjsOverride = {
  files: ["**/*.{cjs,cts}"],
  env: commonjsEnv,
  rules: {
    "no-console": "off",
  },
};

/** @type {NonNullable<import("oxlint").OxlintConfig["overrides"]>[number]} */
const browserCommonjsOverride = {
  ...commonjsOverride,
  rules: {
    ...commonjsOverride.rules,
    "qlik/no-native-fetch": "off",
  },
};

/** @type {NonNullable<import("oxlint").OxlintConfig["overrides"]>[number]} */
const esmOverride = {
  files: ["**/*.{mjs,mts}"],
  env: nodeEnv,
};

export {
  baseBrowserConfig,
  baseNodeConfig,
  baseCommonjsConfig,
  browserCommonjsOverride,
  commonjsOverride,
  esmOverride,
  jsFilesTypeAwareOff,
};

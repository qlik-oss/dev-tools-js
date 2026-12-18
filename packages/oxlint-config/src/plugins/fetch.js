/** @typedef {Parameters<import("oxlint/plugins-dev").RuleTester["run"]>[1]} Rule */
/** @typedef {Parameters<Extract<Rule, { create: Function }>["create"]>[0]} Context */
/** @typedef {Parameters<Context["sourceCode"]["getScope"]>[0]} Node */

/**
 * @param {Context} context
 * @param {Node & { name: string }} node
 */
function isGlobalReference(context, node) {
  /** @type {ReturnType<Context["sourceCode"]["getScope"]> | null} */
  let scope = context.sourceCode.getScope(node);
  while (scope) {
    const variable = scope.set.get(node.name);
    if (variable) {
      return variable.defs.length === 0;
    }
    scope = scope.upper;
  }
  return true;
}

/** @type {Rule} */
const noNativeFetch = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      useQlikApi: "Use fetchResource from @qlik/api for web resources, or @qlik/api/rest for Qlik REST endpoints.",
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        const callee = node.callee;
        if (
          (callee.type === "Identifier" && callee.name === "fetch" && isGlobalReference(context, callee)) ||
          (callee.type === "MemberExpression" &&
            callee.object.type === "Identifier" &&
            ["window", "self", "globalThis"].includes(callee.object.name) &&
            isGlobalReference(context, callee.object) &&
            ((!callee.computed && callee.property.type === "Identifier" && callee.property.name === "fetch") ||
              (callee.computed && callee.property.type === "Literal" && callee.property.value === "fetch")))
        ) {
          context.report({ node: callee, messageId: "useQlikApi" });
        }
      },
    };
  },
};

export default {
  meta: { name: "qlik" },
  rules: { "no-native-fetch": noNativeFetch },
};

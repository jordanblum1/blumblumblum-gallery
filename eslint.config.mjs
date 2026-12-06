import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const rawApiFetchMessage =
  "Use apiUrl() instead of a raw '/api' path in fetch() so Next.js basePath is applied.";

// Flat config replaces .eslintrc.json: eslint-config-next 16 ships flat configs
// and peers on eslint >=9, which the legacy eslintrc loader could not consume.
export default defineConfig([
  ...nextVitals,
  {
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.name='fetch'][arguments.0.type='Literal'][arguments.0.value=/^\\/api/]",
          message: rawApiFetchMessage,
        },
        {
          selector:
            "CallExpression[callee.name='fetch'][arguments.0.type='TemplateLiteral'][arguments.0.quasis.0.value.raw=/^\\/api/]",
          message: rawApiFetchMessage,
        },
        {
          selector:
            "CallExpression[callee.type='MemberExpression'][callee.object.name=/^(window|globalThis)$/][callee.property.name='fetch'][arguments.0.type='Literal'][arguments.0.value=/^\\/api/]",
          message: rawApiFetchMessage,
        },
        {
          selector:
            "CallExpression[callee.type='MemberExpression'][callee.object.name=/^(window|globalThis)$/][callee.property.name='fetch'][arguments.0.type='TemplateLiteral'][arguments.0.quasis.0.value.raw=/^\\/api/]",
          message: rawApiFetchMessage,
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const RAW_API_FETCH_MESSAGE =
  "Use apiUrl() from utils/apiUrl instead of a raw '/api' path so Next.js basePath is preserved.";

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
            "CallExpression:matches([callee.name='fetch'], [callee.object.name=/^(?:window|globalThis)$/][callee.property.name='fetch'])[arguments.0.type='Literal'][arguments.0.value=/^\\/api/]",
          message: RAW_API_FETCH_MESSAGE,
        },
        {
          selector:
            "CallExpression:matches([callee.name='fetch'], [callee.object.name=/^(?:window|globalThis)$/][callee.property.name='fetch'])[arguments.0.type='TemplateLiteral'][arguments.0.quasis.0.value.cooked=/^\\/api/]",
          message: RAW_API_FETCH_MESSAGE,
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

import cypress from "eslint-plugin-cypress";
import jsonc from "eslint-plugin-jsonc";
import noOnlyTests from "eslint-plugin-no-only-tests";
import globals from "globals";
import tseslint from "typescript-eslint";
import javascript from "./tools/eslint/javascript.js";
import reactBase from "./tools/eslint/react-base.js";
import reactJsx from "./tools/eslint/react-jsx.js";
import reactTypescript from "./tools/eslint/react-typescript.js";
import typescript from "./tools/eslint/typescript.js";

const codeFiles = ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx", "**/*.mjs"];
const tsFiles = ["**/*.ts", "**/*.tsx"];
const jsFiles = ["**/*.js", "**/*.jsx", "**/*.mjs"];

/** Restrict a list of flat config objects to the given files
 * (configs that already target specific files are left as they are) */
const forFiles = (files, configs) =>
  configs.map(config => (config.files ? config : { ...config, files }));

export default [
  {
    ignores: [
      "**/node_modules/",
      "**/dist/",
      "**/demo-dist/",
      "**/cypress/downloads/",
      "**/cypress/screenshots/"
    ]
  },
  {
    linterOptions: {
      // ESLint 9+ reports unused eslint-disable comments by default, ESLint 8 did not
      reportUnusedDisableDirectives: "off"
    }
  },
  ...jsonc.configs["flat/base"],
  ...forFiles(codeFiles, [
    {
      plugins: { "@typescript-eslint": tseslint.plugin },
      languageOptions: { sourceType: "module" }
    },
    reactBase,
    reactTypescript,
    reactJsx,
    {
      rules: {
        "no-var": 2,
        "no-console": [1, { allow: ["warn", "error", "info"] }],
        "no-debugger": 2,
        "no-empty": [2],
        "no-extra-boolean-cast": 2,
        "no-extra-semi": 1,
        "no-inner-declarations": [2, "functions"],
        "no-undef": 2,
        "no-unneeded-ternary": 1,
        "no-unsafe-negation": 2,
        "prefer-const": [1, { destructuring: "all" }],
        "no-unused-vars": 0,
        // caughtErrors: "none" was the default in typescript-eslint v5
        "@typescript-eslint/no-unused-vars": [
          1,
          { ignoreRestSiblings: true, caughtErrors: "none" }
        ],
        "no-use-before-define": 0,
        "@typescript-eslint/no-use-before-define": [
          "error",
          {
            functions: false,
            classes: false,
            variables: false
          }
        ]
      }
    }
  ]),
  ...forFiles(tsFiles, typescript),
  ...forFiles(jsFiles, javascript),
  ...forFiles(codeFiles, [
    {
      rules: {
        // Added to eslint:recommended after ESLint 8, kept off for now
        "no-useless-assignment": 0,
        "no-unassigned-vars": 0
      }
    }
  ]),
  ...forFiles(
    [
      "**/cypress/**/*.ts",
      "**/cypress/**/*.tsx",
      "**/cypress/**/*.js",
      "**/cypress/**/*.jsx"
    ],
    [
      cypress.configs.recommended,
      {
        plugins: { "no-only-tests": noOnlyTests },
        rules: {
          "cypress/unsafe-to-chain-command": 0,
          "no-only-tests/no-only-tests": [1, { fix: true }]
        }
      }
    ]
  ),
  ...forFiles(
    [
      "**/*.spec.ts",
      "**/*.spec.tsx",
      "**/*.spec.js",
      "**/*.spec.jsx",
      "**/*.test.ts",
      "**/*.test.tsx",
      "**/*.test.js",
      "**/*.test.jsx"
    ],
    [
      {
        languageOptions: { globals: globals.jest },
        rules: {
          "@typescript-eslint/no-unused-expressions": 0
        }
      }
    ]
  )
];

// Copied from @nx/eslint-plugin 20.4.6 (src/configs/typescript.js) when nx was removed,
// so that linting keeps the exact same rules. Converted to ESLint flat config;
// composed in /eslint.config.js.
/**
 * This configuration is intended to be applied to ALL .ts and .tsx files
 * within an Nx workspace.
 *
 * It should therefore NOT contain any rules or plugins which are specific
 * to one ecosystem, such as React, Angular, Node etc.
 */
import path from "node:path";
import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  {
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 2020,
      sourceType: "module",
      parserOptions: {
        tsconfigRootDir: path.resolve(import.meta.dirname, "../..")
      }
    },
    rules: {
      "@typescript-eslint/explicit-member-accessibility": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      /**
       * From https://typescript-eslint.io/blog/announcing-typescript-eslint-v6/#updated-configuration-rules
       *
       * The following rules were added to preserve the linting rules that were
       * previously defined v5 of `@typescript-eslint`. v6 of `@typescript-eslint`
       * changed how configurations are defined.
       *
       * TODO(eslint): re-evalute these deviations from @typescript-eslint/recommended in v20 of Nx
       */
      "@typescript-eslint/no-non-null-assertion": "warn",
      "@typescript-eslint/adjacent-overload-signatures": "error",
      "@typescript-eslint/prefer-namespace-keyword": "error",
      "no-empty-function": "off",
      "@typescript-eslint/no-empty-function": "error",
      "@typescript-eslint/no-inferrable-types": "error",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-empty-interface": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      /**
       * During the migration to use ESLint v9 and typescript-eslint v8 for new workspaces,
       * this rule would have created a lot of noise, so we are disabling it by default for now.
       *
       * TODO(eslint): we should make this part of what we re-evaluate in v20
       */
      "@typescript-eslint/no-require-imports": "off"
    }
  }
];

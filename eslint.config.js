// @ts-check

import path from "node:path";

import eslint from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import tseslint from "typescript-eslint";

// Copied from https://github.com/SyntaxColoring/web-config.
const base = defineConfig(
  includeIgnoreFile(path.join(import.meta.dirname, ".gitignore")),
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    languageOptions: {
      parserOptions: {
        // For typescript-eslint typed linting.
        projectService: true,
      },
    },
    rules: {
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        {
          // Same as the defaults with tseslint.configs.strictTypeChecked, except allowNumber.
          allowNumber: true,
          allowAny: false,
          allowBoolean: false,
          allowNever: false,
          allowNullish: false,
          allowRegExp: false,
        },
      ],
      "@typescript-eslint/no-unnecessary-condition": [
        "error",
        {
          // Override the default of "never", which would disallow `while(true)`.
          allowConstantLoopConditions: "only-allowed-literals",
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all", // By default, would only flag trailing unused args.
          argsIgnorePattern: "^_", // No ignore pattern by default.
          ignoreRestSiblings: true, // By default, would disallow `const { ignore, ...takeRest } = x`.
        },
      ],
      "@typescript-eslint/require-array-sort-compare": "error", // Off by default.
      "@typescript-eslint/no-non-null-assertion": "off", // Error by default.
      "@typescript-eslint/consistent-type-imports": [
        "error", // Off by default.
        { fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-import-type-side-effects": "error", // Off by default.
    },
  },
  {
    // For now, lint top-level files without any type-aware rules.
    // These are probably config files, which tend to be poorly covered by the project's TypeScript config,
    // causing errors like "not found by the project service" when a type-aware rule tries to run on them.
    files: ["*.{js,mjs,cjs,ts,mts,cts}"],
    extends: [tseslint.configs.disableTypeChecked],
  },
);

// Copied from https://github.com/SyntaxColoring/web-config.
const reactBase = defineConfig(
  reactHooks.configs.flat["recommended-latest"],
  reactRefresh.configs.vite,
);

export default defineConfig(
  base,
  reactBase,

  // Project-specific changes go below.
  {
    // Keep vendored shadcn/ui code close to upstream.
    files: ["src/shadcn/components/ui/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
      "@typescript-eslint/consistent-type-imports": "off",
      "@typescript-eslint/no-unnecessary-condition": "off",
    },
  },
);

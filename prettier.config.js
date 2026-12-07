// Copied from https://github.com/SyntaxColoring/web-config.
const base = {
  plugins: ["@ianvs/prettier-plugin-sort-imports"],
  importOrder: ["<BUILTIN_MODULES>", "", "<THIRD_PARTY_MODULES>", "", "^[.]"],
  // This is a floor, so it doesn't need to match the project's exact version.
  importOrderTypeScriptVersion: "5.0.0",
};

/** @type {import("prettier").Config} */
export default {
  ...base,
  plugins: [
    ...base.plugins,
    // Add project-specific plugins here.
    "prettier-plugin-tailwindcss",
  ],

  // Add project-specific settings here.
  tailwindStylesheet: "src/index.css",
  tailwindFunctions: ["cn", "cva"],
  overrides: [
    {
      // Match shadcn/ui's default formatting to avoid unnecessary diffs against upstream.
      files: "src/shadcn/**",
      options: {
        semi: false,
        trailingComma: "es5",
      },
    },
  ],
};

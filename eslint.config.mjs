import { defineConfig, globalIgnores } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  globalIgnores(["node_modules", "dist", "out", "main.js", "esbuild.config.mjs", "tests/visual/out", "tests", "vitest.config.ts"]),
  ...obsidianmd.configs.recommended,
  {
    // The community scanner reports these too; the recommended set leaves them out.
    rules: {
      "obsidianmd/prefer-create-el": "warn",
    },
  },
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ["eslint.config.*", "vitest.config.ts"],
        },
      },
    },
  },
]);


import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import react from "eslint-plugin-react";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,jsx}"],

    extends: [
      
js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"], // add this
  reactHooks.configs["recommended-latest"],
  reactRefresh.configs.vite,

    ],

    plugins: {
      react,
    },

    settings: {
      react: {
        version: "detect",
      },
    },

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },

    rules: {
      
"react/react-in-jsx-scope": "off",
  "react/jsx-uses-react": "off",
"react/prop-types": "off",
    },
  },
]);

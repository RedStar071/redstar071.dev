import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";
import baseline from "./oxlint-baseline.ts";

export default defineConfig({
  extends: [cloudflare],
  // Keep type-aware lint opt-in; generated application types need preparation.
  options: { typeAware: false, reportUnusedDisableDirectives: "off" },
  env: cloudflare.env,
  rules: {
    // React compiler rules misread Vue composables and refs.
    "react/rules-of-hooks": "off",
    "react/immutability": "off",
    "react/globals": "off",
    "react/purity": "off"
  },
  plugins: [
    ...(cloudflare.plugins ?? []),
    "vue"
  ],
  overrides: [
    {
      files: ["**/*.vue"],
      rules: {
        "no-undef": "off",
        "react/rules-of-hooks": "off",
        "react/immutability": "off",
        "react/globals": "off",
        "react/purity": "off"
      }
    },
    ...(baseline.overrides ?? [])
  ],
  ignorePatterns: [
    ...(cloudflare.ignorePatterns ?? []),
    ".nuxt/**",
    ".output/**",
    ".nitro/**",
    ".data/**",
    ".wrangler/**",
    "dist/**",
    "shared/lex/**",
    "lexicons/**",
    ...[
      "**/.agents/**",
      "**/.claude/**",
      "**/.skills/**",
      "**/.skilld/**",
      "**/.codex/**"
    ]
  ]
});

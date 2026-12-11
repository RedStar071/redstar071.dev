import { defineConfig } from "oxlint";

// Existing violations are exempt only in the listed files. New files have no migration exceptions.
// Remove each file exception when its rule findings are fixed.
export default defineConfig({
  overrides: [
    {
      files: [
        "app/components/landing/DiscordPresence.vue",
        "app/components/landing/LastFmNowPlaying.vue",
        "app/components/landing/SpotifyRecent.vue",
        "app/composables/useDiscordPresence.ts",
        "server/api/lastfm.get.ts",
        "server/routes/readme/languages.svg.get.ts",
        "server/routes/readme/stats.svg.get.ts",
        "server/utils/github.ts",
        "server/utils/music.ts",
        "server/utils/svg.ts"
      ],
      rules: {
        curly: "off"
      }
    },
    {
      files: [
        "app/composables/useComponentEmbed.ts",
        "content.config.ts",
        "modules/sync/providers/index.ts",
        "scripts/spotify-token.ts"
      ],
      rules: {
        "no-console": "off"
      }
    },
    {
      files: [
        "server/utils/svg.ts"
      ],
      rules: {
        "no-promise-executor-return": "off"
      }
    },
    {
      files: [
        "content.config.ts",
        "server/api/lastfm.get.ts"
      ],
      rules: {
        "no-unused-vars": "off"
      }
    },
    {
      files: [
        "app/components/landing/LastFmNowPlaying.vue",
        "server/routes/readme/languages.svg.get.ts"
      ],
      rules: {
        "quality/no-array-filter-map": "off"
      }
    },
    {
      files: [
        "server/utils/music.ts"
      ],
      rules: {
        "quality/no-known-value-widening": "off"
      }
    },
    {
      files: [
        "modules/sync/index.ts",
        "server/utils/card.ts"
      ],
      rules: {
        "quality/no-unsafe-dictionary-type": "off"
      }
    },
    {
      files: [
        "app/composables/useSitePreferences.ts"
      ],
      rules: {
        "react/globals": "off"
      }
    },
    {
      files: [
        "app/composables/useSitePreferences.ts"
      ],
      rules: {
        "react/immutability": "off"
      }
    },
    {
      files: [
        "app/utils/clipboard.ts",
        "content.config.ts",
        "modules/shared/airspace.ts",
        "modules/sitemap.ts",
        "modules/sync/index.ts",
        "modules/sync/providers/projects.ts",
        "modules/sync/providers/standard-site.ts",
        "server/utils/github.ts",
        "server/utils/music.ts"
      ],
      rules: {
        "react/rules-of-hooks": "off"
      }
    },
    {
      files: [
        "app/components/SiteMenu.vue",
        "app/components/landing/ProfileHero.vue",
        "app/components/landing/SpotifyRecent.vue",
        "app/composables/useDiscordPresence.ts",
        "app/utils/bluesky.ts",
        "app/utils/discordCards.ts",
        "app/utils/links.ts",
        "modules/sync/discover.ts",
        "modules/sync/index.ts",
        "modules/sync/providers/index.ts",
        "modules/sync/providers/standard-site.ts",
        "server/utils/card.ts",
        "server/utils/github.ts",
        "server/utils/music.ts"
      ],
      rules: {
        "typescript/array-type": "off"
      }
    },
    {
      files: [
        "app/components/landing/LastFmNowPlaying.vue",
        "app/pages/blog/[[]...slug[]].vue",
        "app/pages/blog/index.vue",
        "app/pages/index.vue",
        "app/pages/projects.vue",
        "modules/sync/discover.ts",
        "modules/sync/index.ts",
        "server/utils/card.ts",
        "server/utils/github.ts"
      ],
      rules: {
        "typescript/no-non-null-assertion": "off"
      }
    },
    {
      files: [
        "server/utils/github.ts"
      ],
      rules: {
        "unicorn/consistent-function-scoping": "off"
      }
    },
    {
      files: [
        "oxlint.config.ts"
      ],
      rules: {
        "unicorn/no-useless-spread": "off"
      }
    },
    {
      files: [
        "app/components/ChristmasSnow.vue",
        "app/utils/constants.ts",
        "server/utils/github.ts",
        "server/utils/music.ts",
        "server/utils/svg.ts",
        "shared/atproto.ts"
      ],
      rules: {
        "unicorn/numeric-separators-style": "off"
      }
    },
    {
      files: [
        "modules/sync/index.ts",
        "scripts/_posix-imports.ts",
        "server/utils/card.ts",
        "server/utils/music.ts",
        "server/utils/svg.ts"
      ],
      rules: {
        "unicorn/prefer-string-replace-all": "off"
      }
    },
    {
      files: [
        "app/app.vue"
      ],
      rules: {
        "unicorn/text-encoding-identifier-case": "off"
      }
    }
  ]
});

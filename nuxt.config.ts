// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    // Registered before @nuxt/ui so it is installed once; otherwise Nuxt UI merges
    // the fonts options twice and duplicates array values like the ROND axis.
    "@nuxt/fonts",
    "@nuxt/ui",
    "@nuxt/content",
    "@vueuse/nuxt",
    "nuxt-og-image",
    "nuxt-schema-org",
    "motion-v/nuxt"
  ],

  devtools: {
    enabled: true
  },

  css: ["~/assets/css/main.css"],

  site: {
    url: "https://redstar071.dev",
    name: "RedStar"
  },

  colorMode: {
    preference: "dark",
    fallback: "dark"
  },

  content: {
    experimental: {
      sqliteConnector: "native"
    }
  },
  runtimeConfig: {
    // Kept server-side: the browser only ever calls our small /api/lastfm proxy.
    lastfmApiKey: "",
    // For the README cards under /readme/*, set as Worker secrets (see .env.example).
    githubToken: "",
    // For the recently played list on the home page, set as Worker secrets (see .env.example).
    spotifyClientId: "",
    spotifyClientSecret: "",
    spotifyRefreshToken: "",
    public: {
      lastfmUsername: "redstar071",
      githubUsername: "RedStar071"
    }
  },

  future: {
    compatibilityVersion: 5
  },

  compatibilityDate: "2026-06-30",

  nitro: {
    // Every page is still prerendered and served as a static asset; the Worker only
    // answers what has to be live: /api/* and the README cards under /readme/*.
    preset: "cloudflare-module",
    // The preset runs `nuxt dev` inside workerd (miniflare), which refuses to load a dependency that
    // generates random values at module scope. The server routes use no Cloudflare bindings, so the
    // dev server runs them in a Node worker instead; production still builds for Workers.
    devServer: {
      runner: "node-worker"
    },
    // The README cards render with Takumi, whose Workers build imports its WebAssembly as a
    // module: Nitro v3 bundles WebAssembly by default, so it needs no flag.
    rolldownConfig: {
      plugins: [
        {
        // Takumi imports React on demand, only to render JSX components with hooks. The README
        // cards are plain node trees and the Worker bundle cannot leave an import unresolved,
        // so React resolves to an empty module, which Takumi reads as "not installed".
          name: "takumi-without-react",
          resolveId: id => (id === "react"
            ? "\0react-stub"
            : null),
          load: id => (id === "\0react-stub"
            ? "export default {};"
            : null)
        }
      ]
    },
    prerender: {
      routes: [
        "/",
        "/rss.xml",
        // Written by `nuxt generate` on its own; a server build has to ask. 404.html is the
        // page Cloudflare serves for an unknown path (`not_found_handling` in wrangler.jsonc).
        "/200.html",
        "/404.html"
      ],
      crawlLinks: true,
      // @nuxt/content's Cloudflare dump handler reads `/dump.<collection>.sql` through the ASSETS
      // binding, or else through serverFetch, which the Nitro v3 prerenderer does not answer from
      // public assets. Left to the Worker, the dumps are read from the ASSETS binding at runtime.
      ignore: ["/__nuxt_content/"]
    }
  },

  typescript: {
    serverTsConfig: {
      // @nuxt/content adds its collection types through `nitro.typescript.tsConfig`, which the
      // Nitro v3 server builder does not read yet, so `queryCollection` in server code sees none.
      include: ["./content/types.d.ts"]
    }
  },

  eslint: {
    config: {
      // @antfu/eslint-config provides the base and stylistic rules (see eslint.config.mjs).
      standalone: false,
      nuxt: {
        sortConfigKeys: true
      }
    }
  },

  fonts: {
    families: [
      {
        name: "Google Sans Flex",
        provider: "google",
        weights: ["300 900"]
      },
      {
        name: "Google Sans Code",
        provider: "google",
        weights: ["400 600"]
      }
    ],
    google: {
      experimental: {
        variableAxis: {
          "Google Sans Flex": {
            ROND: [
              ["0", "100"]
            ]
          }
        }
      }
    }
  },

  icon: {
    clientBundle: {
      scan: {
        globInclude: ["app/**/*.{vue,ts}", "content/**/*.yml"]
      }
    }
  },

  image: {
    domains: ["avatars.githubusercontent.com"],
    providers: {
      github: {
        name: "github",
        provider: "~/providers/github.ts"
      }
    }
  },

  ogImage: {
    zeroRuntime: true
  }
});

import { defineConfig, loadEnv } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";

export default defineConfig(({ mode }) => ({
  define: {
    "process.env.SLK_SITE_VARIANT": JSON.stringify(
      loadEnv(mode, process.cwd(), "SLK_SITE_VARIANT").SLK_SITE_VARIANT ??
        (mode === "production" ? "holding" : "full"),
    ),
  },
  plugins: [
    vinext({
      prerender: { routes: "*" },
      cache: { cdn: staticAssetsAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
}));

import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
  plugins: [
    tailwind(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "GymTrack",
        short_name: "GymTrack",
        theme_color: "#101113",
        background_color: "#101113",
        display: "standalone",
        icons: [192, 512].map((n) => ({
          src: "/icon-" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
        })),
      },
      workbox: {
        globPatterns: ["**/*.{html,js,css,woff2,svg,png}"],
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && url.pathname === "/api/workouts",
            handler: "NetworkFirst",
            options: {
              cacheName: "sample-workouts-v1",
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
  server: { proxy: { "/api": "http://127.0.0.1:8788" } },
});

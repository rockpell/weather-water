import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { sentryVitePlugin } from "@sentry/vite-plugin";

import aitDevtools from "@apps-in-toss/devtools/unplugin";

export default defineConfig({
  plugins: [
    aitDevtools.vite(),
    react(),
    sentryVitePlugin({
      org: "rockpell",
      project: "weather-water",
      // auth token은 업로드 시 필요하지만 플러그인이 빌드 중 Debug ID를 주입하도록 설정합니다.
      telemetry: false,
    }),
  ],
  build: {
    sourcemap: true,
  },
});

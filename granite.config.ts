import { defineConfig } from "@apps-in-toss/web-framework/config";
import { sentry } from "@granite-js/plugin-sentry";

export default defineConfig({
  appName: "weather-water",
  brand: {
    displayName: "오늘 물 몇 잔?",
    primaryColor: "#3182F6",
    icon: "https://static.toss.im/icons/png/4x/icon-water-drop-filled.png",
  },
  web: {
    host: "localhost",
    port: 5173,
    commands: {
      dev: "vite dev",
      build: "vite build",
    },
  },
  permissions: [
    {
      name: 'geolocation',
      access: 'access',
    }
  ],
  plugins: [
    sentry({ useClient: false }),
  ],
  outdir: "dist",
});

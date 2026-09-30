import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "weather-water",

  brand: {
    primaryColor: "#3182F6",
  },

  permissions: [
    {
      name: "geolocation",
      access: "access",
    },
  ],

  webBundleDir: "dist",
});

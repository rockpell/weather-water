import { TDSMobileAITProvider } from "@toss/tds-mobile-ait";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import config from "../granite.config.ts";
import App from "./App.tsx";
import "./index.css";
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: "https://e2f621da44a44f2982922c0c46a623fe@o4511635648151552.ingest.us.sentry.io/4511740172042240",
  enableNative: false,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TDSMobileAITProvider brandPrimaryColor={config.brand.primaryColor}>
      <App />
    </TDSMobileAITProvider>
  </StrictMode>,
);

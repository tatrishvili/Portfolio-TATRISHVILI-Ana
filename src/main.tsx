import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

// Self-hosted fonts (no Google Fonts request): Baloo 2 for titles, Nunito for text.
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/800.css";

import "./index.css";
import "./map/map.css";
import App from "./App";
import { LangProvider } from "./i18n";

// A reload always starts at the top of the map (the browser would otherwise jump back to where
// you were), so the portal intro plays every time.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LangProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </LangProvider>
  </StrictMode>
);

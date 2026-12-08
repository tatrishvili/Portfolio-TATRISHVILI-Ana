import { Route, Routes } from "react-router";
import CaseStudyPage from "./pages/CaseStudyPage";
import MapPage from "./pages/MapPage";
import NotFoundPage from "./pages/NotFoundPage";

/**
 * Real URLs (shareable, work with the browser back button):
 *   /                → the game map (levels 0 → 4)
 *   /projets/:slug   → a project case study
 *   anything else    → 404 « Zone inconnue »
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MapPage />} />
      <Route path="/projets/:slug" element={<CaseStudyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

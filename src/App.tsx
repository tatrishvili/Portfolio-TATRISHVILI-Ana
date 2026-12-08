import { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router";
import MapPage from "./pages/MapPage";

// The project pages and the 404 are in their own small files: the homepage doesn't download them.
// They are fetched quietly once the page is idle, so opening a project stays instant.
const loadCaseStudy = () => import("./pages/CaseStudyPage");
const loadNotFound = () => import("./pages/NotFoundPage");
const CaseStudyPage = lazy(loadCaseStudy);
const NotFoundPage = lazy(loadNotFound);

/**
 * Real URLs (shareable, work with the browser back button):
 *   /                → the game map (levels 0 → 4)
 *   /projets/:slug   → a project case study
 *   anything else    → 404 « Zone inconnue »
 */
export default function App() {
  useEffect(() => {
    const preload = () => { loadCaseStudy(); loadNotFound(); };
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(preload, { timeout: 4000 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(preload, 2000);
    return () => clearTimeout(id);
  }, []);

  return (
    // fallback: nothing (the page background is already the night sky) — shown only for a split second
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<MapPage />} />
        <Route path="/projets/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

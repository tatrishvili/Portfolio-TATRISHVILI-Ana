import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4 V15" /><path d="M7 10.5 L12 15.5 L17 10.5" /><path d="M5 20 H19" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M6 6 L18 18" /><path d="M18 6 L6 18" />
  </svg>
);

/**
 * « Mon CV »: shows the whole CV page at once (fitted to the screen). Click the page to zoom in
 * and read the details, click again to zoom out. Downloading is optional (small button below).
 * Closes with ×, the Escape key or a click on the dark background.
 */
export default function CvViewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const l1 = t.map.l1;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (!open) return;
    setZoom(false);
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; before?.focus(); };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className={`cv-overlay ${zoom ? "is-zoom" : ""}`} onClick={onClose} role="dialog" aria-modal="true" aria-label={l1.cvTitle} data-lenis-prevent>
      <button ref={closeRef} type="button" className="cv-close" onClick={onClose} aria-label={l1.cvClose}><CloseIcon /></button>
      <figure className="cv-page" onClick={(e) => e.stopPropagation()}>
        <img
          src={asset("cv/cv-preview.webp")}
          alt={l1.cvAlt}
          width={1241}
          height={1755}
          onClick={() => setZoom((z) => !z)}
          title={zoom ? l1.cvZoomOut : l1.cvZoomIn}
        />
        <figcaption className="cv-actions">
          <span className="cv-hint">{zoom ? l1.cvZoomOut : l1.cvZoomIn}</span>
          <a className="cv-download" href={asset("cv/CV-Ana-Tatrishvili.pdf")} download>
            <DownloadIcon /> {l1.cvDownload}
          </a>
        </figcaption>
      </figure>
    </div>,
    document.body,
  );
}

import { useEffect, useState } from "react";

/** true when the screen is at least `px` wide (re-renders when you resize). */
export function useMinWidth(px: number) {
  const query = `(min-width: ${px}px)`;
  const [ok, setOk] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setOk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return ok;
}

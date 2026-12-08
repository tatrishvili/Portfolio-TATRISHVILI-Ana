/**
 * Remembers where the visitor was on the map, for this browser tab only (sessionStorage).
 * Coming back from a project page → they land where they left, the intro doesn't replay
 * and the levels already visited stay lit. A new visit (new tab) starts from the beginning.
 * Every access is in try/catch: private browsing can block storage, the site must still work.
 */
const KEY = "ana-map";

type Memory = { y: number; h: number; desktop: boolean; visited: number };

export function readMapMemory(): Memory | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Memory) : null;
  } catch {
    return null;
  }
}

export function saveMapMemory(m: Memory) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* storage blocked: nothing to remember, no problem */
  }
}

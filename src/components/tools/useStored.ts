import { useEffect, useState } from "react";

/** State saved in this browser's localStorage; read after mount to avoid hydration mismatch. */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (ready) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch {
        /* Keep the tool usable when browser storage is blocked or full. */
      }
    }
  }, [key, value, ready]);
  return [value, setValue] as const;
}

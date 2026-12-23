/*
 * useHashRoute — the current page, kept in step with the address bar.
 */

import { useEffect, useMemo, useState } from "react";
import { parseRoute } from "../lib/routes";

export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return useMemo(() => parseRoute(hash), [hash]);
}

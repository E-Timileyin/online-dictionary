/*
 * useLocalStorage — useState that survives page reloads.
 * Falls back to plain state when storage is blocked or full.
 */

import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved !== null && isValid(saved) ? saved : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private mode or quota exceeded: keep the in-memory value
    }
  }, [key, value]);

  return [value, setValue];
}

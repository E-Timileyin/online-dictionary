/*
 * useDictionary — request state for the current word (loading, success, error).
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { DictionaryError, fetchWord } from "../lib/api";

const IDLE = { status: "idle", word: "", entry: null, errorType: null };

export function useDictionary(onFound) {
  const [state, setState] = useState(IDLE);
  const controllerRef = useRef(null);

  /** Start a lookup; any request still in flight is cancelled. */
  const search = useCallback(
    async (word) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      setState({ status: "loading", word, entry: null, errorType: null });

      try {
        const entry = await fetchWord(word, controller.signal);
        if (controller.signal.aborted) return;
        setState({ status: "success", word, entry, errorType: null });
        onFound?.(entry);
      } catch (error) {
        if (controller.signal.aborted) return;
        if (!(error instanceof DictionaryError)) console.error(error);
        setState({ status: "error", word, entry: null, errorType: error.type ?? "service" });
      }
    },
    [onFound],
  );

  /** Back to the welcome screen. */
  const reset = useCallback(() => {
    controllerRef.current?.abort();
    setState(IDLE);
  }, []);

  useEffect(() => () => controllerRef.current?.abort(), []);

  return { ...state, search, reset };
}

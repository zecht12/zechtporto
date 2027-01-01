"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { STAGE_QUERY } from "./gsap";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(STAGE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function useIsStage() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(STAGE_QUERY).matches, () => false);
}

/**
 * The open project lives in browser history, so the back button (and the phone's
 * back gesture) closes the details instead of leaving the site.
 */
export function useProjectHistory(beforeChange: () => void) {
  const [openId, setOpenId] = useState<string | null>(null);
  const before = useRef(beforeChange);
  const closing = useRef(false);

  useEffect(() => {
    before.current = beforeChange;
  });

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    // A reload can leave a detail entry behind; neutralise it.
    if (window.history.state?.project) {
      window.history.replaceState({ ...window.history.state, project: null }, "");
    }
    const onPop = (event: PopStateEvent) => {
      closing.current = false;
      before.current();
      setOpenId(event.state?.project ?? null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const open = useCallback((id: string) => {
    if (window.history.state?.project) return;
    before.current();
    window.history.pushState({ project: id }, "");
    setOpenId(id);
  }, []);

  // The guard stops a double press from walking back past the site.
  const close = useCallback(() => {
    if (closing.current || !window.history.state?.project) return;
    closing.current = true;
    window.history.back();
  }, []);

  return { openId, open, close };
}

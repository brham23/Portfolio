"use client";

import { useSyncExternalStore } from "react";

/** Tiny shared flag: has the intro loader finished? Hero animations wait for it. */
let done = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => done,
    () => false,
  );
}

/**
 * Runs in <head> before paint: skip the intro on repeat visits in the same session
 * and for reduced-motion visitors, so the loader never flashes.
 */
export const introScript = `try{var s=sessionStorage.getItem('bs-intro')==='1';if(s||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='skip'}sessionStorage.setItem('bs-intro','1')}catch(e){}`;

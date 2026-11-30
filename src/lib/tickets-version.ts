"use client";

import { useSyncExternalStore } from "react";

// A tiny shared counter used to refresh ticket data after a change.
// Next keeps old pages alive in the background, so a page can show stale tickets.
// After a create, edit or delete we call bumpTicketsVersion(), and any page that
// calls useTicketsVersion() re-fetches its data because the number changed.
let version = 0;
const listeners = new Set<() => void>();

export function bumpTicketsVersion() {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function useTicketsVersion() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => version,
    () => 0
  );
}

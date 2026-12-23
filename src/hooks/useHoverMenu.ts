"use client";

import { PointerEvent, useEffect, useRef } from "react";

// Pointer handlers for a menu's wrapper (its button and panel): a mouse closes the menu shortly after leaving, and
// coming back in time keeps it open. With `open`, entering also opens it. Touch and keyboard still open and close
// it by click. Hover only counts for a real mouse: a tap on a touch screen fires a hover and then a click, which
// would open the menu and close it again straight away.
export function useHoverMenu(hide: () => void, open?: () => void) {
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelLeave = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = null;
  };
  useEffect(() => cancelLeave, []);

  return {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelLeave();
      open?.();
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelLeave();
      leaveTimer.current = setTimeout(hide, 200);
    },
  };
}

import { useEffect, type RefObject } from "react";

export interface ScrollLockNode {
  parentElement: ScrollLockNode | null;
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  scrollLeft: number;
  scrollWidth: number;
  clientWidth: number;
}

const SCROLLABLE_OVERFLOW = new Set(["auto", "scroll", "overlay"]);

function defaultGetOverflow<T extends ScrollLockNode>(
  node: T,
): { overflowX: string; overflowY: string } {
  const style = window.getComputedStyle(node as unknown as Element);
  return {
    overflowX: style.overflowX,
    overflowY: style.overflowY,
  };
}

/**
 * Determines whether a wheel or touch gesture originating at `target` should
 * be allowed to scroll inside `dialog` without chaining or rubber-banding the
 * outer document/backdrop.
 */
export function shouldAllowModalScroll<T extends ScrollLockNode>(
  dialog: T,
  target: T | null,
  deltaX: number,
  deltaY: number,
  getOverflow: (node: T) => {
    overflowX: string;
    overflowY: string;
  } = defaultGetOverflow,
): boolean {
  if (deltaX === 0 && deltaY === 0) return true;
  if (!target || target === dialog) return false;

  const chain: T[] = [];
  let node: T | null = target;
  while (node && node !== dialog) {
    chain.push(node);
    node = node.parentElement as T | null;
  }

  if (node !== dialog) {
    return false;
  }

  if (Math.abs(deltaY) >= Math.abs(deltaX)) {
    for (const el of chain) {
      const { overflowY } = getOverflow(el);
      if (
        SCROLLABLE_OVERFLOW.has(overflowY) &&
        el.scrollHeight > el.clientHeight
      ) {
        if (
          (deltaY < 0 && el.scrollTop > 0) ||
          (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1)
        ) {
          return true;
        }
      }
    }
    return false;
  }

  for (const el of chain) {
    const { overflowX } = getOverflow(el);
    if (SCROLLABLE_OVERFLOW.has(overflowX) && el.scrollWidth > el.clientWidth) {
      if (
        (deltaX < 0 && el.scrollLeft > 0) ||
        (deltaX > 0 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
      ) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Prevents trackpad wheel and touch overscroll / scroll-chaining outside
 * scrollable bounds while a native modal `<dialog>` is open, without mutating
 * `html`/`body` overflow or position.
 */
export function useModalScrollLock(
  dialogRef: RefObject<HTMLDialogElement | null>,
  isOpen: boolean,
): void {
  useEffect(() => {
    if (!isOpen) return;

    let lastTouchX = 0;
    let lastTouchY = 0;

    const handleWheel = (e: WheelEvent) => {
      const dialog = dialogRef.current;
      if (!dialog || !dialog.open) return;
      if (e.ctrlKey) return;

      const target = e.target instanceof Element ? e.target : null;
      if (!shouldAllowModalScroll(dialog, target, e.deltaX, e.deltaY)) {
        e.preventDefault();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const dialog = dialogRef.current;
      if (!dialog || !dialog.open) return;
      if (e.touches.length !== 1) return;

      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = lastTouchX - currentX;
      const deltaY = lastTouchY - currentY;
      lastTouchX = currentX;
      lastTouchY = currentY;

      const target = e.target instanceof Element ? e.target : null;
      if (
        !shouldAllowModalScroll(dialog, target, deltaX, deltaY) &&
        e.cancelable
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [dialogRef, isOpen]);
}

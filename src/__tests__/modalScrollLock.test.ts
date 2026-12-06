import { describe, it, expect } from "vitest";
import {
  shouldAllowModalScroll,
  type ScrollLockNode,
} from "../utils/modalScrollLock";

interface MockNode extends ScrollLockNode {
  overflowX?: string;
  overflowY?: string;
}

function makeNode(overrides: Partial<MockNode> = {}): MockNode {
  return {
    parentElement: null,
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0,
    scrollLeft: 0,
    scrollWidth: 0,
    clientWidth: 0,
    overflowX: "visible",
    overflowY: "visible",
    ...overrides,
  };
}

const getOverflow = (node: MockNode) => ({
  overflowX: node.overflowX ?? "visible",
  overflowY: node.overflowY ?? "visible",
});

describe("shouldAllowModalScroll", () => {
  it("blocks scroll when target is null, dialog itself (backdrop), or outside dialog", () => {
    const dialog = makeNode({ overflowY: "hidden" });
    const outside = makeNode({
      parentElement: makeNode(),
      overflowY: "auto",
      scrollHeight: 1000,
      clientHeight: 400,
      scrollTop: 100,
    });

    expect(shouldAllowModalScroll(dialog, null, 0, -20, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, dialog, 0, -20, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, outside, 0, -20, getOverflow)).toBe(
      false,
    );
  });

  it("allows zero-delta events", () => {
    const dialog = makeNode();
    expect(shouldAllowModalScroll(dialog, null, 0, 0, getOverflow)).toBe(true);
  });

  it("blocks scroll inside non-scrollable modal header or footer", () => {
    const dialog = makeNode({ overflowY: "hidden" });
    const header = makeNode({ parentElement: dialog, overflowY: "visible" });
    const title = makeNode({ parentElement: header, overflowY: "visible" });

    expect(shouldAllowModalScroll(dialog, title, 0, -15, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, title, 0, 15, getOverflow)).toBe(
      false,
    );
  });

  it("blocks scroll inside overflow-y: auto container when content does not overflow", () => {
    const dialog = makeNode({ overflowY: "hidden" });
    const body = makeNode({
      parentElement: dialog,
      overflowY: "auto",
      clientHeight: 500,
      scrollHeight: 500,
      scrollTop: 0,
    });
    const child = makeNode({ parentElement: body });

    expect(shouldAllowModalScroll(dialog, child, 0, -10, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, child, 0, 10, getOverflow)).toBe(
      false,
    );
  });

  it("handles vertical scroll boundaries on overflowing containers", () => {
    const dialog = makeNode({ overflowY: "hidden" });
    const body = makeNode({
      parentElement: dialog,
      overflowY: "auto",
      clientHeight: 500,
      scrollHeight: 1000,
      scrollTop: 0,
    });
    const child = makeNode({ parentElement: body });

    // At top: swipe down (deltaY < 0) is blocked; scroll down (deltaY > 0) is allowed
    expect(shouldAllowModalScroll(dialog, child, 0, -20, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, child, 0, 20, getOverflow)).toBe(
      true,
    );

    // In middle: both directions allowed
    body.scrollTop = 200;
    expect(shouldAllowModalScroll(dialog, child, 0, -20, getOverflow)).toBe(
      true,
    );
    expect(shouldAllowModalScroll(dialog, child, 0, 20, getOverflow)).toBe(
      true,
    );

    // At bottom (exact and fractional DPR): scroll down (deltaY > 0) is blocked; scroll up allowed
    body.scrollTop = 500;
    expect(shouldAllowModalScroll(dialog, child, 0, 20, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, child, 0, -20, getOverflow)).toBe(
      true,
    );

    body.scrollTop = 499.5;
    expect(shouldAllowModalScroll(dialog, child, 0, 20, getOverflow)).toBe(
      false,
    );
  });

  it("falls back to outer scrollable inside dialog when inner scrollable is at its boundary", () => {
    const dialog = makeNode({ overflowY: "hidden" });
    const outer = makeNode({
      parentElement: dialog,
      overflowY: "auto",
      clientHeight: 500,
      scrollHeight: 1200,
      scrollTop: 120,
    });
    const inner = makeNode({
      parentElement: outer,
      overflowY: "auto",
      clientHeight: 200,
      scrollHeight: 400,
      scrollTop: 0,
    });
    const leaf = makeNode({ parentElement: inner });

    expect(shouldAllowModalScroll(dialog, leaf, 0, -15, getOverflow)).toBe(
      true,
    );
  });

  it("handles horizontal gestures and boundaries on overflow-x: auto containers", () => {
    const dialog = makeNode({ overflowY: "hidden" });
    const scroller = makeNode({
      parentElement: dialog,
      overflowX: "auto",
      clientWidth: 300,
      scrollWidth: 600,
      scrollLeft: 0,
    });
    const item = makeNode({ parentElement: scroller });

    expect(shouldAllowModalScroll(dialog, item, -15, 0, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, item, 15, 0, getOverflow)).toBe(true);

    scroller.scrollLeft = 100;
    expect(shouldAllowModalScroll(dialog, item, -15, 0, getOverflow)).toBe(
      true,
    );
    expect(shouldAllowModalScroll(dialog, item, 15, 0, getOverflow)).toBe(true);

    scroller.scrollLeft = 299.5;
    expect(shouldAllowModalScroll(dialog, item, 15, 0, getOverflow)).toBe(
      false,
    );
    expect(shouldAllowModalScroll(dialog, item, -15, 0, getOverflow)).toBe(
      true,
    );
  });
});

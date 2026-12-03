/**
 * Detects whether the current runtime environment is an Apple platform
 * (macOS, iPhone, iPad, or iPod). SSR-safe: returns false when navigator is unavailable.
 */
export function isApplePlatform(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }

  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };
  const platform =
    nav.userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    "";

  return /mac|iphone|ipad|ipod/i.test(platform);
}

/**
 * Returns the platform-appropriate keyboard shortcut label for opening the command palette.
 */
export function getShortcutLabel(): string {
  return isApplePlatform() ? "⌘K" : "Ctrl K";
}

/**
 * Formats the current time and UTC offset for Varna, Bulgaria (Europe/Sofia).
 */
export function formatVarnaTime(now: Date = new Date()): {
  time: string;
  offset: string;
} {
  const rawTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Sofia",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  const time = rawTime.replace(/^24:/, "00:");

  const offsetParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Sofia",
    timeZoneName: "shortOffset",
  }).formatToParts(now);

  const tzName = offsetParts.find(
    (part) => part.type === "timeZoneName",
  )?.value;
  const normalizedOffset = tzName ? tzName.replace(/^GMT/, "UTC") : "";
  const offset =
    normalizedOffset && normalizedOffset !== "UTC" ? normalizedOffset : "UTC+2";

  return { time, offset };
}

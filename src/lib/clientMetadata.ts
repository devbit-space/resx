/**
 * Utility functions to collect and format client metadata for API requests
 */

// Get the app version from environment variables
// Using NEXT_PUBLIC_ prefix so it's accessible in both server and client contexts
const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION || "0.1.0"; // Fallback to default if env var not set

/**
 * Get client metadata for the current environment
 * @returns Client metadata string in the format: type=desktop;version=0.1.0;os=...
 */
export function getClientMetadata(): string {
  const metadata = {
    type: "desktop",
    version: APP_VERSION,
    os: getOSName(),
    os_version: getOSVersion(),
    device: getDeviceInfo(),
  };

  // Format as key=value;key=value
  return Object.entries(metadata)
    .map(([key, value]) => `${key}=${value}`)
    .join(";");
}

/**
 * Get the operating system name
 */
function getOSName(): string {
  if (typeof window === "undefined") return "server";

  const userAgent = window.navigator.userAgent;

  if (userAgent.includes("Windows")) return "Windows";
  if (userAgent.includes("Mac")) return "macOS";
  if (userAgent.includes("Linux")) return "Linux";
  if (userAgent.includes("iPhone") || userAgent.includes("iPad")) return "iOS";
  if (userAgent.includes("Android")) return "Android";

  return "unknown";
}

/**
 * Get the operating system version (best effort)
 */
function getOSVersion(): string {
  if (typeof window === "undefined") return "server";

  const userAgent = window.navigator.userAgent;

  // Try to extract version information
  // This is a simplified approach and won't work for all OS types
  const versionRegex = /(Windows NT|Mac OS X|Android) ([0-9._]+)/;
  const match = userAgent.match(versionRegex);

  if (match && match[2]) {
    return match[2].replace(/_/g, ".");
  }

  return "unknown";
}

/**
 * Get device information (browser/renderer)
 */
function getDeviceInfo(): string {
  if (typeof window === "undefined") return "server";

  const userAgent = window.navigator.userAgent;

  // Get browser name
  if (userAgent.includes("Chrome")) return "Chrome";
  if (userAgent.includes("Firefox")) return "Firefox";
  if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) return "Safari";
  if (userAgent.includes("Edge")) return "Edge";
  if (userAgent.includes("MSIE") || userAgent.includes("Trident/")) return "IE";

  return "unknown";
}

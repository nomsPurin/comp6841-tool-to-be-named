export function detectPlatform() {
  const platform = navigator.platform
    || navigator.userAgentData?.platform
    || "Unknown";

  return {
    label: "Platform/OS",
    value: platform,
  };
}
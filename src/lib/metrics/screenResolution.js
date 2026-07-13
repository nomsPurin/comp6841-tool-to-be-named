export function detectScreenResolution() {
  const resolution = `${window.screen.width}x${window.screen.height}`;

  return {
    label: "Screen Resolution",
    value: resolution,
  };
}
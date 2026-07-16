export function detectCanvas() {
  const canvas = document.createElement("canvas");
  const webGl = canvas.getContext("webGl") || canvas.getContext("experimental-webGl");

  let webGlRenderer = "Not supported";
  let webGlVendor = "Not supported";

  if (webGl) {
    const debugInfo = webGl.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      webGlRenderer = webGl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      webGlVendor = webGl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
    }
  }

  // similar method to fonts fingerprinting; create image offscreen to test
  const canvas2d = document.createElement("canvas");
  const ctx = canvas2d.getContext("2d");
  ctx.textBaseline = "top";
  ctx.font = "14px 'Arial'";
  ctx.fillStyle = "rgb(255, 0, 153)";
  ctx.fillRect(125, 1, 62, 20);
  ctx.fillStyle = "rgb(0, 167, 251)";
  ctx.fillText("Canvas Fingerprint Test", 2, 15);

  const canvasDataURL = canvas2d.toDataURL();

  return {
    label: "Canvas Rendering",
    value: `${webGlVendor} — ${webGlRenderer}`,
    canvasHash: canvasDataURL,
  };
}
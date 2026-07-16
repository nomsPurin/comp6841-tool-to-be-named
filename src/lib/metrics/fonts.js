export function detectFonts() {
  const testFonts = [
    "Arial", "Verdana", "Times New Roman", "Courier New",
    "Georgia", "Segoe UI", "San Francisco", "Helvetica Neue",
    "Comic Sans MS", "Impact", "Trebuchet MS"
  ];

  const baseFonts = ["monospace", "sans-serif", "serif"];

  const span = document.createElement("span");

  // we test fonts offscreen
  span.style.position = "absolute";
  span.style.left = "-9999px";

  // m's and i's vary significantly across UAs
  span.textContent = "mmmmmmmmmmlli";
  span.style.fontSize = "72px";

  document.body.appendChild(span);

  const baseWidths = {};
  baseFonts.forEach((baseFont) => {
    span.style.fontFamily = baseFont;
    baseWidths[baseFont] = span.offsetWidth;
  });

  const detected = testFonts.filter((font) => {
    return baseFonts.some((baseFont) => {
      span.style.fontFamily = `'${font}', ${baseFont}`;
      return span.offsetWidth !== baseWidths[baseFont];
    });
  });

  document.body.removeChild(span);

  return {
    label: "Fonts",
    value: detected.length > 0 ? detected.join(", ") : "None",
  };
}
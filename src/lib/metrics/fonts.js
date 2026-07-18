export function detectFonts() {
  const testFonts = [
    "Verdana", "Times New Roman", "Courier New",
    "Georgia", "Segoe UI", "San Francisco", "Helvetica Neue",
    "Comic Sans MS", "Impact", "Trebuchet MS"
  ];

  const fallbackFonts = ["Arial Black", "Arial"];
  
  const span = document.createElement("span");

  // we test fonts offscreen
  span.style.position = "absolute";
  span.style.left = "-9999px";

  // m's, l's, and i's vary significantly across UAs
  span.textContent = "mmmmmmmmmmlli";
  span.style.fontSize = "72px";

  document.body.appendChild(span);

  span.style.fontFamily = fallbackFonts.map(f => `'${f}'`).join(", ");
  const baselineWidth = span.offsetWidth;

  const detected = testFonts.filter((font) => {
    span.style.fontFamily = `'${font}', ${fallbackFonts.map(f => `'${f}'`).join(", ")}`;
    return span.offsetWidth !== baselineWidth;
  });

  document.body.removeChild(span);

  return {
    label: "Fonts",
    value: detected.length > 0 ? detected.join(", ") : "None",
  };
}
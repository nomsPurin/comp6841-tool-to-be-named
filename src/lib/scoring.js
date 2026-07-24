import { BROWSER_SHARE, OS_SHARE, SCREEN_RESOLUTION_SHARE } from './marketShareData';
import { calculateSurprisal } from './entropy';

const COMMON_DEFAULT_FONTS = new Set([
  "Arial", "Verdana", "Times New Roman", "Courier New", "Georgia", "Trebuchet MS"
]);

export function estimateFontEntropy(detectedFonts) {
  const total = detectedFonts.length;
  const uncommonCount = detectedFonts.filter(f => !COMMON_DEFAULT_FONTS.has(f)).length;

  // more total fonts = more likelihood of distinct combinations
  const baseEntropy = Math.log2(total + 1);
  
  // more uniqueness for uncommon fonts
  const uncommonBonus = uncommonCount * 1.5;

  return baseEntropy + uncommonBonus;
}

// from EFF Panotpiclick/Cover Your Tracks research
const CANVAS_BASELINE_BITS = 10;

export function estimateWebGlEntropy(rendererString) {
  const genericIndicators = ["Generic", "Software", "SwiftShader", "Basic Render"];
  const isGeneric = genericIndicators.some(term => rendererString.includes(term));

  // lower entropy bits for common indicators
  if (isGeneric) return CANVAS_BASELINE_BITS - 4;
  
  const hasSpecificModel = /\b[A-Z]\d+\b/.test(rendererString);
  return hasSpecificModel ? CANVAS_BASELINE_BITS + 6 : CANVAS_BASELINE_BITS;
}

// extract UA/OS from strings

export function extractBrowserName(userAgent) {
  if (userAgent.includes("OPR")) return "Opera";
  if (userAgent.includes("Edg")) return "Edge";
  if (userAgent.includes("Chrome")) return "Chrome";
  if (userAgent.includes("Safari")) return "Safari";
  if (userAgent.includes("Firefox")) return "Firefox";
  return "Unknown";
}

export function extractOsName(platform, userAgent) {
  if (platform.includes("Mac")) return "macOS";
  if (platform.includes("Win")) return "Windows";
  if (userAgent.includes("Android")) return "Android";
  if (userAgent.includes("Linux")) return "Linux";
  if (userAgent.includes("iPhone") || userAgent.includes("iPad")) return "iOS";
  return "Unknown";
}

// final scoring logic

// Represents a "typical" configuration: Chrome, Windows, 1920x1080, common fonts, generic WebGl
function calculateBaselineBits() {
  const typicalBrowserBits = calculateSurprisal("Chrome", BROWSER_SHARE);
  const typicalOsBits = calculateSurprisal("Windows", OS_SHARE);
  const typicalResolutionBits = calculateSurprisal("1920x1080", SCREEN_RESOLUTION_SHARE);
  const typicalFontsBits = estimateFontEntropy(["Arial", "Verdana", "Times New Roman", "Courier New", "Georgia", "Trebuchet MS"]);
  const typicalWebGlBits = estimateWebGlEntropy("Generic Renderer");

  return typicalBrowserBits + typicalOsBits + typicalResolutionBits + typicalFontsBits + typicalWebGlBits;
}

export function calculateRelativeDetectability(userBits, typicalBits) {
  const baselineBitsDiff = userBits - typicalBits;
  const relativeRarity = Math.pow(2, baselineBitsDiff);
  return relativeRarity;
}

export function calculateDetectability({ browser, platform, screenResolution, fonts, webGl }) {
  const browserName = extractBrowserName(browser.value);
  const osName = extractOsName(platform.value, browser.value);

  const browserBits = calculateSurprisal(browserName, BROWSER_SHARE);
  const osBits = calculateSurprisal(osName, OS_SHARE);
  const resolutionBits = calculateSurprisal(screenResolution.value, SCREEN_RESOLUTION_SHARE);

  const detectedFontList = fonts.value === "None" ? [] : fonts.value.split(", ");
  const fontsBits = estimateFontEntropy(detectedFontList);

  const webGlBits = estimateWebGlEntropy(webGl.value);

  const totalBits = browserBits + osBits + resolutionBits + fontsBits + webGlBits;
  const anonymitySetSize = Math.round(Math.pow(2, totalBits));

  const typicalBits = calculateBaselineBits();
  const relativeRarity = calculateRelativeDetectability(totalBits, typicalBits);

  return {
    metricBreakdown: {
      browser: { name: browserName, bits: browserBits.toFixed(1) },
      platform: { name: osName, bits: osBits.toFixed(1) },
      screenResolution: { bits: resolutionBits.toFixed(1) },
      webGl: { bits: webGlBits.toFixed(1) },
      fonts: { bits: fontsBits.toFixed(1) },
    },
    totalBits: totalBits.toFixed(1),
    anonymitySetSize,
    typicalBits: typicalBits.toFixed(1),
    relativeRarity: relativeRarity.toFixed(1),
  };
}
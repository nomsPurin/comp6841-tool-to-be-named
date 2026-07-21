

export function mitigateGeneral() { 
  return {
    intro: "It is important to note that sometimes trying to be more private can actually make you more detectable. We have broken down advice for each metric below, but here are some general tips to stay private online:",
    tips: [
      "Use a privacy-focused browser (such as Brave or Tor Browser) which give full coverage regardless of your personal activity (e.g. the number of extensions you install).",
      "Avoid combining too many privacy tools individually, as if websites know you have purposefully shut them off, this sets you apart from the common users who do not.",
      "Remember that VPNs alone don't mask much; they only cover your computer's name (IP address), but websites can still see the specific details.",
      "Always remain aware that no method is 100% foolproof; be alert of your own activity and operate under the assumption that whatever you do could be tracked back to you.",
    ],
  };
}

export function mitigateBrowser() {
  return "If you are already using common browsers like Chrome, you're already doing great—consider browsers like Brave and Tor for all around anti-fingerprinting. They tell websites you are using a common browser, with common settings, and so you can keep as many extensions as you would delight. If you prefer to use your normal browser, then make sure you regularly update it to keep up with the 'most common browser version'.";
}

export function mitigatePlatform() {
  return "Platforms are one of the hardest things to hide as it is wired into your device itself. So, fixing this metric comes down to fixing those around it. For example, if you prefer not to use privacy browsers, avoid installing fonts where you can.";
}

export function mitigateScreenResolution() {
  return "Try resizing your browser window to a standard size (such as 1920x1080) rather than browsing fullscreen.";
}

export function mitigateFonts() {
  return "Avoid installing extra or unusual fonts if not using a privacy browser. These fonts set you apart from the default set typically installed on systems like macOS and Windows.";
}

export function mitigateWebGl() {
  return "Extensions like Canvas Blocker can help hide your hardware details to websites. Disclaimer: avoid installing too many extensions, as websites can see this number too, and can make you more identifiable.";
}
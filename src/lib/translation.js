// explaining technical concepts in a non-technical way

export function translateBrowser(browserName) {  
  return `Your browser is ${browserName}, and offers up many pieces of information to websites to read about you.`;
}

export function translateOs(osName) {
  return `Your operating system is ${osName} and is the system your device runs on. It gives very telling information to websites, such as the fonts you install.`;
}

export function translateScreenResolution(resolution) {
  return `Your screen resolution is ${resolution}. Websites can measure this size through your browser window without any permission from you.`;
}

export function translateFonts(fontCount) {
  return `Your device has ${fontCount} identifiable fonts installed. Websites can test what fonts you are using by comparing them with their own font and measuring the pixel differences. No permission needed from you.`;
}

export function translateWebGl(rendererString) {
  return `Your graphics hardware, such as your device's chip, can be seen by websites. This is retrieved from a tool that uses your device's hardware to render images online. Websites can also see this with no permission from you.`;
}
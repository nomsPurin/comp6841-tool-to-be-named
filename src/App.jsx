import "./App.css";
import { useState, useEffect } from "react";
import { detectBrowser } from "./lib/metrics/browser"
import { detectPlatform } from "./lib/metrics/platform"
import { detectScreenResolution } from "./lib/metrics/screenResolution"
import { detectFonts } from "./lib/metrics/fonts"

function App() {
  const [browser, setBrowser] = useState(null);
  const [platform, setPlatform] = useState(null);
  const [screenResolution, setScreenResolution] = useState(null);
  const [fonts, setFonts] = useState(null);

  useEffect(() => {
    const userAgent = detectBrowser();
    setBrowser(userAgent);
    const platformResult = detectPlatform();
    setPlatform(platformResult);
    const screenResolutionResult = detectScreenResolution();
    setScreenResolution(screenResolutionResult);
    const fontsResult = detectFonts();
    setFonts(fontsResult);
  }, []);

  return (
    <div>
      <h1>PlainSite</h1>
      {browser && (
        <div>
          <h2>{browser.label}</h2>
          <p>{browser.value}</p>
        </div>
      )}
      {platform && (
        <div>
          <h2>{platform.label}</h2>
          <p>{platform.value}</p>
        </div>
      )}
      {screenResolution && (
        <div>
          <h2>{screenResolution.label}</h2>
          <p>{screenResolution.value}</p>
        </div>
      )}
      {fonts && (
        <div>
          <h2>{fonts.label}</h2>
          <p>{fonts.value}</p>
        </div>
      )}
    </div>
  );
};

export default App;
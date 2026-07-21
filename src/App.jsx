import "./App.css";
import { useState, useEffect } from "react";
import { detectBrowser } from "./lib/metrics/browser"
import { detectPlatform } from "./lib/metrics/platform"
import { detectScreenResolution } from "./lib/metrics/screenResolution"
import { detectFonts } from "./lib/metrics/fonts"
import { detectCanvas } from "./lib/metrics/canvas"
import { calculateDetectability } from "./lib/scoring";
import { translateBrowser, translateOs, translateScreenResolution, translateFonts, translateWebGl } from "./lib/translation";
import { Link } from "react-router-dom";

function App() {
  const [browser, setBrowser] = useState(null);
  const [platform, setPlatform] = useState(null);
  const [screenResolution, setScreenResolution] = useState(null);
  const [fonts, setFonts] = useState(null);
  const [webGl, setWebGl] = useState(null);
  const [score, setScore] = useState(null)

  useEffect(() => {
    const userAgent = detectBrowser();
    setBrowser(userAgent);

    const platformResult = detectPlatform();
    setPlatform(platformResult);

    const screenResolutionResult = detectScreenResolution();
    setScreenResolution(screenResolutionResult);

    const fontsResult = detectFonts();
    setFonts(fontsResult);

    const canvas = detectCanvas();
    setWebGl(canvas);

    const scoreResult = calculateDetectability({
      browser: userAgent,
      platform: platformResult,
      screenResolution: screenResolutionResult,
      fonts: fontsResult,
      webGl: canvas,
    });
    setScore(scoreResult);
  }, []);

  return (
    <div>
      <h1>PlainSite</h1>
      <p className="tagline">Checking if you're hiding in plain sight... or not.</p>
      {score && (
        <div className="score-card">
          <h2>Your Detectability</h2>
          <div className="score-stamp">{score.detectabilityPercentage.toFixed(1)}%</div>
          <p>You are approximately this identifiable compared to other internet users.</p>
          <p>
            Based on your browser setup, you are 1 in approximately{" "}
            {score.anonymitySetSize.toLocaleString()} people worldwide.
          </p>
          <p>{score.totalBits} bits of identifying information</p>

          <h3>Breakdown by Metric</h3>
          <ul>
            <li>Browser ({score.metricBreakdown.browser.name}): {score.metricBreakdown.browser.bits} bits</li>
            <li>Platform/OS ({score.metricBreakdown.platform.name}): {score.metricBreakdown.platform.bits} bits</li>
            <li>Screen Resolution: {score.metricBreakdown.screenResolution.bits} bits</li>
            <li>Fonts: {score.metricBreakdown.fonts.bits} bits</li>
            <li>WebGL: {score.metricBreakdown.webGl.bits} bits</li>
          </ul>
        </div>
      )}
      <Link to="/mitigations">See how to reduce your detectability</Link>

      {browser && score && (
        <div>
          <h2>{browser.label}</h2>
          <p>{browser.value}</p>
          <p><em>{translateBrowser(score.metricBreakdown.browser.name)}</em></p>
        </div>
      )}

      {platform && score && (
        <div>
          <h2>{platform.label}</h2>
          <p>{platform.value}</p>
          <p><em>{translateOs(score.metricBreakdown.platform.name)}</em></p>
        </div>
      )}

      {screenResolution && score && (
        <div>
          <h2>{screenResolution.label}</h2>
          <p>{screenResolution.value}</p>
          <p><em>{translateScreenResolution(screenResolution.value)}</em></p>
        </div>
      )}

      {fonts && score && (
        <div>
          <h2>{fonts.label}</h2>
          <p>{fonts.value}</p>
          <p><em>{translateFonts(fonts.value.split(", ").length)}</em></p>
        </div>
      )}

      {webGl && score && (
        <div>
          <h2>{webGl.label}</h2>
          <p>{webGl.value}</p>
          <p><em>{translateWebGl(webGl.value, score.metricBreakdown.webGl.bits)}</em></p>
        </div>
      )}
    </div>
  );
}

export default App;
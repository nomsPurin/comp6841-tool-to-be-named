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
import {mitigateBrowser, mitigatePlatform, mitigateScreenResolution, mitigateFonts, mitigateWebGl } from "./lib/mitigations";

// meow meow vercel leave me alone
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
          <div className="score-stamp">{score.relativeRarity}x</div>
          <p>
            You are approximately {score.relativeRarity} times more identifiable than someone
            with a typical setup (common browser, common operating system, common screen
            resolution, and common fonts).
          </p>
          <p>
            Based on your browser setup, you are 1 in approximately{" "}
            {score.anonymitySetSize.toLocaleString()} people worldwide.
          </p>
          <p>In total, you have {score.totalBits} bits of identifying information.</p>

          <div className="breakdown">
          <h3>Breakdown by Metric</h3>
          <ul>
            <li>
              <span>Browser ({score.metricBreakdown.browser.name})</span>
              <span>{score.metricBreakdown.browser.bits} bits</span>
            </li>
            <li>
              <span>Platform/OS ({score.metricBreakdown.platform.name})</span>
              <span>{score.metricBreakdown.platform.bits} bits</span>
            </li>
            <li>
              <span>Screen Resolution</span>
              <span>{score.metricBreakdown.screenResolution.bits} bits</span>
            </li>
            <li>
              <span>Fonts</span>
              <span>{score.metricBreakdown.fonts.bits} bits</span>
            </li>
            <li>
              <span>WebGL/Canvas</span>
              <span>{score.metricBreakdown.webGl.bits} bits</span>
            </li>
          </ul>
        </div>
        </div>
      )}
      <Link to="/mitigations" className="nav-link">
        See how to reduce your detectability
      </Link>

      {browser && score && (
        <div className="metric-card">
          <h2>{browser.label}</h2>
          <p className="bits-value">{browser.value}</p>
          <em>
            {translateBrowser(
              score.metricBreakdown.browser.name,
              score.metricBreakdown.browser.bits
            )}
          <br></br>
          <br></br>
          </em>
          <div className="mitigation">
            <strong>What you can do<br></br></strong>
            {mitigateBrowser()}
          </div>
      </div>
    )}

    {platform && score && (
      <div className="metric-card">
        <h2>{platform.label}</h2>
        <p className="bits-value">{platform.value}</p>
        <em>
          {translateOs(
            score.metricBreakdown.platform.name,
            score.metricBreakdown.platform.bits
          )}
        <br></br>
        <br></br>
        </em>
        <div className="mitigation">
          <strong>What you can do<br></br></strong>
          {mitigatePlatform()}
        </div>
      </div>
    )}

    {screenResolution && score && (
      <div className="metric-card">
        <h2>{screenResolution.label}</h2>
        <p className="bits-value">{screenResolution.value}</p>
        <em>
          {translateScreenResolution(
            screenResolution.value,
            score.metricBreakdown.screenResolution.bits
          )}
        </em>
        <br></br>
        <br></br>
        <div className="mitigation">
          <strong>What you can do<br></br></strong>
          {mitigateScreenResolution()}
        </div>
      </div>
    )}

    {fonts && score && (
      <div className="metric-card">
        <h2>{fonts.label}</h2>
        <p className="bits-value">{fonts.value}</p>
        <em>
          {translateFonts(
            fonts.value.split(", ").length,
            score.metricBreakdown.fonts.bits
          )}
        </em>
        <br></br>
        <br></br>
        <div className="mitigation">
          <strong>What you can do<br></br></strong>
          {mitigateFonts()}
        </div>
      </div>
    )}

    {webGl && score && (
      <div className="metric-card">
        <h2>{webGl.label}</h2>
        <p className="bits-value">{webGl.value}</p>
        <em>
          {translateWebGl(
            webGl.value,
            score.metricBreakdown.webGl.bits
          )}
        </em>
        <br></br>
        <br></br>
        <div className="mitigation">
          <strong>What you can do<br></br></strong>
          {mitigateWebGl()}
        </div>
      </div>
    )}
    </div>
  );
}

export default App;
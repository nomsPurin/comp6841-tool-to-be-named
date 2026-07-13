import "./App.css";
import { useState, useEffect } from "react";
import { detectBrowser } from "./lib/metrics/browser"
import { detectPlatform } from "./lib/metrics/platform"

function App() {
  const [browser, setBrowser] = useState(null)
  const [platform, setPlatform] = useState(null)

  useEffect(() => {
    const userAgent = detectBrowser();
    setBrowser(userAgent)
    const platform = detectPlatform();
    detectPlatform(platform)
  })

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
    </div>
  );
}

export default App;
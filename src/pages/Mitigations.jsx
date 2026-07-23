import { mitigateGeneral, mitigateBrowser, mitigatePlatform, mitigateScreenResolution, mitigateFonts, mitigateWebGl } from "../lib/mitigations";
import { Link } from "react-router-dom";

function Mitigations() {
  const general = mitigateGeneral();

  return (
    <div>
      <Link to="/" className="nav-link back-link">Back to your results</Link>
      <h1>How to Reduce Your Detectability</h1>

      <div className="metric-card">
        <h2>Overall Advice</h2>
        <p>{general.intro}</p>
        <ul>
          {general.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="metric-card">
        <h2>Browser</h2>
        <p>{mitigateBrowser()}</p>
      </div>

      <div className="metric-card">
        <h2>Operating System</h2>
        <p>{mitigatePlatform()}</p>
      </div>

      <div className="metric-card">
        <h2>Screen Resolution</h2>
        <p>{mitigateScreenResolution()}</p>
      </div>

      <div className="metric-card">
        <h2>Fonts</h2>
        <p>{mitigateFonts()}</p>
      </div>

      <div className="metric-card">
        <h2>WebGL/Canvas (Hardware)</h2>
        <p>{mitigateWebGl()}</p>
      </div>
    </div>
  );
}

export default Mitigations;
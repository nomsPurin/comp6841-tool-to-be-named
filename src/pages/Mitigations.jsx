import { mitigateGeneral, mitigateBrowser, mitigatePlatform, mitigateScreenResolution, mitigateFonts, mitigateWebGl } from "../lib/mitigations";
import { Link } from "react-router-dom";

function Mitigations() {
  return (
    <div>
      <Link to="/">← Back to your results</Link>
      <h1>How to Reduce Your Detectability</h1>

      <h2>Overall Advice</h2>
      <p>{mitigateGeneral().intro}</p>
      <ul>
      {mitigateGeneral().tips.map((tip, index) => (
          <li key={index}>{tip}</li>
      ))}
      </ul>

      <h2>Browser</h2>
      <p>{mitigateBrowser()}</p>

      <h2>Operating System</h2>
      <p>{mitigatePlatform()}</p>

      <h2>Screen Resolution</h2>
      <p>{mitigateScreenResolution()}</p>

      <h2>Fonts</h2>
      <p>{mitigateFonts()}</p>

      <h2>WebGL/Canvas (Hardware)</h2>
      <p>{mitigateWebGl()}</p>
    </div>
  );
}

export default Mitigations;
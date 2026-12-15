import { useEffect } from "react";
import markup from "./landing/markup.html?raw";
import { initLanding } from "./landing/landing.js";

// Landingul e păstrat ca HTML + CSS + JS, exact ca în macheta aprobată.
// Textele se schimbă în src/landing/markup.html, stilul în landing.css,
// comportamentul în landing.js.
export default function App() {
  useEffect(() => {
    initLanding();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}

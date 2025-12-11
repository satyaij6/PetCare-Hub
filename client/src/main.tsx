import { createRoot } from "react-dom/client";
import { injectSpeedInsights } from "@vercel/speed-insights";
import App from "./App";
import "./index.css";

// Inject Vercel Speed Insights (runs on client side only)
injectSpeedInsights();

createRoot(document.getElementById("root")!).render(<App />);

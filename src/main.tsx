import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Mount to #calorie-calculator-root (WordPress) or #root (standalone)
const rootEl = document.getElementById("calorie-calculator-root") ?? document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

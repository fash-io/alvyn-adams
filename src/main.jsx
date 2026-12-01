import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Portfolio from "./App.jsx";
import { MobileProvider } from "./components/MobileContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MobileProvider>
      <Portfolio />
    </MobileProvider>
  </StrictMode>,
);

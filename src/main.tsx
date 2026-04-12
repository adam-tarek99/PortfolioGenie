import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";

//STYLE
import "bootstrap/dist/css/bootstrap.min.css";
import "./style/variables.css";
import "./style/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

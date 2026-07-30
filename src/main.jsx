import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/globals.css";

import { BundleProvider } from "./context/BundleContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BundleProvider>
      <App />
    </BundleProvider>
  </React.StrictMode>
);

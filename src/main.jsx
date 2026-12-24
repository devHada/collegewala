import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./admin/collegeStore.js";
import "./admin/publishUniversities.js";
import App from "./App.jsx";
import { StoreProvider } from "./store.jsx";
import "./styles.css";
import "./tw.css";
import "./panels.css";
import "./polish.css";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StoreProvider>
      <App />
    </StoreProvider>
  </BrowserRouter>,
);

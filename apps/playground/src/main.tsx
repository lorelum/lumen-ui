import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app";
import "@fontsource-variable/inter/wght.css";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("缺少页面挂载容器");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

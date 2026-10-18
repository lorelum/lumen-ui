import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import "@fontsource-variable/inter/wght.css";
import { router } from "./app/router";
import "./styles.css";
const root = document.getElementById("root");
if (!root) throw new Error("缺少文档站挂载容器");
createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

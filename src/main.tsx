import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("作品集页面缺少根节点");
createRoot(rootElement).render(<React.StrictMode><App page={rootElement.dataset.page ?? "home"}/></React.StrictMode>);
import React from "react";
import ReactDOM from "react-dom/client";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import "./index.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <App />
      </LazyMotion>
    </MotionConfig>
  </React.StrictMode>
);

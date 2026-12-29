import React from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./site-header.jsx";

createRoot(document.getElementById("site-header")).render(<Header currentPage="/tfm-studio" />);

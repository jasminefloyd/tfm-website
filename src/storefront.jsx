import React from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./site-header.jsx";

createRoot(document.getElementById("storefront-header")).render(
  <Header currentPage="/digital-factory/" />,
);

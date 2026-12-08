import React from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./site-header.jsx";

const mount = document.getElementById("factory-header");
const factoryPath = "/digital-factory/";
const isStorefront = mount.hasAttribute("data-storefront");

createRoot(mount).render(
  <Header
    currentPage={isStorefront ? factoryPath : undefined}
    currentSection={isStorefront ? undefined : factoryPath}
  />,
);

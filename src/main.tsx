import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// import ProductList from "./components/dummy.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {/* <ProductList /> */}
  </StrictMode>
);

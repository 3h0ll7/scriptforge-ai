import { createRoot } from "react-dom/client";
import "@fontsource-variable/readex-pro/full.css";
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

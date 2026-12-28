import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/alexandria";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import "./styles/site.css";
import { LanguageProvider } from "./context/LanguageContext";
import { ModeProvider } from "./context/ModeContext";

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    <ModeProvider>
      <App />
    </ModeProvider>
  </LanguageProvider>
);

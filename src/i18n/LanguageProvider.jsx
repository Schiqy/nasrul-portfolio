import { useEffect, useState } from "react";

import { LanguageContext } from "./LanguageContext";

function getInitialLanguage() {
  const fromPage = document.documentElement.lang;
  if (fromPage === "ms" || fromPage === "en") return fromPage;

  return navigator.language?.toLowerCase().startsWith("ms")
    ? "ms"
    : "en";
}

function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Storage can be unavailable (private mode); ignore.
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export default LanguageProvider;

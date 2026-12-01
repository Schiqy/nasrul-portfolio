import { createContext, useContext } from "react";

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "ms", label: "BM", name: "Bahasa Melayu" },
];

export const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
});

// Returns the current language plus `t`, which picks the right
// version of a bilingual value: t({ en: "Hello", ms: "Helo" }).
// Plain strings are returned unchanged.
export function useLang() {
  const { lang, setLang } = useContext(LanguageContext);

  const t = (value) => {
    if (value && typeof value === "object" && "en" in value) {
      return value[lang] ?? value.en;
    }
    return value;
  };

  return { lang, setLang, t };
}

import { translations, type TranslationsKeys } from "@/lib/consts";
import { useEffect, useMemo, useState } from "react";

export function useAppContextValues() {
  const [theme, setTheme] = useState(
    (localStorage.getItem("theme") as "light" | "dark") || "light",
  );
  const [lang, setLang] = useState(
    (localStorage.getItem("lang") as "ar" | "en") || "ar",
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem("theme", theme);
      document
        .getElementById("shell")
        ?.classList.toggle("dark", theme === "dark");
    }, 300);
    return () => clearTimeout(timeout);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    const timeout = setTimeout(() => {
      localStorage.setItem("lang", lang);
    }, 300);
    return () => clearTimeout(timeout);
  }, [lang]);

  const T = (key: TranslationsKeys) => translations[key][lang === "en" ? 0 : 1];

  const memoValues = useMemo(
    () => ({
      theme,
      setTheme,
      lang,
      setLang,
      T,
    }),
    [theme, lang],
  );
  return memoValues;
}

export type AppContextType = ReturnType<typeof useAppContextValues>;

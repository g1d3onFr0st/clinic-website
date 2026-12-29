import { translations, type TranslationsKeys } from "@/lib/consts";
import type { Theme, Lang } from "@/lib/types";
import { z } from "zod";
import { combine } from "zustand/middleware";
import { create } from "zustand/react";

export function getHydrationValue<T>({
  name,
  defaultValue,
  zodSchema,
}: {
  name: string;
  zodSchema: z.ZodType<T>;
  defaultValue: T;
}): T {
  const value = localStorage.getItem(name);
  const { success } = zodSchema.safeParse(value);
  if (!success) {
    localStorage.setItem(
      name,
      defaultValue !== null && typeof defaultValue === "object"
        ? JSON.stringify(defaultValue)
        : String(defaultValue),
    );
    return defaultValue;
  }
  return value as T;
}

export const useAppStore = create(
  combine(
    {
      theme: "light",
      lang: "ar",
      isHydrated: false,
    },
    (setter) => ({
      setTheme: (theme: Theme) => {
        localStorage.setItem("theme", theme);
        setter({ theme });
      },
      setLang: (lang: Lang) => {
        localStorage.setItem("lang", lang);
        setter({ lang });
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;
      },
      hydrate: () => {
        if (typeof window === "undefined") return;
        setter({
          isHydrated: true,
          theme: getHydrationValue({
            name: "theme",
            zodSchema: z.enum(["light", "dark"]),
            defaultValue: "light",
          }),
          lang: getHydrationValue({
            name: "lang",
            zodSchema: z.enum(["ar", "en"]),
            defaultValue: "ar",
          }),
        });
      },
    }),
  ),
);

export const useT = () => {
  const lang = useAppStore((state) => state.lang);

  return (key: TranslationsKeys) => translations[key][lang === "en" ? 0 : 1];
};

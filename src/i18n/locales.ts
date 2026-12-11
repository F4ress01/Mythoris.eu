export const LOCALES = [
  { code: "pl", label: "PL", name: "Polski" },
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "cs", label: "CS", name: "Čeština" },
  { code: "uk", label: "UK", name: "Українська" },
  { code: "it", label: "IT", name: "Italiano" },
  { code: "es", label: "ES", name: "Español" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "pt", label: "PT", name: "Português" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "lt", label: "LT", name: "Lietuvių" },
  { code: "be", label: "BE", name: "Беларуская" },
  { code: "zh", label: "ZH", name: "简体中文" },
  { code: "hi", label: "HI", name: "हिन्दी" },
  { code: "ar", label: "AR", name: "العربية" },
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
  { code: "bn", label: "BN", name: "বাংলা" },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];
export const LOCALE_CODES: LocaleCode[] = LOCALES.map((l) => l.code);

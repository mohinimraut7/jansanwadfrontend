import { useLang } from "../i18n/LanguageToggle";
import corporatorText from "../i18n/corporatorText";

// सध्याच्या भाषेतील text: const { t, lang } = useText();  t("dashboard")
export function useText() {
  const lang = useLang();
  const t = (key) => corporatorText[key]?.[lang === "mr" ? 1 : 0] ?? key;
  return { t, lang };
}

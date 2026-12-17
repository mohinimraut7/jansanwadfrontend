import { useLang } from "../i18n/LanguageToggle";
import { translateText } from "../i18n/domTranslator";
import subjectLogText from "../i18n/subjectLogText";

// t: page चे labels, tv: database मधील value (Approved, विभाग नाव इ.) सध्याच्या भाषेत
export function useSubjectLogText() {
  const lang = useLang();
  const t = (key) => subjectLogText[key]?.[lang === "mr" ? 1 : 0] ?? key;
  const tv = (value) => translateText(value, lang);
  return { t, tv, lang };
}

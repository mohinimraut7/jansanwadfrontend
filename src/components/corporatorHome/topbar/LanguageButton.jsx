import { setLang } from "../../../i18n/domTranslator";
import { useText } from "../../../hooks/useText";

// संपूर्ण app चीच भाषा बदलते (localStorage मध्ये save होते)
export default function LanguageButton() {
  const { lang } = useText();
  const toMarathi = lang !== "mr";
  return (
    <button type="button" onClick={() => setLang(toMarathi ? "mr" : "en")}
      aria-label={toMarathi ? "मराठीत पहा" : "View in English"}
      className="min-h-[max(2.75rem,42px)] whitespace-nowrap rounded-full bg-civic-bright px-5 font-semibold text-white shadow-civic transition hover:bg-civic-teal lg:text-lg">
      {toMarathi ? "मराठी" : "English"}
    </button>
  );
}

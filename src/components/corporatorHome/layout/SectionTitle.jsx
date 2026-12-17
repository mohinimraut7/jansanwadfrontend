import { useText } from "../../../hooks/useText";

export default function SectionTitle() {
  const { t } = useText();
  return (
    <h1 className="mb-5 flex items-center gap-3 text-base font-medium uppercase text-civic-gold md:text-lg">
      <span className="h-[2px] w-5 bg-civic-sun" />
      {t("overview")}
      <span className="h-[2px] flex-1 bg-civic-sun" />
    </h1>
  );
}

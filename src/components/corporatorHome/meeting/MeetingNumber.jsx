import { useText } from "../../../hooks/useText";

// DB मधील लांब क्रमांक (MTG-2026-12-16-0024) लहान अक्षरात, दोन ओळीत मावतो
export default function MeetingNumber({ value }) {
  const { t } = useText();
  const size = value.length > 8 ? "text-base md:text-lg" : "text-2xl md:text-3xl";
  return (
    <div className="w-32 rounded-xl bg-slate-100 px-2 py-3 text-center md:row-span-2 md:w-36 md:py-4">
      <p className="font-semibold md:text-lg">{t("meetingNo")}</p>
      <p className={`mt-1 break-words font-bold leading-tight text-civic-teal ${size}`}>{value}</p>
      <span className="mx-auto mt-2 block h-1 w-16 rounded bg-civic-gold" />
    </div>
  );
}

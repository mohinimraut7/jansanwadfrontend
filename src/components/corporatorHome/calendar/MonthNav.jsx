import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatMonth } from "../../../utils/meetingFormat";
import { useText } from "../../../hooks/useText";

function ArrowButton({ label, onClick, children }) {
  return (
    <button type="button" onClick={onClick} aria-label={label}
      className="grid h-[max(2.75rem,42px)] w-[max(2.75rem,42px)] place-items-center rounded-full bg-white shadow-civic hover:bg-civic-mist">
      {children}
    </button>
  );
}

export default function MonthNav({ month, onMove }) {
  const { t, lang } = useText();
  return (
    <div className="mx-auto flex max-w-[27rem] items-center justify-between rounded-full bg-civic-mist">
      <ArrowButton label={t("prevMonth")} onClick={() => onMove(-1)}><ChevronLeft className="h-6 w-6" /></ArrowButton>
      <p aria-live="polite" className="whitespace-nowrap text-lg font-semibold">{formatMonth(month, lang)}</p>
      <ArrowButton label={t("nextMonth")} onClick={() => onMove(1)}><ChevronRight className="h-6 w-6" /></ArrowButton>
    </div>
  );
}

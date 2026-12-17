import { useSelector } from "react-redux";
import { CalendarDays } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { selectLatest } from "../../../redux/selectors/corporatorHomeSelectors";
import { useText } from "../../../hooks/useText";

const TAB = "M0 78V20Q0 0 20 0H86Q110 0 112 26V46Q114 78 145 78Z";

export default function CardHeader({ meeting }) {
  const { t } = useText();
  const latest = useSelector(selectLatest);
  const isLatest = !meeting || meeting._id === latest?._id;

  return (
    <header className="flex h-14 items-center gap-2 rounded-r-xl bg-civic-mist pr-3 md:h-[4.75rem] md:pr-5">
      <div className="relative h-full shrink-0">
        <svg viewBox="0 0 145 78" className="h-full text-civic-teal" aria-hidden="true"><path d={TAB} fill="currentColor" /></svg>
        <CalendarDays className="absolute left-[38%] top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-white md:h-9 md:w-9" aria-hidden="true" />
      </div>
      <h2 className="-ml-6 min-w-0 flex-1 text-[1.15rem] font-semibold leading-tight md:text-[1.85rem]">
        {t(isLatest ? "latestMeeting" : "selectedMeeting")}
      </h2>
      {meeting && <StatusBadge meeting={meeting} />}
    </header>
  );
}

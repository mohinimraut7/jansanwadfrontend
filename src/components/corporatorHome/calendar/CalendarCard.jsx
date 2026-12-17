import { useSelector } from "react-redux";
import { CalendarDays } from "lucide-react";
import MonthNav from "./MonthNav";
import MonthGrid from "./MonthGrid";
import MeetingLegend from "./MeetingLegend";
import { selectShown } from "../../../redux/selectors/corporatorHomeSelectors";
import { useCalendar } from "../../../hooks/useCalendar";
import { useText } from "../../../hooks/useText";

export default function CalendarCard() {
  const { t } = useText();
  const { month, days, move } = useCalendar(useSelector(selectShown)?.meetingDate);
  return (
    <section className="ch-card min-w-0 p-3 md:p-5">
      <h2 className="flex items-center gap-3 text-xl font-semibold md:text-[1.6rem]">
        <CalendarDays className="h-8 w-8 text-civic-bright md:h-9 md:w-9" aria-hidden="true" /> {t("calendarView")}
      </h2>
      <div className="mt-3 md:flex">
        <div className="min-w-0 flex-1 md:pr-4">
          <MonthNav month={month} onMove={move} />
          <MonthGrid days={days} />
        </div>
        <MeetingLegend />
      </div>
    </section>
  );
}

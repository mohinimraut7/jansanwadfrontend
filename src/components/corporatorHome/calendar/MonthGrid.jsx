import { useSelector } from "react-redux";
import DayCell from "./DayCell";
import { selectByDate, selectShown } from "../../../redux/selectors/corporatorHomeSelectors";
import { weekDays } from "../../../utils/meetingFormat";
import { useText } from "../../../hooks/useText";

export default function MonthGrid({ days }) {
  const { lang } = useText();
  const byDate = useSelector(selectByDate);
  const shown = useSelector(selectShown);

  return (
    <div className="mt-2 grid grid-cols-7 justify-items-center gap-y-1">
      {weekDays(lang).map((name) => (
        <span key={name} className="py-1.5 text-sm font-medium md:text-base">{name}</span>
      ))}
      {days.map((day) => (
        <DayCell key={day.date} {...day} meetings={byDate[day.date]} shown={shown} />
      ))}
    </div>
  );
}

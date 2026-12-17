import { useDispatch } from "react-redux";
import { selectMeeting } from "../../../redux/slices/corporatorHomeSlice";
import { dateKey, formatDate } from "../../../utils/meetingFormat";
import { markerStyle, typeOf } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

const BASE = "grid h-[max(2.5rem,38px)] w-[max(2.75rem,40px)] place-items-center text-base font-semibold md:text-lg";
const ACTIVE = "rounded-lg border-[3px] border-civic-sun bg-gradient-to-br from-[#0F8080] to-civic-deep text-white shadow-lg";

// Meeting असलेली तारीख दाबली की ती meeting card मध्ये दिसते (एकाच दिवशी अनेक असतील तर पुढची)
export default function DayCell({ day, date, muted, meetings = [], shown }) {
  const { t, lang } = useText();
  const dispatch = useDispatch();
  if (muted) return <span className={`${BASE} !font-normal text-slate-400`}>{day}</span>;
  if (!meetings.length) return <span className={BASE}>{day}</span>;

  const active = dateKey(shown?.meetingDate) === date;
  const next = meetings[(meetings.findIndex((m) => m._id === shown?._id) + 1) % meetings.length];
  const label = `${formatDate(date, lang)}: ${meetings.map((m) => t(typeOf(m).label)).join(", ")}`;
  return (
    <button type="button" title={label} aria-label={label} aria-pressed={active}
      onClick={() => dispatch(selectMeeting(next._id))}
      className={`${BASE} ${active ? ACTIVE : "rounded-full shadow-md hover:ring-2 hover:ring-civic-teal"}`}
      style={active ? undefined : markerStyle(meetings)}>{day}</button>
  );
}

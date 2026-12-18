import { useDispatch } from "react-redux";
import { selectMeeting } from "../../../redux/slices/corporatorHomeSlice";
import { dateKey, formatDate } from "../../../utils/meetingFormat";
import { markerStyle, typeOf } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

const BASE = "grid h-[max(2.5rem,38px)] w-[max(2.75rem,40px)] place-items-center text-base font-semibold md:text-lg";
// Selected date — light pastel orange gradient + glossy effect (वरचा पांढरा shine)
const ACTIVE = "rounded-lg border-2 border-[#F7B977] text-[#7A3B00]";
const ACTIVE_STYLE = {
  background:
    "linear-gradient(180deg,rgba(255,255,255,.85) 0%,rgba(255,255,255,.25) 48%,rgba(255,255,255,0) 52%)," +
    "linear-gradient(135deg,#FFEBD3 0%,#FFD3A3 50%,#FFBC7D 100%)",
  boxShadow: "0 6px 14px rgba(246,160,33,.30), inset 0 1px 0 rgba(255,255,255,.95), inset 0 -2px 4px rgba(232,137,12,.18)",
};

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
      style={active ? ACTIVE_STYLE : markerStyle(meetings)}>{day}</button>
  );
}

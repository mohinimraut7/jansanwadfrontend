import { useDispatch } from "react-redux";
import { selectMeeting } from "../../../redux/slices/corporatorHomeSlice";
import { formatDate } from "../../../utils/meetingFormat";
import { typeOf } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

// Meeting निवडली की ती card आणि calendar मध्ये दिसते
export default function MeetingPicker({ meetings, onDone }) {
  const { t, lang } = useText();
  const dispatch = useDispatch();
  const choose = (id) => {
    dispatch(selectMeeting(id));
    onDone();
  };
  if (!meetings.length) return <p className="p-3 text-slate-600">{t("noResults")}</p>;

  return meetings.map((m) => (
    <button key={m._id} type="button" onClick={() => choose(m._id)} className="ch-pop-item py-2">
      <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: typeOf(m).color }} />
      <span className="min-w-0">
        <b className="block break-words font-semibold">{m.meetingNumber}</b>
        <span className="text-sm">{t(typeOf(m).label)} · {formatDate(m.meetingDate, lang)}</span>
      </span>
    </button>
  ));
}

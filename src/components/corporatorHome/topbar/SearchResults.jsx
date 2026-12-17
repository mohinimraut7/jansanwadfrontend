import { useSelector } from "react-redux";
import MeetingPicker from "./MeetingPicker";
import { selectVisible } from "../../../redux/selectors/corporatorHomeSelectors";
import { formatDate } from "../../../utils/meetingFormat";
import { typeOf } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

// सभा क्रमांक, प्रकार किंवा तारीख यावर शोध (दोन्ही भाषांत)
export default function SearchResults({ query, onDone }) {
  const { t, lang } = useText();
  const meetings = useSelector(selectVisible);
  const needle = query.trim().toLowerCase();
  const found = meetings.filter((m) =>
    [m.meetingNumber, m.meetingType, t(typeOf(m).label), formatDate(m.meetingDate, lang)]
      .join(" ").toLowerCase().includes(needle));

  return (
    <div className="ch-pop inset-x-0 top-full mt-1">
      <MeetingPicker meetings={found.slice(-20).reverse()} onDone={onDone} />
    </div>
  );
}

import { useSelector } from "react-redux";
import LatestMeetingCard from "./LatestMeetingCard";
import {
  selectLatestByType,
  selectShownByType,
  selectShowsTwoCards,
} from "../../../redux/selectors/corporatorHomeSelectors";

// General Body + Standing Committee सदस्य: एकाच ओळीत दोन अर्ध्या cards (लहान screen वर एकाखाली एक)
// फक्त General Body सदस्य: पूर्वीसारखे एकच पूर्ण रुंदीचे card
export default function LatestMeetingCards({ status, onRetry }) {
  const twoCards = useSelector(selectShowsTwoCards);
  const shown = useSelector(selectShownByType);
  const latest = useSelector(selectLatestByType);

  if (!twoCards) return <LatestMeetingCard status={status} onRetry={onRetry} />;

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <LatestMeetingCard status={status} onRetry={onRetry} meeting={shown.general} latest={latest.general} />
      <LatestMeetingCard status={status} onRetry={onRetry} meeting={shown.standing} latest={latest.standing} />
    </div>
  );
}

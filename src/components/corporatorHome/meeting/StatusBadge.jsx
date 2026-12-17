import { isUpcoming } from "../../../redux/selectors/corporatorHomeSelectors";
import { useText } from "../../../hooks/useText";

export default function StatusBadge({ meeting }) {
  const { t } = useText();
  const upcoming = isUpcoming(meeting);
  return (
    <span className={`flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-sm font-semibold shadow-civic md:px-4 md:text-lg ${
      upcoming ? "text-green-700" : "text-slate-600"}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${upcoming ? "bg-green-600" : "bg-slate-400"}`} />
      {t(upcoming ? "scheduled" : "completed")}
    </span>
  );
}

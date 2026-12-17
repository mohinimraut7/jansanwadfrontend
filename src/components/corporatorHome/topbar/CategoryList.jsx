import { useDispatch } from "react-redux";
import { setCategory } from "../../../redux/slices/corporatorHomeSlice";
import { MEETING_TYPES } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

const OPTIONS = [{ id: "all", label: "allCategory", color: "#FFFFFF" }, ...MEETING_TYPES];

export default function CategoryList({ active, onDone }) {
  const { t } = useText();
  const dispatch = useDispatch();
  const choose = (id) => {
    dispatch(setCategory(id));
    onDone();
  };

  return (
    <div className="ch-pop left-0 top-full w-60">
      {OPTIONS.map(({ id, label, color }) => (
        <button key={id} type="button" onClick={() => choose(id)} aria-pressed={id === active}
          className={`ch-pop-item ${id === active ? "bg-civic-mist font-semibold" : ""}`}>
          <span className="h-3 w-3 rounded-full border border-civic-teal/30" style={{ background: color }} />
          {t(label)}
        </button>
      ))}
    </div>
  );
}

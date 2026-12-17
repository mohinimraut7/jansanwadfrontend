import { toneOf } from "../../utils/logFormat";
import { useSubjectLogText } from "../../hooks/useSubjectLogText";

export default function StatusList({ values = [] }) {
  const { tv } = useSubjectLogText();
  const list = values.filter(Boolean);
  if (!list.length) return <span className="text-[#5f7f86]">—</span>;
  return (
    <span className="sl-values flex flex-wrap gap-1.5">
      {list.map((value) => (
        <span key={value} className={`sl-chip sl-${toneOf(value)}`}>{tv(value)}</span>
      ))}
    </span>
  );
}

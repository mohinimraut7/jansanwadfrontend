import { MEETING_TYPES, legendStyle } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

// Meeting Indicator मध्ये फक्त हे दोन प्रकार दिसतात
const SHOWN = MEETING_TYPES.filter(({ id }) => ["general", "standing"].includes(id));

export default function LegendList() {
  const { t } = useText();
  return (
    <ul className="space-y-1.5 pb-1 md:space-y-3">
      {SHOWN.map((type) => (
        <li key={type.id} className="flex items-center gap-3 text-sm md:text-base">
          <span className="h-5 w-5 shrink-0 rounded-full" style={legendStyle(type)} />
          {t(type.label)}
        </li>
      ))}
    </ul>
  );
}

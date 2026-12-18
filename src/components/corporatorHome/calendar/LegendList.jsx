import { MEETING_TYPES, legendStyle } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";
import { useSelector } from "react-redux";
import { visibleMeetingTypes } from "../../../utils/corporatorRole";

// Meeting Indicator मध्ये फक्त हे दोन प्रकार दिसतात
const BOTH = MEETING_TYPES.filter(({ id }) => ["general", "standing"].includes(id));

export default function LegendList() {
  const { t } = useText();
  // General Body only नगरसेवक → फक्त General Body; Standing Committee right असेल तर दोन्ही
  const allowed = visibleMeetingTypes(useSelector((s) => s.auth.user));
  const SHOWN = BOTH.filter(({ id }) => allowed.includes(id));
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

import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { ChevronDown, CircleCheck } from "lucide-react";
import CategoryList from "./CategoryList";
import { MEETING_TYPES } from "../../../utils/meetingTypes";
import { useDismiss } from "../../../hooks/useDismiss";
import { useText } from "../../../hooks/useText";

export default function CategoryMenu() {
  const { t } = useText();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const category = useSelector((s) => s.corporatorHome.category);
  const label = MEETING_TYPES.find((type) => type.id === category)?.label || "allCategory";

  return (
    <div ref={ref} className="relative shrink-0">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className="flex min-h-[max(2.75rem,42px)] items-center gap-2 whitespace-nowrap font-medium lg:text-lg">
        <CircleCheck className="h-5 w-5 text-civic-teal" aria-hidden="true" />
        {t(label)}
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </button>
      {open && <CategoryList active={category} onDone={close} />}
    </div>
  );
}

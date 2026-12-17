import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { Bell } from "lucide-react";
import MeetingPicker from "./MeetingPicker";
import { selectUpcoming } from "../../../redux/selectors/corporatorHomeSelectors";
import { useDismiss } from "../../../hooks/useDismiss";
import { useText } from "../../../hooks/useText";

export default function NotificationBell() {
  const { t } = useText();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  const upcoming = useSelector(selectUpcoming);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        aria-label={`${t("notifications")}: ${upcoming.length}`} className="relative grid h-[max(2.75rem,42px)] w-[max(2.75rem,42px)] place-items-center">
        <Bell className="h-7 w-7 text-civic-teal" />
        {upcoming.length > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">{upcoming.length}</span>}
      </button>
      {open && <div className="ch-pop right-0 top-full w-72"><MeetingPicker meetings={upcoming} onDone={close} /></div>}
    </div>
  );
}

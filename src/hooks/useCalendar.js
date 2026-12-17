import { useState } from "react";
import { dateKey } from "../utils/meetingFormat";
import { buildMonth, shiftMonth } from "../utils/calendar";

// shownDate बदलली की त्या महिन्यावर जा; बाण दाबले की महिना बदलतो
export function useCalendar(shownDate) {
  const start = dateKey(shownDate) || dateKey();
  const [view, setView] = useState({ start, month: start.slice(0, 7) });
  if (view.start !== start) setView({ start, month: start.slice(0, 7) });

  const move = (step) => setView((v) => ({ ...v, month: shiftMonth(v.month, step) }));
  return { month: view.month, days: buildMonth(view.month), move };
}

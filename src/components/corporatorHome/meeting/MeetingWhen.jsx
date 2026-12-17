import { CalendarDays, Clock } from "lucide-react";
import { formatDate, formatTime } from "../../../utils/meetingFormat";
import { useText } from "../../../hooks/useText";

export default function MeetingWhen({ meeting }) {
  const { lang } = useText();
  return (
    <div className="col-span-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-semibold md:col-span-1 md:content-start md:justify-start md:self-stretch md:pt-2 md:border-l md:border-civic-teal/20 md:pl-5 md:text-lg">
      <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-civic-sun/60 bg-yellow-100 px-4 py-2 shadow-sm">
        <CalendarDays className="h-5 w-5 text-civic-teal" aria-hidden="true" />
        {formatDate(meeting.meetingDate, lang)}
      </span>
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Clock className="h-6 w-6 text-civic-teal" aria-hidden="true" />
        {formatTime(meeting.meetingTime, lang)}
      </span>
    </div>
  );
}

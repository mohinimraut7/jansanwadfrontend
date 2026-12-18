import { useSelector } from "react-redux";
import { CalendarDays, Users } from "lucide-react";
import { selectMeetingCounts } from "../../../redux/selectors/corporatorHomeSelectors";
import { useText } from "../../../hooks/useText";

// Meeting Department HO साठी Home Page च्या वर 3 stat cards (purple / orange / teal)
const CARDS = [
  { key: "total", label: "totalMeetings", bg: "#F1EBFD", border: "#E2D6FA", circle: "#E4D9FB", icon: "#7C3AED", value: "#1E1550", bar: "linear-gradient(180deg,#FFC93C,#F59E0B)" },
  { key: "general", label: "totalGeneralBody", bg: "#FFF3E6", border: "#FBE1C4", circle: "#FDE3C6", icon: "#EA7A0C", value: "#6D28D9", bar: "linear-gradient(180deg,#FFC93C,#F59E0B)" },
  { key: "standing", label: "totalStandingCommittee", bg: "#EAF7F6", border: "#D3EEEC", circle: "#D6F0EE", icon: "#138A8A", value: "#0B1F3A", bar: "linear-gradient(180deg,#B5E655,#7CC42A)" },
];

export default function MeetingDeptStats({ status }) {
  const { t } = useText();
  const counts = useSelector(selectMeetingCounts);
  const ready = status === "ready";

  return (
    <section className="mb-5">
      <h1 className="mb-4 flex items-center gap-3 text-base font-semibold uppercase text-[#E8890C] md:text-lg">
        <span className="h-[2px] w-5 bg-civic-sun" />
        <CalendarDays className="h-6 w-6 shrink-0" aria-hidden="true" />
        {t("meetingDepartment")}
        <span className="h-[2px] flex-1 bg-civic-sun" />
      </h1>

      <div className="grid gap-4 md:grid-cols-3 md:gap-5">
        {CARDS.map((c) => (
          <article key={c.key}
            className="relative flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border-2 py-4 pl-6 pr-4 shadow-civic md:gap-5 md:py-5"
            style={{ background: c.bg, borderColor: c.border }}>
            <span className="absolute inset-y-0 left-0 w-2" style={{ background: c.bar }} aria-hidden="true" />
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full md:h-20 md:w-20" style={{ background: c.circle }}>
              <Users className="h-8 w-8 md:h-10 md:w-10" style={{ color: c.icon }} fill={c.icon} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-base font-bold leading-tight text-civic-ink md:text-lg">{t(c.label)}</p>
              <p className="mt-1 text-4xl font-extrabold leading-none md:text-5xl" style={{ color: c.value }}>
                {ready ? counts[c.key] : "–"}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

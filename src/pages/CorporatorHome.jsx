import "../styles/corporatorHome.css";
import HomeShell from "../components/corporatorHome/layout/HomeShell";
import SectionTitle from "../components/corporatorHome/layout/SectionTitle";
import LatestMeetingCard from "../components/corporatorHome/meeting/LatestMeetingCard";
import CalendarCard from "../components/corporatorHome/calendar/CalendarCard";
import { useCorporatorHome } from "../hooks/useCorporatorHome";

export default function CorporatorHome() {
  const { status, retry } = useCorporatorHome();

  return (
    <HomeShell>
      <SectionTitle />
      <div className="grid gap-5">
        <LatestMeetingCard status={status} onRetry={retry} />
        <CalendarCard />
      </div>
    </HomeShell>
  );
}

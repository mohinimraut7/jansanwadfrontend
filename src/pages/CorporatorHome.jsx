// import "../styles/corporatorHome.css";
// import HomeShell from "../components/corporatorHome/layout/HomeShell";
// import SectionTitle from "../components/corporatorHome/layout/SectionTitle";
// import LatestMeetingCard from "../components/corporatorHome/meeting/LatestMeetingCard";
// import CalendarCard from "../components/corporatorHome/calendar/CalendarCard";
// import { useCorporatorHome } from "../hooks/useCorporatorHome";

// export default function CorporatorHome() {
//   const { status, retry } = useCorporatorHome();

//   return (
//     <HomeShell>
//       <SectionTitle />
//       <div className="grid gap-5">
//         <LatestMeetingCard status={status} onRetry={retry} />
//         <CalendarCard />
//       </div>
//     </HomeShell>
//   );
// }




import "../styles/corporatorHome.css";
import HomeShell from "../components/corporatorHome/layout/HomeShell";
import SectionTitle from "../components/corporatorHome/layout/SectionTitle";
import LatestMeetingCards from "../components/corporatorHome/meeting/LatestMeetingCards";
import CalendarCard from "../components/corporatorHome/calendar/CalendarCard";
import { useCorporatorHome } from "../hooks/useCorporatorHome";
import MeetingDeptStats from "../components/corporatorHome/stats/MeetingDeptStats";
import { isMeetingDepartment } from "../utils/corporatorRole";
import { useSelector } from "react-redux";

export default function CorporatorHome() {
  const { status, retry } = useCorporatorHome();
  const user = useSelector((s) => s.auth.user);

  return (
    <HomeShell>
      {isMeetingDepartment(user) && <MeetingDeptStats status={status} />}
      <SectionTitle />
      <div className="grid gap-5">
        <LatestMeetingCards status={status} onRetry={retry} />
        <CalendarCard />
      </div>
    </HomeShell>
  );
}

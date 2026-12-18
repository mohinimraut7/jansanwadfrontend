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
import { isMeetingDepartment, isMayorOrDeputy, isMayor } from "../utils/corporatorRole";
import { useSelector } from "react-redux";
import { lazy, Suspense } from "react";

// जुन्या Dashboard चे sections (Meeting-wise progress ... Recent Applications) — फक्त Mayor / Dy. Mayor साठी load होतो
const Dashboard = lazy(() => import("./Dashboard"));

export default function CorporatorHome() {
  const { status, retry } = useCorporatorHome();
  const user = useSelector((s) => s.auth.user);
  // Mayor / Deputy Mayor → Meeting Department सारखेच Home Page + खाली जुन्या Dashboard चे sections (as it is)
  const mayorView = isMayorOrDeputy(user);

  return (
    <HomeShell>
      {isMeetingDepartment(user) && !mayorView && <MeetingDeptStats status={status} />}
      {mayorView && <MeetingDeptStats status={status} title={isMayor(user) ? "mayorOffice" : "deputyMayorOffice"} />}
      <SectionTitle />
      <div className="grid gap-5">
        <LatestMeetingCards status={status} onRetry={retry} />
        <CalendarCard />
      </div>
      {mayorView && (
        <div className="mt-5">
          <Suspense fallback={null}>
            <Dashboard embedded />
          </Suspense>
        </div>
      )}
    </HomeShell>
  );
}

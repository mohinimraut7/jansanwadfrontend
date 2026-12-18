// // import { useSelector } from "react-redux";
// // import CardHeader from "./CardHeader";
// // import CardMessage from "./CardMessage";
// // import CardWaves from "./CardWaves";
// // import MeetingInfo from "./MeetingInfo";
// // import AgendaRow from "./AgendaRow";
// // import SubjectsButton from "./SubjectsButton";
// // import { selectShown } from "../../../redux/selectors/corporatorHomeSelectors";

// // export default function LatestMeetingCard({ status, onRetry }) {
// //   const meeting = useSelector(selectShown);
// //   return (
// //     <article className="ch-card relative isolate flex min-w-0 flex-col overflow-hidden">
// //       <CardWaves />
// //       <CardHeader meeting={meeting} />
// //       {meeting ? (
// //         <div className="flex flex-1 flex-col justify-between gap-4 p-3.5 md:p-5">
// //           <MeetingInfo meeting={meeting} />
// //           <AgendaRow key={meeting._id} meeting={meeting} />
// //           <SubjectsButton meeting={meeting} />
// //         </div>
// //       ) : (
// //         <CardMessage status={status} onRetry={onRetry} />
// //       )}
// //     </article>
// //   );
// // }



// import { useSelector } from "react-redux";
// import CardHeader from "./CardHeader";
// import CardMessage from "./CardMessage";
// import MeetingInfo from "./MeetingInfo";
// import AgendaRow from "./AgendaRow";
// import SubjectsButton from "./SubjectsButton";
// import { selectShown } from "../../../redux/selectors/corporatorHomeSelectors";

// export default function LatestMeetingCard({ status, onRetry }) {
//   const meeting = useSelector(selectShown);
//   return (
//     <article className="ch-card relative isolate flex min-w-0 flex-col overflow-hidden">
//       <CardHeader meeting={meeting} />
//       {meeting ? (
//         <div className="flex flex-1 flex-col justify-between gap-4 p-3.5 md:p-5">
//           <MeetingInfo meeting={meeting} />
//           <AgendaRow key={meeting._id} meeting={meeting} />
//           <SubjectsButton meeting={meeting} />
//         </div>
//       ) : (
//         <CardMessage status={status} onRetry={onRetry} />
//       )}
//     </article>
//   );
// }




// import { useSelector } from "react-redux";
// import CardHeader from "./CardHeader";
// import CardMessage from "./CardMessage";
// import CardWaves from "./CardWaves";
// import MeetingInfo from "./MeetingInfo";
// import AgendaRow from "./AgendaRow";
// import SubjectsButton from "./SubjectsButton";
// import { selectShown } from "../../../redux/selectors/corporatorHomeSelectors";

// export default function LatestMeetingCard({ status, onRetry }) {
//   const meeting = useSelector(selectShown);
//   return (
//     <article className="ch-card relative isolate flex min-w-0 flex-col overflow-hidden">
//       <CardWaves />
//       <CardHeader meeting={meeting} />
//       {meeting ? (
//         <div className="flex flex-1 flex-col justify-between gap-4 p-3.5 md:p-5">
//           <MeetingInfo meeting={meeting} />
//           <AgendaRow key={meeting._id} meeting={meeting} />
//           <SubjectsButton meeting={meeting} />
//         </div>
//       ) : (
//         <CardMessage status={status} onRetry={onRetry} />
//       )}
//     </article>
//   );
// }



import { useSelector } from "react-redux";
import CardHeader from "./CardHeader";
import CardMessage from "./CardMessage";
import MeetingInfo from "./MeetingInfo";
import AgendaRow from "./AgendaRow";
import SubjectsButton from "./SubjectsButton";
import { selectShown } from "../../../redux/selectors/corporatorHomeSelectors";

// meeting / latest props दिल्यास (दोन cards) तीच meeting दाखवा; नाहीतर पूर्वीसारखे एकच card
export default function LatestMeetingCard({ status, onRetry, meeting: given, latest }) {
  const shown = useSelector(selectShown);
  const meeting = given === undefined ? shown : given;
  return (
    <article className="ch-card relative isolate flex min-w-0 flex-col overflow-hidden">
      <CardHeader meeting={meeting} latest={latest} />
      {meeting ? (
        <div className="flex flex-1 flex-col justify-between gap-4 p-3.5 md:p-5">
          <MeetingInfo meeting={meeting} />
          <AgendaRow key={meeting._id} meeting={meeting} />
          <SubjectsButton meeting={meeting} />
        </div>
      ) : (
        <CardMessage status={status} onRetry={onRetry} />
      )}
    </article>
  );
}



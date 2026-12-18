// // // import { Users } from "lucide-react";
// // // import MeetingNumber from "./MeetingNumber";
// // // import MeetingWhen from "./MeetingWhen";
// // // import room from "../../../assets/corporatorHome/meeting_room_illustration_transparent.png";
// // // import { typeOf } from "../../../utils/meetingTypes";
// // // import { useText } from "../../../hooks/useText";

// // // // Mobile: तारीख/वेळ पूर्ण रुंदीत खाली; Tablet + Desktop: type च्या खाली, उजवीकडे meeting room
// // // export default function MeetingInfo({ meeting }) {
// // //   const { t } = useText();
// // //   return (
// // //     <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 md:gap-y-0 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-5">
// // //       <MeetingNumber value={meeting.meetingNumber} />
// // //       <div className="flex min-h-[5rem] items-center gap-3 border-l border-civic-teal/20 pl-4 md:min-h-0 md:items-end md:self-stretch md:pb-2 md:pl-5">
// // //         <Users className="h-8 w-8 shrink-0 text-civic-bright md:h-9 md:w-9" aria-hidden="true" />
// // //         <h3 className="text-lg font-semibold leading-tight md:text-[1.45rem]">{t(`${typeOf(meeting).label}Meeting`)}</h3>
// // //       </div>
// // //       <img src={room} alt="" className="ch-room -my-4 -mr-4 hidden w-44 object-contain md:row-span-2 md:block lg:w-64" />
// // //       <MeetingWhen meeting={meeting} />
// // //     </div>
// // //   );
// // // }




// // import { Users } from "lucide-react";
// // import MeetingNumber from "./MeetingNumber";
// // import MeetingWhen from "./MeetingWhen";
// // import { typeOf } from "../../../utils/meetingTypes";
// // import { useText } from "../../../hooks/useText";

// // // Mobile: तारीख/वेळ पूर्ण रुंदीत खाली; Tablet + Desktop: type च्या खाली
// // export default function MeetingInfo({ meeting }) {
// //   const { t } = useText();
// //   return (
// //     <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 md:gap-y-0 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-5">
// //       <MeetingNumber value={meeting.meetingNumber} />
// //       <div className="flex min-h-[5rem] items-center gap-3 border-l border-civic-teal/20 pl-4 md:min-h-0 md:items-end md:self-stretch md:pb-2 md:pl-5">
// //         <Users className="h-8 w-8 shrink-0 text-civic-bright md:h-9 md:w-9" aria-hidden="true" />
// //         <h3 className="text-lg font-semibold leading-tight md:text-[1.45rem]">{t(`${typeOf(meeting).label}Meeting`)}</h3>
// //       </div>
// //       <MeetingWhen meeting={meeting} />
// //     </div>
// //   );
// // }



// import { Users } from "lucide-react";
// import MeetingNumber from "./MeetingNumber";
// import MeetingWhen from "./MeetingWhen";
// import { typeOf } from "../../../utils/meetingTypes";
// import { useText } from "../../../hooks/useText";

// // Mobile: तारीख/वेळ पूर्ण रुंदीत खाली; Tablet + Desktop: type च्या खाली
// export default function MeetingInfo({ meeting }) {
//   const { t } = useText();
//   return (
//     <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 md:gap-y-0 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-5">
//       <MeetingNumber value={meeting.meetingNumber} />
//       <div className="flex min-h-[5rem] items-center gap-3 border-l border-civic-teal/20 pl-4 md:min-h-0 md:items-end md:self-stretch md:pb-2 md:pl-5">
//         <Users className="h-8 w-8 shrink-0 text-civic-bright md:h-9 md:w-9" aria-hidden="true" />
//         <h3 className="text-lg font-semibold leading-tight md:text-[1.45rem]">{t(`${typeOf(meeting).label}Meeting`)}</h3>
//       </div>
//       <MeetingWhen meeting={meeting} />
//     </div>
//   );
// }



import { Users } from "lucide-react";
import MeetingNumber from "./MeetingNumber";
import MeetingWhen from "./MeetingWhen";
import { typeOf } from "../../../utils/meetingTypes";
import { useText } from "../../../hooks/useText";

// Mobile: तारीख/वेळ पूर्ण रुंदीत खाली; Tablet + Desktop: type च्या खाली
export default function MeetingInfo({ meeting }) {
  const { t } = useText();
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 md:gap-y-0 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-5">
      <MeetingNumber value={meeting.meetingNumber} />
      <div className="flex min-h-[5rem] items-center gap-3 border-l border-civic-teal/20 pl-4 md:min-h-0 md:items-end md:self-stretch md:pb-2 md:pl-5">
        <Users className="h-8 w-8 shrink-0 text-civic-bright md:h-9 md:w-9" aria-hidden="true" />
        <h3 className="text-lg font-semibold leading-tight md:text-[1.45rem]">{t(`${typeOf(meeting).label}Meeting`)}</h3>
      </div>
      <MeetingWhen meeting={meeting} />
    </div>
  );
}

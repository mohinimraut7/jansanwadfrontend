// import { createSelector } from "@reduxjs/toolkit";
// import { dateKey } from "../../utils/meetingFormat";
// import { typeOf } from "../../utils/meetingTypes";

// const all = (s) => s.corporatorHome.meetings; // backend कडून तारखेनुसार (जुनी → नवीन)
// const category = (s) => s.corporatorHome.category;
// const selectedId = (s) => s.corporatorHome.selectedId;

// export const isUpcoming = (m) => dateKey(m.meetingDate) >= dateKey();

// export const selectVisible = createSelector([all, category], (list, cat) =>
//   cat === "all" ? list : list.filter((m) => typeOf(m).id === cat));

// export const selectUpcoming = createSelector([all], (list) => list.filter(isUpcoming));

// // Latest = आजची / पुढची सर्वात जवळची meeting; नसेल तर शेवटची झालेली
// export const selectLatest = createSelector([all], (list) => list.find(isUpcoming) || list.at(-1) || null);

// export const selectShown = createSelector([all, selectedId, selectLatest], (list, id, latest) =>
//   list.find((m) => m._id === id) || latest);

// export const selectByDate = createSelector([selectVisible], (list) =>
//   list.reduce((map, m) => {
//     const key = dateKey(m.meetingDate);
//     return key ? { ...map, [key]: [...(map[key] || []), m] } : map;
//   }, {}));




import { createSelector } from "@reduxjs/toolkit";
import { dateKey } from "../../utils/meetingFormat";
import { typeOf } from "../../utils/meetingTypes";
import { isMeetingDepartment } from "../../utils/corporatorRole";

const all = (s) => s.corporatorHome.meetings; // backend कडून तारखेनुसार (जुनी → नवीन)
const category = (s) => s.corporatorHome.category;
const selectedId = (s) => s.corporatorHome.selectedId;

export const isUpcoming = (m) => dateKey(m.meetingDate) >= dateKey();

export const selectVisible = createSelector([all, category], (list, cat) =>
  cat === "all" ? list : list.filter((m) => typeOf(m).id === cat));

export const selectUpcoming = createSelector([all], (list) => list.filter(isUpcoming));

// Latest = आजची / पुढची सर्वात जवळची meeting; नसेल तर शेवटची झालेली
const pickLatest = (list) => list.find(isUpcoming) || list.at(-1) || null;
export const selectLatest = createSelector([all], pickLatest);

export const selectShown = createSelector([all, selectedId, selectLatest], (list, id, latest) =>
  list.find((m) => m._id === id) || latest);

export const selectByDate = createSelector([selectVisible], (list) =>
  list.reduce((map, m) => {
    const key = dateKey(m.meetingDate);
    return key ? { ...map, [key]: [...(map[key] || []), m] } : map;
  }, {}));

// Standing Committee सदस्यांसाठी: General Body आणि Standing Committee ची वेगवेगळी latest meeting
const ofType = (list, id) => list.filter((m) => typeOf(m).id === id);

export const selectLatestByType = createSelector([all], (list) => ({
  general: pickLatest(ofType(list, "general")),
  standing: pickLatest(ofType(list, "standing")),
}));

// Calendar / search मधून निवडलेली meeting त्याच प्रकारच्या card मध्ये दिसते; दुसरे card आपली latest दाखवते
export const selectShownByType = createSelector([all, selectedId, selectLatestByType], (list, id, latest) => {
  const picked = list.find((m) => m._id === id);
  const shown = (type) => (picked && typeOf(picked).id === type ? picked : latest[type]);
  return { general: shown("general"), standing: shown("standing") };
});

// दोन cards फक्त General Body + Standing Committee दोन्हीचे सदस्य असतील तर.
// Login वेळचा flag किंवा server ने Standing Committee meeting पाठवली असेल तर सदस्य समजा.
export const selectShowsTwoCards = createSelector([all, (s) => s.auth?.user], (list, user) => {
  const general = user?.isGeneralBodyMember !== false;
  const standing = Boolean(user?.isStandingCommitteeMember) || list.some((m) => typeOf(m).id === "standing");
  return isMeetingDepartment(user) || (general && standing);
});

// Meeting Department HO च्या Home Page वरील 3 stat cards साठी: एकूण / General Body / Standing Committee सभा
export const selectMeetingCounts = createSelector([all], (list) => ({
  total: list.length,
  general: ofType(list, "general").length,
  standing: ofType(list, "standing").length,
}));

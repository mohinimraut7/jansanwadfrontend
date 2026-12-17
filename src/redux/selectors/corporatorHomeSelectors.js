import { createSelector } from "@reduxjs/toolkit";
import { dateKey } from "../../utils/meetingFormat";
import { typeOf } from "../../utils/meetingTypes";

const all = (s) => s.corporatorHome.meetings; // backend कडून तारखेनुसार (जुनी → नवीन)
const category = (s) => s.corporatorHome.category;
const selectedId = (s) => s.corporatorHome.selectedId;

export const isUpcoming = (m) => dateKey(m.meetingDate) >= dateKey();

export const selectVisible = createSelector([all, category], (list, cat) =>
  cat === "all" ? list : list.filter((m) => typeOf(m).id === cat));

export const selectUpcoming = createSelector([all], (list) => list.filter(isUpcoming));

// Latest = आजची / पुढची सर्वात जवळची meeting; नसेल तर शेवटची झालेली
export const selectLatest = createSelector([all], (list) => list.find(isUpcoming) || list.at(-1) || null);

export const selectShown = createSelector([all, selectedId, selectLatest], (list, id, latest) =>
  list.find((m) => m._id === id) || latest);

export const selectByDate = createSelector([selectVisible], (list) =>
  list.reduce((map, m) => {
    const key = dateKey(m.meetingDate);
    return key ? { ...map, [key]: [...(map[key] || []), m] } : map;
  }, {}));

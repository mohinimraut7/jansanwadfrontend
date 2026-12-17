// Calendar marker आणि legend यांचे रंग इथूनच येतात
export const MEETING_TYPES = [
  { id: "local", label: "localMeeting", color: "#006B6B", from: "#0F8080", to: "#00565A", text: "#FFFFFF" },
  { id: "general", label: "generalBody", color: "#A6F0F2", from: "#A6F3F4", to: "#2DB8C3", text: "#0B3B42" },
  { id: "standing", label: "standingCommittee", color: "#86DB4F", from: "#C9F595", to: "#5CBF2A", text: "#0B3B42" },
  { id: "other", label: "otherMeeting", color: "#FFD60A", from: "#FFE970", to: "#F5B800", text: "#0B3B42" },
];

const DB_TYPES = { "Local Meeting": "local", "General Body": "general", "Standing Committee": "standing" };

export const typeOf = (meeting) => {
  const id = DB_TYPES[meeting?.meetingType] || "other";
  return MEETING_TYPES.find((type) => type.id === id);
};

const gradient = (types) => {
  const step = 100 / types.length;
  const stops = types.map((x, i) => `${x.from} ${i * step}%,${x.to} ${(i + 1) * step}%`).join(",");
  return `linear-gradient(135deg,${stops})`;
};

// Legend मधील गोल
export const legendStyle = (type) => ({ background: gradient([type]) });

// एकाच दिवशी दोन प्रकारच्या meetings असतील तर marker अर्धा-अर्धा
export const markerStyle = (meetings) => {
  const types = [...new Set(meetings.map(typeOf))];
  if (!types.length) return undefined;
  return { background: gradient(types), color: types[0].text };
};

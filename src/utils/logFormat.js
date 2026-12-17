import { formatDate, formatTime } from "./meetingFormat";

// Server ची UTC वेळ → user च्या स्थानिक तारीख आणि वेळेत
export const logDate = (at, lang) => formatDate(new Date(at).toLocaleDateString("en-CA"), lang);

export const logTime = (at, lang) => {
  const d = new Date(at);
  return formatTime(`${d.getHours()}:${d.getMinutes()}`, lang);
};

const TONES = {
  Approved: "green", Yes: "green", Rejected: "red", No: "red",
  "On-Hold": "amber", Postponed: "purple", "Not Conducted": "grey",
};

export const toneOf = (value) => TONES[value] || "teal";

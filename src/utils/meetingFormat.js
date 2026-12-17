const locale = (lang) => (lang === "mr" ? "mr-IN-u-nu-latn" : "en-GB");
const asDate = (key) => new Date(`${key}T00:00:00`);

// "2026-12-16T00:00:00.000Z" → "2026-12-16"; argument नसेल तर आजची तारीख
export const dateKey = (value) => {
  if (value) return String(value).slice(0, 10);
  return value === undefined ? new Date().toLocaleDateString("en-CA") : "";
};

export const formatDate = (value, lang) =>
  value
    ? asDate(dateKey(value)).toLocaleDateString(locale(lang), { day: "numeric", month: "long", year: "numeric" })
    : "—";

export const formatMonth = (month, lang) =>
  asDate(`${month}-01`).toLocaleDateString(locale(lang), { month: "long", year: "numeric" });

export const weekDays = (lang) =>
  Array.from({ length: 7 }, (_, i) => new Date(2023, 0, i + 1).toLocaleDateString(locale(lang), { weekday: "short" }));

const marathiPart = (h) => (h < 4 ? "रात्री" : h < 12 ? "सकाळी" : h < 16 ? "दुपारी" : h < 20 ? "सायंकाळी" : "रात्री");

// DB मध्ये वेळ "14:30" (24 तास) अशी असते
export const formatTime = (time, lang) => {
  const [h, m] = String(time || "").split(":").map((v) => parseInt(v, 10));
  if (Number.isNaN(h)) return "—";
  const clock = `${String(h % 12 || 12).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}`;
  return lang === "mr" ? `${marathiPart(h)} ${clock}` : `${clock} ${h >= 12 ? "PM" : "AM"}`;
};

export const formatSize = (bytes) =>
  bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export const initials = (name) =>
  String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join("").toUpperCase() || "C";

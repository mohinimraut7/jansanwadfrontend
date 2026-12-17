const extension = (url) => (url.split("?")[0].match(/\.([a-z0-9]{2,5})$/i)?.[1] || "pdf").toLowerCase();

// Meetings page प्रमाणे: documents Cloudinary वर "raw" म्हणून असतात
const fileUrl = (url) =>
  /\.(pdf|docx?|xlsx?)$/i.test(url) ? url.replace("/image/upload/", "/raw/upload/") : url;

export const agendaName = (meeting, index, t) => {
  const part = index > 0 ? ` (${index + 1})` : "";
  return `${t("agenda")} – ${t("meetingNo")} ${meeting.meetingNumber}${part}.${extension(meeting.agendaFiles[index])}`;
};

export const agendaFile = (meeting, index) => {
  const url = meeting.agendaFiles[index];
  const ext = extension(url);
  const kind = ext === "pdf" ? "pdf" : /^(png|jpe?g|gif|webp)$/.test(ext) ? "image" : "office";
  return { url: fileUrl(url), kind };
};

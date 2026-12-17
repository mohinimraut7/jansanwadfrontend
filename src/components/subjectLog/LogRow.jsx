import { FiCalendar, FiClock } from "react-icons/fi";
import StatusList from "./StatusList";
import { logDate, logTime } from "../../utils/logFormat";
import { useSubjectLogText } from "../../hooks/useSubjectLogText";

export default function LogRow({ log, number }) {
  const { t, tv, lang } = useSubjectLogText();
  return (
    <tr>
      <td data-label="#" className="font-bold text-[#5f7f86]">{number}</td>
      <td data-label={t("date")}>
        <span className="sl-tag whitespace-nowrap"><FiCalendar size={13} color="#187484" />{logDate(log.createdAt, lang)}</span>
      </td>
      <td data-label={t("time")}>
        <span className="sl-tag whitespace-nowrap"><FiClock size={13} color="#187484" />{logTime(log.createdAt, lang)}</span>
      </td>
      <td data-label={t("department")} className="font-bold">{tv(log.departmentName || log.role || "—")}</td>
      <td data-label={t("action")} className="font-extrabold text-[#0d4f5c]">{t(log.action)}</td>
      <td data-label={t("from")}><StatusList values={log.from} /></td>
      <td data-label={t("to")}><StatusList values={log.to} /></td>
      <td data-label={t("by")}>{log.userName || "—"}</td>
    </tr>
  );
}

import LogRow from "./LogRow";
import { useSubjectLogText } from "../../hooks/useSubjectLogText";

const COLUMNS = ["date", "time", "department", "action", "from", "to", "by"];

export default function LogRecords({ logs }) {
  const { t } = useSubjectLogText();
  return (
    <section className="sl-card p-4">
      <h3 className="m-0 mb-3 flex items-center gap-2.5 text-[17px] font-extrabold text-[#0d4f5c]">
        <span className="h-[22px] w-1 rounded bg-[#E9A23B]" />
        {t("records")} <span className="sl-count">{logs.length}</span>
      </h3>
      {logs.length === 0 ? (
        <p className="m-0 p-10 text-center text-[#5f7f86]">{t("empty")}</p>
      ) : (
        <table className="sl-table">
          <thead>
            <tr><th>#</th>{COLUMNS.map((key) => <th key={key}>{t(key)}</th>)}</tr>
          </thead>
          <tbody>
            {logs.map((log, i) => <LogRow key={log._id} log={log} number={logs.length - i} />)}
          </tbody>
        </table>
      )}
    </section>
  );
}

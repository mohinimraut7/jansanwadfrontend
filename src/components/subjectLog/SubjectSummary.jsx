import StatusList from "./StatusList";
import { useSubjectLogText } from "../../hooks/useSubjectLogText";

// विषयाची सध्याची स्थिती
export default function SubjectSummary({ meetingNumber, subject }) {
  const { t } = useSubjectLogText();
  const items = [
    ["meetingNo", <b key="m">{meetingNumber}</b>],
    ["subjectId", <b key="s">{subject.subjectId}</b>],
    ["decision", <StatusList key="d" values={[subject.decisionInMeeting]} />],
    ["departments", <StatusList key="t" values={subject.tagTo} />],
    ["currentAction", <StatusList key="a" values={[subject.actionTaken]} />],
  ];
  return (
    <section className="sl-card mb-4 p-4 md:px-6 md:py-5">
      <p className="sl-label m-0">{t("subjectNameLabel")}</p>
      <h2 className="m-0 mb-4 mt-1 break-words text-[17px] font-extrabold text-[#0d4f5c]">{subject.subjectName || "—"}</h2>
      <dl className="m-0 flex flex-wrap gap-x-9 gap-y-4">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt className="sl-label mb-1.5">{t(label)}</dt>
            <dd className="m-0 break-all">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

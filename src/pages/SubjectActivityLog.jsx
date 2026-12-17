import { useParams } from "react-router-dom";
import "../styles/subjectLog.css";
import LogHeader from "../components/subjectLog/LogHeader";
import SubjectSummary from "../components/subjectLog/SubjectSummary";
import LogRecords from "../components/subjectLog/LogRecords";
import { useSubjectLog } from "../hooks/useSubjectLog";
import { useSubjectLogText } from "../hooks/useSubjectLogText";

// data-no-translate: या page चे भाषांतर useSubjectLogText() करते
export default function SubjectActivityLog() {
  const { meetingId, subjectId } = useParams();
  const { status, data, reload } = useSubjectLog(meetingId, subjectId);
  const { t } = useSubjectLogText();

  return (
    <div data-no-translate className="sl-page">
      <LogHeader meetingId={meetingId} count={data?.logs.length} onRefresh={reload} />
      {data ? (
        <>
          <SubjectSummary meetingNumber={data.meetingNumber} subject={data.subject} />
          <LogRecords logs={data.logs} />
        </>
      ) : (
        <p role="status" className="sl-card p-12 text-center">{t(status)}</p>
      )}
    </div>
  );
}

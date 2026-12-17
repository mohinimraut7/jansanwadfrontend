import { useCallback, useEffect, useState } from "react";
import { getSubjectLogs } from "../services/subjectLogService";

export function useSubjectLog(meetingId, subjectId) {
  const [state, setState] = useState({ status: "loading", data: null });

  const load = useCallback(() =>
    getSubjectLogs(meetingId, subjectId)
      .then((data) => setState({ status: "ready", data }))
      .catch(() => setState({ status: "error", data: null })), [meetingId, subjectId]);

  useEffect(() => { load(); }, [load]);

  return { ...state, reload: load };
}

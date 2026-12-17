import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAgendaSizes } from "../../../redux/slices/corporatorHomeSlice";
import { agendaName } from "../../../utils/agenda";
import { formatSize } from "../../../utils/meetingFormat";
import { useText } from "../../../hooks/useText";

export default function AgendaName({ meeting }) {
  const { t } = useText();
  const dispatch = useDispatch();
  const size = useSelector((s) => s.corporatorHome.sizes[meeting._id]?.[0]);
  const file = meeting.agendaFiles[0];

  useEffect(() => {
    if (file) dispatch(fetchAgendaSizes(meeting._id));
  }, [dispatch, file, meeting._id]);

  return (
    <div className="flex min-w-0 items-center gap-2 md:gap-3">
      <span className="grid h-10 w-8 shrink-0 place-items-center rounded bg-red-600 text-xs font-bold text-white" aria-hidden="true">File</span>
      <p className="min-w-0 break-words text-[.8rem] leading-snug font-medium md:text-lg md:leading-snug">
        {file ? agendaName(meeting, 0, t) : t("agendaMissing")}
        {size > 0 && <span className="whitespace-nowrap text-slate-600"> ({formatSize(size)})</span>}
      </p>
    </div>
  );
}

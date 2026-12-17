import { Download, X } from "lucide-react";
import { agendaFile, agendaName } from "../../../utils/agenda";
import { useText } from "../../../hooks/useText";

export default function AgendaModalHeader({ meeting, index, onPick, onClose }) {
  const { t } = useText();
  const button = "grid h-[max(2.75rem,42px)] w-[max(2.75rem,42px)] shrink-0 place-items-center rounded-lg hover:bg-white/15";
  return (
    <header data-no-translate className="flex items-center gap-2 bg-civic-teal px-4 py-2 text-white">
      <select value={index} onChange={(e) => onPick(Number(e.target.value))} aria-label={t("agenda")}
        disabled={meeting.agendaFiles.length < 2}
        className="min-w-0 flex-1 truncate bg-transparent font-semibold disabled:appearance-none disabled:opacity-100">
        {meeting.agendaFiles.map((url, i) => (
          <option key={url} value={i} className="text-civic-ink">{agendaName(meeting, i, t)}</option>
        ))}
      </select>
      <a href={agendaFile(meeting, index).url} target="_blank" rel="noreferrer" aria-label="Download" className={button}>
        <Download className="h-5 w-5" />
      </a>
      <button type="button" onClick={onClose} aria-label={t("close")} className={button}><X className="h-6 w-6" /></button>
    </header>
  );
}

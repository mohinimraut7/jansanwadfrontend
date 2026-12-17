import { useState } from "react";
import { Eye } from "lucide-react";
import AgendaName from "./AgendaName";
import AgendaModal from "./AgendaModal";
import { useText } from "../../../hooks/useText";

export default function AgendaRow({ meeting }) {
  const { t } = useText();
  const [open, setOpen] = useState(false);
  const hasAgenda = meeting.agendaFiles.length > 0;

  return (
    <div className="flex items-center justify-between gap-2">
      <AgendaName meeting={meeting} />
      {hasAgenda && (
        <button type="button" onClick={() => setOpen(true)}
          className="flex min-h-[max(2.75rem,42px)] shrink-0 items-center gap-1.5 rounded-full border-2 border-civic-bright bg-white px-3 text-[.8rem] font-semibold text-civic-teal transition hover:bg-civic-mist md:px-5 md:text-lg">
          <Eye className="h-5 w-5" aria-hidden="true" /> {t("viewAgenda")}
        </button>
      )}
      {open && <AgendaModal meeting={meeting} onClose={() => setOpen(false)} />}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import AgendaModalHeader from "./AgendaModalHeader";
import AgendaPreview from "./AgendaPreview";

// native <dialog>: Escape, focus trap आणि backdrop browser स्वतः सांभाळतो
export default function AgendaModal({ meeting, onClose }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(
    <dialog ref={ref} onCancel={onClose}
      className="m-auto h-[92dvh] max-h-none w-[95vw] max-w-6xl overflow-hidden rounded-2xl p-0 font-civic backdrop:bg-civic-ink/70">
      <div className="flex h-full flex-col">
        <AgendaModalHeader meeting={meeting} index={index} onPick={setIndex} onClose={onClose} />
        <div className="min-h-0 flex-1 overflow-auto"><AgendaPreview key={index} meeting={meeting} index={index} /></div>
      </div>
    </dialog>,
    document.body,
  );
}

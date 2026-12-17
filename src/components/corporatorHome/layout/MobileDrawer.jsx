import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import Sidebar from "./Sidebar";
import HomeButton from "../topbar/HomeButton";
import LanguageButton from "../topbar/LanguageButton";
import { useDismiss } from "../../../hooks/useDismiss";
import { useText } from "../../../hooks/useText";

export default function MobileDrawer({ onClose }) {
  const { t } = useText();
  const panel = useDismiss(true, onClose);
  const closeButton = useRef(null);
  useEffect(() => closeButton.current?.focus(), []);

  return (
    <div role="dialog" aria-modal="true" aria-label={t("menu")} className="fixed inset-0 z-50 bg-civic-ink/60 md:hidden">
      <div ref={panel} className="relative h-full w-72 max-w-[85vw]">
        <button ref={closeButton} type="button" onClick={onClose} aria-label={t("close")}
          className="absolute right-1 top-1 z-10 grid h-[max(2.75rem,42px)] w-[max(2.75rem,42px)] place-items-center text-white">
          <X className="h-6 w-6" />
        </button>
        <Sidebar>
          <div className="mb-6 flex gap-3"><HomeButton /><LanguageButton /></div>
        </Sidebar>
      </div>
    </div>
  );
}

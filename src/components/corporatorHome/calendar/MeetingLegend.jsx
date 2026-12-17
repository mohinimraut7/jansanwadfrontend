import { useState } from "react";
import { ChevronDown } from "lucide-react";
import LegendList from "./LegendList";
import { useText } from "../../../hooks/useText";

// Mobile: accordion; Tablet + Desktop: calendar च्या उजवीकडे कायम दिसते
export default function MeetingLegend() {
  const { t } = useText();
  const [open, setOpen] = useState(true);
  return (
    <div className="mt-3 border-t border-civic-teal/20 pt-1 md:mt-0 md:w-48 md:shrink-0 md:self-center md:border-l md:border-t-0 md:py-8 md:pl-5 lg:w-56">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className="flex min-h-[max(2.75rem,42px)] w-full items-center justify-between font-semibold md:hidden">
        {t("indicator")} <ChevronDown className={`h-5 w-5 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <h3 className="mb-3 hidden text-lg font-semibold md:block">{t("indicator")}</h3>
      <div className={open ? "" : "hidden md:block"}><LegendList /></div>
    </div>
  );
}

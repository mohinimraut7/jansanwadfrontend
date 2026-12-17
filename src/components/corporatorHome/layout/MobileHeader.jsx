import { Menu } from "lucide-react";
import NotificationBell from "../topbar/NotificationBell";
import logo from "../../../assets/corporatorHome/vvcmc_logo.jpg";
// import { useText } from "../../../hooks/useText";

import { useSidebar } from "../../common/SidebarContext";
import { useText } from "../../../hooks/useText";

// export default function MobileHeader({ onMenu }) {
export default function MobileHeader() {
  const { setMode } = useSidebar();
  const { t } = useText();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-civic-mist/95 px-2 shadow-sm md:hidden">
      <button type="button" onClick={() => setMode("open")} aria-label={t("menu")} className="grid h-[max(2.75rem,42px)] w-[max(2.75rem,42px)] place-items-center">
        <Menu className="h-7 w-7 text-civic-teal" />
      </button>
      <div className="flex items-center gap-2.5">
        <img src={logo} alt="" className="h-12 w-12 rounded-full bg-white object-contain" />
        <span className="text-[1.4rem] font-semibold">{t("appName")}</span>
      </div>
      <NotificationBell />
    </header>
  );
}

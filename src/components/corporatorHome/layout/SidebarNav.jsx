import { NavLink } from "react-router-dom";
import { FileText, House } from "lucide-react";
import { useText } from "../../../hooks/useText";

const LINKS = [
  { to: "/corporatorhome", label: "dashboard", Icon: House },
  { to: "/meetings", label: "previousMeetings", Icon: FileText },
];

const linkClass = ({ isActive }) =>
  `flex min-h-[3.4rem] items-center gap-4 rounded-xl px-4 text-lg font-medium transition ${
    isActive ? "bg-civic-active shadow-md" : "hover:bg-white/10"}`;

export default function SidebarNav() {
  const { t } = useText();
  return (
    <nav className="my-7 flex flex-col gap-2">
      {LINKS.map((link) => (
        <NavLink key={link.to} to={link.to} className={linkClass}>
          <link.Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
          {t(link.label)}
        </NavLink>
      ))}
    </nav>
  );
}

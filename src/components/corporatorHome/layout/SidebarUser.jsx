import { LogOut } from "lucide-react";
import { useAuth } from "../../../hooks/useAuth";
import { useText } from "../../../hooks/useText";
import { initials } from "../../../utils/meetingFormat";

export default function SidebarUser() {
  const { user, signOut } = useAuth();
  const { t } = useText();
  const name = user?.fullName || user?.userName;

  return (
    <div className="mt-auto space-y-3 px-1">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-civic-sun text-lg font-bold text-civic-teal">
          {initials(name)}
        </span>
        <p className="min-w-0 break-words text-lg font-semibold leading-tight">{name}</p>
      </div>
      {user?.departmentName && <p className="text-sm">{t("dept")} {user.departmentName}</p>}
      {user?.wardNo && <p className="text-sm">{t("ward")} {user.wardNo}</p>}
      <button type="button" onClick={signOut}
        className="flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-xl border-2 border-white/80 text-lg font-semibold transition hover:bg-white/10">
        <LogOut className="h-5 w-5" aria-hidden="true" /> {t("logout")}
      </button>
    </div>
  );
}

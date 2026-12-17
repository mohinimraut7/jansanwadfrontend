import { useAuth } from "../../../hooks/useAuth";
import { initials } from "../../../utils/meetingFormat";

export default function UserAvatar() {
  const { user } = useAuth();
  const name = user?.fullName || user?.userName;
  return (
    <span title={name}
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-white bg-civic-teal text-lg font-bold text-civic-sun shadow-civic">
      {initials(name)}
    </span>
  );
}

import { Link } from "react-router-dom";
import { House } from "lucide-react";
import { useText } from "../../../hooks/useText";

export default function HomeButton() {
  const { t } = useText();
  return (
    <Link to="/" className="ch-pill whitespace-nowrap lg:text-lg">
      <House className="h-5 w-5 text-civic-teal" aria-hidden="true" /> {t("home")}
    </Link>
  );
}

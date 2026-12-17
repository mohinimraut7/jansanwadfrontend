import { ArrowRight } from "lucide-react";
import { useOpenSubjects } from "../../../hooks/useOpenSubjects";
import { useText } from "../../../hooks/useText";

export default function SubjectsButton({ meeting }) {
  const { t } = useText();
  const openSubjects = useOpenSubjects();
  return (
    <button type="button" onClick={() => openSubjects(meeting)}
      className="mx-auto flex min-h-[3.25rem] w-64 items-center justify-center gap-3 rounded-full bg-civic-bright text-xl font-semibold text-white shadow-[.3rem_.15rem_0_-.05rem_#FFD60A] transition hover:bg-civic-teal md:mb-1 md:w-[21rem] md:text-[1.4rem]">
      {t("viewSubjects")} <ArrowRight className="h-6 w-6" aria-hidden="true" />
    </button>
  );
}

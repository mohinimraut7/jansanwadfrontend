import { lazy, Suspense } from "react";
import PageLoader from "../../common/PageLoader";
import { agendaFile, agendaName } from "../../../utils/agenda";
import { useText } from "../../../hooks/useText";

const AgendaPdfViewer = lazy(() => import("../../../pages/AgendaPdfViewer"));

export default function AgendaPreview({ meeting, index }) {
  const { t } = useText();
  const { url, kind } = agendaFile(meeting, index);
  const name = agendaName(meeting, index, t);

  if (kind === "image") return <img src={url} alt={name} className="mx-auto max-w-full" />;
  if (kind === "office") {
    const src = `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
    return <iframe src={src} title={name} className="h-full w-full" />;
  }
  return (
    <Suspense fallback={<PageLoader />}>
      <AgendaPdfViewer url={url} fileName={name} canAnnotate={false} />
    </Suspense>
  );
}

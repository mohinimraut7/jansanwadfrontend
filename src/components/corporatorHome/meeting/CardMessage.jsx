import { useText } from "../../../hooks/useText";

const MESSAGE = { loading: "loading", failed: "loadError", ready: "noMeeting" };

export default function CardMessage({ status, onRetry }) {
  const { t } = useText();
  return (
    <div role="status" className="grid min-h-[18rem] flex-1 place-content-center justify-items-center gap-4 p-5 text-lg font-medium">
      {t(MESSAGE[status])}
      {status === "failed" && (
        <button type="button" onClick={onRetry} className="ch-pill">{t("retry")}</button>
      )}
    </div>
  );
}

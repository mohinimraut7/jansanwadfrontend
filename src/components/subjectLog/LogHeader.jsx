import { useNavigate } from "react-router-dom";
import { FiActivity, FiArrowLeft, FiRefreshCw } from "react-icons/fi";
import { useSubjectLogText } from "../../hooks/useSubjectLogText";

export default function LogHeader({ meetingId, count = 0, onRefresh }) {
  const { t } = useSubjectLogText();
  const navigate = useNavigate();
  return (
    <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3.5">
        <div className="sl-icon"><FiActivity size={24} /></div>
        <div>
          <h1 className="m-0 flex flex-wrap items-center gap-2.5 text-[22px] font-extrabold text-[#0d4f5c] md:text-[26px]">
            {t("title")} <span className="sl-count">{count}</span>
          </h1>
          <p className="m-0 mt-1 text-[13.5px] font-medium text-[#5f7f86]">{t("subtitle")}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" className="sl-btn" onClick={() => navigate(`/proceedingsmeeting/${meetingId}`)}>
          <FiArrowLeft size={15} /> {t("back")}
        </button>
        <button type="button" className="sl-btn" onClick={onRefresh}><FiRefreshCw size={15} /> {t("refresh")}</button>
      </div>
    </header>
  );
}

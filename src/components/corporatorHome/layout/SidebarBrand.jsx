import logo from "../../../assets/corporatorHome/vvcmc_logo.jpg";
import { useText } from "../../../hooks/useText";

export default function SidebarBrand() {
  const { t } = useText();
  return (
    <div className="text-center">
      <p className="text-lg font-semibold leading-snug text-civic-sun lg:text-xl lg:leading-snug">
        {t("corporation1")}
        <br />
        {t("corporation2")}
      </p>
      <p className="mt-1 text-2xl font-bold lg:text-[1.7rem]">{t("appName")}</p>
      <img
        src={logo}
        alt={`${t("corporation1")} ${t("corporation2")}`}
        className="mx-auto mt-3 h-36 w-36 rounded-xl bg-white object-contain p-1.5 lg:h-44 lg:w-44"
      />
    </div>
  );
}

import { useTranslation } from "react-i18next";
import profpic from '/profilepicofherr.jpg'
export default function Content() {
    const { t } = useTranslation(); 
  return (
    <>
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content flex-col lg:flex-row">
          <img
            src={profpic}
            className="max-w-sm rounded-lg shadow-2xl w-80 h-80 "
          />
          <div>
            <h1 className="text-5xl font-bold">{t("title")}</h1>
            <p className="py-6">
              {t("info")}
            </p>
            <button className="btn btn-primary">{t("enterdashboard")}</button>
          </div>
        </div>
      </div>
    </>
  );
}

import i18n from "i18next";
import i18nBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

const getCurrentHost =
  window.location.hostname === "localhost"
    ? "http://localhost:5173"
    : `http://${window.location.hostname}:5173`;

i18n
  .use(i18nBackend)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    lng: "en",
    interpolation: {
      escapeValue: false,
    },
    backend: {
      // Assuming your translation files are located at the root of the public directory
      loadPath: `${getCurrentHost}/locales/{{lng}}.json`,
    },
  });

export default i18n;

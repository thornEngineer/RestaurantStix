import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./AppearanceSettings.scss";

import { useAppDispatch, useAppSelector } from "../../../store/store";
import { setLanguage, setTheme } from "../../../store/settings/settingsSlice";
import { updateSettings } from "../../../store/settings/settingsThunk";

const AppearanceSettings = () => {
  const dispatch = useAppDispatch();

  const { t, i18n } = useTranslation();

  const theme = useAppSelector((state) => state.settings.theme);
  const language = useAppSelector((state) => state.settings.language);

  const handleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    dispatch(setTheme(newTheme));

    localStorage.setItem("theme", newTheme);

    dispatch(
      updateSettings({
        theme: newTheme,
      }),
    );
  };

  const handleLanguage = () => {
    const newLanguage = language === "en" ? "uk" : "en";

    dispatch(setLanguage(newLanguage));

    dispatch(
      updateSettings({
        language: newLanguage,
      }),
    );
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language, i18n]);

  return (
    <section className="appearance_settings">
      <div className="appearance_settings_header">
        <h2>{t("settings.appearance.title")}</h2>
      </div>

      <div className="appearance_settings_content">
        <div className="appearance_settings_item">
          <div className="appearance_settings_information">
            <h3>{t("settings.appearance.theme")}</h3>

            <p>{t("settings.appearance.themeDescription")}</p>
          </div>

          <button
            className="appearance_settings_button"
            type="button"
            onClick={handleTheme}
          >
            {theme === "dark"
              ? t("settings.appearance.dark")
              : t("settings.appearance.light")}
          </button>
        </div>

        <div className="appearance_settings_item">
          <div className="appearance_settings_information">
            <h3>{t("settings.appearance.language")}</h3>

            <p>{t("settings.appearance.languageDescription")}</p>
          </div>

          <button
            className="appearance_settings_button"
            type="button"
            onClick={handleLanguage}
          >
            {language === "en"
              ? t("settings.appearance.english")
              : t("settings.appearance.ukrainian")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default AppearanceSettings;

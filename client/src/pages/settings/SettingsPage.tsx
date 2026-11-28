import { useTranslation } from "react-i18next";

import AppearanceSettings from "./components/AppearanceSettings";
import NotificationSettings from "./components/NotificationSettings";
import PreferenceSettings from "./components/PreferenceSettings";
import SecuritySettings from "./components/SecuritySettings";

import "./SettingsPage.scss";
import { useEffect } from "react";
import { getSettings } from "../../store/settings/settingsThunk";
import { useAppDispatch } from "../../store/store";

const SettingsPage = () => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getSettings());
  }, [dispatch]);

  return (
    <section className="settings_page">
      <div className="settings_page_header">
        <h1>{t("settings.title")}</h1>

        <p>{t("settings.description")}</p>
      </div>

      <AppearanceSettings />

      <NotificationSettings />

      <SecuritySettings />

      <PreferenceSettings />
    </section>
  );
};

export default SettingsPage;

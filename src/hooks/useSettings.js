import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "app_settings";

const defaultSettings = {
  name: "",
  theme: "light",
  language: "uk",
  autoRefresh: false,
};

export function useSettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [status, setStatus] = useState("Idle");

  const debounceRef = useRef(null);

  // Завантаження при старті
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
      setSettings(defaultSettings);
    }
  }, []);

  // Debounce-збереження
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        setStatus("Saved");
      } catch {
        setStatus("Error saving");
      }
    }, 500);

    return () => clearTimeout(debounceRef.current);
  }, [settings]);

  // Синхронізація вкладок
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          setSettings(parsed);
        } catch {}
      }
    }

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Часткове оновлення
  function updateSetting(key, value) {
    setStatus("Saving...");
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  return { settings, updateSetting, status };
}

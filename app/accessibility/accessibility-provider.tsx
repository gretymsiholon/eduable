
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type AccessibilitySettings = {
  textSize: "small" | "default" | "large" | "extra-large";
  highContrast: boolean;
  dyslexiaFriendly: boolean;
  lineSpacing: "normal" | "relaxed" | "wide";
  focusMode: boolean;
  reduceMotion: boolean;
};

const defaultSettings: AccessibilitySettings = {
  textSize: "default",
  highContrast: false,
  dyslexiaFriendly: false,
  lineSpacing: "normal",
  focusMode: false,
  reduceMotion: false,
};

type AccessibilityContextType = {
  settings: AccessibilitySettings;
  updateSetting: <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => void;
  resetSettings: () => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
};

const AccessibilityContext =
  createContext<AccessibilityContextType | null>(null);

export function AccessibilityProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, setSettings] =
    useState<AccessibilitySettings>(defaultSettings);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("eduable-accessibility");

      if (saved) {
        const parsed = JSON.parse(saved);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch {
      localStorage.removeItem("eduable-accessibility");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      "eduable-accessibility",
      JSON.stringify(settings)
    );

    const root = document.documentElement;

    root.dataset.textSize = settings.textSize;
    root.dataset.highContrast = String(settings.highContrast);
    root.dataset.dyslexiaFriendly = String(settings.dyslexiaFriendly);
    root.dataset.lineSpacing = settings.lineSpacing;
    root.dataset.focusMode = String(settings.focusMode);
    root.dataset.reduceMotion = String(settings.reduceMotion);
  }, [settings, loaded]);

  function updateSetting<K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function resetSettings() {
    setSettings(defaultSettings);
  }

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;

    window.speechSynthesis.speak(utterance);
  }

  function stopSpeaking() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        updateSetting,
        resetSettings,
        speak,
        stopSpeaking,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);

  if (!context) {
    throw new Error(
      "useAccessibility must be used inside AccessibilityProvider"
    );
  }

  return context;
}

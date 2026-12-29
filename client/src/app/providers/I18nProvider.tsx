"use client";

import i18n, {syncI18nLanguage} from "@/lib/i18n/client";
import {LANGUAGE_COOKIE_KEY, SupportedLanguage} from "@/lib/i18n/settings";
import {I18nextProvider} from "react-i18next";
import {PropsWithChildren, useEffect} from "react";

interface Props extends PropsWithChildren {
  initialLanguage: SupportedLanguage;
}

export function I18nProvider({children, initialLanguage}: Props) {
  syncI18nLanguage(initialLanguage);

  useEffect(() => {
    const syncDocumentLanguage = (language: string) => {
      document.documentElement.lang = language;
      document.cookie = `${LANGUAGE_COOKIE_KEY}=${language}; path=/; max-age=31536000`;
    };

    syncDocumentLanguage(i18n.language);
    i18n.on("languageChanged", syncDocumentLanguage);

    return () => {
      i18n.off("languageChanged", syncDocumentLanguage);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

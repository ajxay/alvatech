"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { I18nextProvider } from "react-i18next";
import i18n, { STORAGE_KEY } from "@/lib/i18n";
import { getForcedLocaleForPath, getPathForLocale } from "@/data/blogs";

function resolveInitialLocale() {
  try {
    // A language-specific path outranks both the query and the stored choice,
    // so the content always matches the URL the visitor arrived on.
    const fromPath = getForcedLocaleForPath(window.location.pathname);
    if (fromPath) return { locale: fromPath, pinnedByPath: true };

    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (fromQuery === "sv" || fromQuery === "en") {
      return { locale: fromQuery, pinnedByPath: false };
    }

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "sv" || stored === "en") {
      return { locale: stored, pinnedByPath: false };
    }
  } catch {
    // ignore
  }
  return null;
}

export default function I18nProvider({ children }) {
  const router = useRouter();

  useEffect(() => {
    const resolved = resolveInitialLocale();
    const locale = resolved?.locale ?? null;

    if (locale && locale !== i18n.language) {
      void i18n.changeLanguage(locale);
    }

    // A path that pins its own language keeps a clean URL: no `?lang=` added.
    if (resolved?.pinnedByPath) return;

    if (locale === "en" || locale === "sv") {
      // Keep URL in sync even when language already matches.
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.get("lang") !== locale) {
          url.searchParams.set("lang", locale);
          window.history.replaceState({}, "", url);
        }
      } catch {
        // ignore
      }
    }
  }, []);

  // Posts that have a URL per language must not serve one language at the
  // other's address, so switching language moves the reader to the right URL.
  useEffect(() => {
    const onLanguageChanged = (locale) => {
      let target;
      try {
        target = getPathForLocale(window.location.pathname, locale);
      } catch {
        return;
      }
      if (!target) return;

      const url = new URL(window.location.href);
      url.pathname = target;
      if (locale === "sv") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", locale);
      }
      router.replace(`${url.pathname}${url.search}`);
    };

    i18n.on("languageChanged", onLanguageChanged);
    return () => i18n.off("languageChanged", onLanguageChanged);
  }, [router]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

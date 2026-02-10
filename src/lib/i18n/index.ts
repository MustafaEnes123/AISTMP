'use client';

import { useCallback } from 'react';
import { useAppStore, Language } from '@/stores/app-store';

// Import all translations
import en from './translations/en.json';
import tr from './translations/tr.json';
import fr from './translations/fr.json';
import it from './translations/it.json';
import de from './translations/de.json';
import es from './translations/es.json';

type TranslationKeys = typeof en;
type NestedKeyOf<ObjectType extends object> = {
    [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

export type TranslationKey = NestedKeyOf<TranslationKeys>;

const translations: Record<Language, TranslationKeys> = {
    en,
    tr,
    fr,
    it,
    de,
    es,
};

export const languageNames: Record<Language, string> = {
    en: 'English',
    tr: 'Türkçe',
    fr: 'Français',
    it: 'Italiano',
    de: 'Deutsch',
    es: 'Español',
};

function getNestedValue(obj: unknown, path: string): string {
    const keys = path.split('.');
    let result: unknown = obj;

    for (const key of keys) {
        if (result && typeof result === 'object' && key in result) {
            result = (result as Record<string, unknown>)[key];
        } else {
            return path; // Return the key if translation not found
        }
    }

    return typeof result === 'string' ? result : path;
}

export function useTranslation() {
    const language = useAppStore((state) => state.config.language);
    const setLanguage = useAppStore((state) => state.setLanguage);

    const t = useCallback(
        (key: string, params?: Record<string, string | number>): string => {
            const translation = getNestedValue(translations[language], key);

            if (params) {
                return Object.entries(params).reduce(
                    (acc, [paramKey, paramValue]) =>
                        acc.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue)),
                    translation
                );
            }

            return translation;
        },
        [language]
    );

    return {
        t,
        language,
        setLanguage,
        languages: Object.keys(translations) as Language[],
        languageNames,
    };
}

// Detect browser language preference
export function detectBrowserLanguage(): Language {
    if (typeof window === 'undefined') return 'en';

    const browserLang = navigator.language.split('-')[0];
    const supportedLanguages: Language[] = ['en', 'tr', 'fr', 'it', 'de', 'es'];

    return supportedLanguages.includes(browserLang as Language)
        ? (browserLang as Language)
        : 'en';
}

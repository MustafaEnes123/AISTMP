'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/stores/app-store';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const colorMode = useAppStore((state) => state.config.colorMode);
    const designTheme = useAppStore((state) => state.config.designTheme);

    useEffect(() => {
        const root = document.documentElement;

        // Apply design theme (sketch or swiss)
        root.setAttribute('data-theme', designTheme);

        // Apply color mode (light or dark)
        root.classList.remove('light', 'dark');

        if (colorMode === 'system') {
            const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            root.classList.add(systemDark ? 'dark' : 'light');

            // Listen for system theme changes
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const handleChange = (e: MediaQueryListEvent) => {
                root.classList.remove('light', 'dark');
                root.classList.add(e.matches ? 'dark' : 'light');
            };
            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        } else {
            root.classList.add(colorMode);
        }
    }, [colorMode, designTheme]);

    return <>{children}</>;
}

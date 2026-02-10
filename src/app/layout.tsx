import type { Metadata } from 'next';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

export const metadata: Metadata = {
    title: 'AISTMP - AI Supported Team Management Panel',
    description: 'A creative team management application with dual design systems - Sketch and Swiss',
    keywords: ['team management', 'project management', 'CRM', 'HR', 'inventory', 'swiss design', 'sketchbook'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" data-theme="sketch" suppressHydrationWarning>
            <head>
                {/* Fonts: Kalam + Patrick Hand for Sketch, Inter for Swiss */}
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=Kalam:wght@700&family=Patrick+Hand&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="antialiased">
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}

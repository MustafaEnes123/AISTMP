'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/stores/app-store';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface MainLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export function MainLayout({ children, title }: MainLayoutProps) {
    const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed);
    const config = useAppStore((state) => state.config);
    const workspace = useAppStore((state) => state.workspace);

    // Debug logging
    React.useEffect(() => {
        console.log('App State:', { config, workspace, sidebarCollapsed });
    }, [config, workspace, sidebarCollapsed]);

    const designTheme = config.designTheme;

    const isSwiss = designTheme === 'swiss';

    return (
        <div className="min-h-screen bg-theme-bg">
            <Sidebar />

            <motion.main
                initial={false}
                animate={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
                transition={{ duration: isSwiss ? 0 : 0.3, ease: 'easeInOut' }}
                className="min-h-screen flex flex-col"
            >
                <Header title={title} />

                <motion.div
                    initial={{ opacity: 0, y: isSwiss ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: isSwiss ? 0 : 0.2 }}
                    className="flex-1 p-6"
                >
                    {children}
                </motion.div>
            </motion.main>
        </div>
    );
}

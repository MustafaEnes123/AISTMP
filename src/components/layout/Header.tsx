'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Settings, ChevronRight, ChevronDown, Plus, Briefcase, User, Check, Pencil } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/app-store';

interface HeaderProps {
    title?: string;
}

export function Header({ title }: HeaderProps) {
    const { t } = useTranslation();
    const pathname = usePathname();
    const router = useRouter();
    const [showWorkspaceSwitcher, setShowWorkspaceSwitcher] = useState(false);

    const config = useAppStore((state) => state.config);
    const workspaces = useAppStore((state) => state.workspace.workspaces);
    const activeWorkspaceId = useAppStore((state) => state.workspace.activeWorkspaceId);
    const switchWorkspace = useAppStore((state) => state.switchWorkspace);
    const activeWorkspace = useAppStore((state) => state.getActiveWorkspace());

    const isSwiss = config.designTheme === 'swiss';

    // Generate breadcrumbs from pathname
    const pathParts = pathname.split('/').filter(Boolean);
    const breadcrumbs = pathParts.map((part, index) => ({
        label: part.charAt(0).toUpperCase() + part.slice(1),
        href: '/' + pathParts.slice(0, index + 1).join('/'),
    }));

    const handleSwitchWorkspace = (id: string) => {
        switchWorkspace(id);
        setShowWorkspaceSwitcher(false);
    };

    return (
        <header className={`h-16 flex items-center justify-between px-6 ${isSwiss
            ? 'bg-theme-bg border-b-2 border-theme-border'
            : 'bg-theme-bg border-b-2 border-dashed border-theme-border/30'
            }`}>
            {/* Left Section: Workspace Switcher + Breadcrumbs */}
            <div className="flex items-center gap-4">
                {/* Workspace Switcher */}
                {activeWorkspace && (
                    <div className="relative">
                        <button
                            onClick={() => setShowWorkspaceSwitcher(!showWorkspaceSwitcher)}
                            className={`flex items-center gap-2 px-3 py-1.5 border-2 transition-all ${isSwiss
                                ? 'border-black hover:bg-swiss-red hover:text-white hover:border-swiss-red'
                                : 'border-pencil/50 hover:border-pencil bg-theme-bg-secondary rounded-wobbly-sm'
                                }`}
                            style={{ transition: isSwiss ? 'none' : undefined }}
                        >
                            {activeWorkspace.type === 'business' ? (
                                <Briefcase size={16} className={isSwiss ? '' : 'text-ballpoint-blue'} />
                            ) : (
                                <User size={16} className={isSwiss ? '' : 'text-ballpoint-blue'} />
                            )}
                            <span className={`font-semibold ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider' : 'font-body'}`}>
                                {isSwiss ? activeWorkspace.name.toUpperCase() : activeWorkspace.name}
                            </span>
                            <ChevronDown size={14} />
                        </button>

                        <AnimatePresence>
                            {showWorkspaceSwitcher && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className={`absolute top-full left-0 mt-2 w-64 border-2 z-50 ${isSwiss
                                        ? 'border-black bg-white'
                                        : 'border-pencil bg-theme-bg-secondary rounded-wobbly shadow-sketch'
                                        }`}
                                >
                                    <div className={`px-3 py-2 border-b ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'
                                        }`}>
                                        <span className={`text-sm opacity-60 ${isSwiss ? 'font-swiss uppercase tracking-wider text-xs' : 'font-body'
                                            }`}>
                                            {isSwiss ? 'WORKSPACES' : 'Switch Workspace'}
                                        </span>
                                    </div>

                                    <div className="max-h-48 overflow-y-auto">
                                        {(workspaces ?? []).map((ws) => (
                                            <button
                                                key={ws.id}
                                                onClick={() => handleSwitchWorkspace(ws.id)}
                                                className={`w-full flex items-center justify-between px-3 py-2.5 transition-all ${isSwiss
                                                    ? ws.id === activeWorkspaceId
                                                        ? 'bg-swiss-red text-white'
                                                        : 'hover:bg-swiss-red hover:text-white'
                                                    : ws.id === activeWorkspaceId
                                                        ? 'bg-postit-yellow'
                                                        : 'hover:bg-pencil/5'
                                                    }`}
                                                style={{ transition: isSwiss ? 'none' : undefined }}
                                            >
                                                <div className="flex items-center gap-2">
                                                    {ws.type === 'business' ? (
                                                        <Briefcase size={14} />
                                                    ) : (
                                                        <User size={14} />
                                                    )}
                                                    <span className={isSwiss ? 'font-swiss uppercase text-sm tracking-wider' : 'font-body'}>
                                                        {isSwiss ? ws.name.toUpperCase() : ws.name}
                                                    </span>
                                                </div>
                                                {ws.id === activeWorkspaceId && <Check size={14} />}
                                            </button>
                                        ))}
                                    </div>

                                    {workspaces.length < 10 && (
                                        <div className={`px-3 py-2 border-t ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'
                                            }`}>
                                            <button
                                                onClick={() => {
                                                    setShowWorkspaceSwitcher(false);
                                                    router.push('/setup');
                                                }}
                                                className={`w-full flex items-center gap-2 px-2 py-2 transition-all ${isSwiss
                                                    ? 'hover:text-swiss-red font-swiss uppercase text-sm tracking-wider'
                                                    : 'hover:bg-pencil/5 font-body rounded-wobbly-sm'
                                                    }`}
                                                style={{ transition: isSwiss ? 'none' : undefined }}
                                            >
                                                <Plus size={14} />
                                                {isSwiss ? 'NEW WORKSPACE' : 'Create New Workspace'}
                                            </button>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {/* Divider */}
                <div className={`h-6 w-px ${isSwiss ? 'bg-black' : 'bg-pencil/30'}`} />

                {/* Breadcrumbs */}
                <div className="flex items-center gap-2">
                    <Link
                        href="/dashboard"
                        className={`transition-colors ${isSwiss
                            ? 'font-swiss uppercase text-sm tracking-wider opacity-60 hover:opacity-100'
                            : 'font-body text-lg opacity-60 hover:opacity-100'
                            }`}
                    >
                        {isSwiss ? 'HOME' : 'Home'}
                    </Link>
                    {breadcrumbs.map((crumb, i) => (
                        <React.Fragment key={crumb.href}>
                            <ChevronRight size={16} className="opacity-40" strokeWidth={isSwiss ? 2 : 2.5} />
                            <Link
                                href={crumb.href}
                                className={`transition-colors ${i === breadcrumbs.length - 1
                                    ? isSwiss
                                        ? 'font-swiss font-bold uppercase text-sm tracking-wider'
                                        : 'font-body text-lg font-bold marker-highlight'
                                    : isSwiss
                                        ? 'font-swiss uppercase text-sm tracking-wider opacity-60 hover:opacity-100'
                                        : 'font-body text-lg opacity-60 hover:opacity-100'
                                    }`}
                            >
                                {isSwiss ? crumb.label.toUpperCase() : crumb.label}
                            </Link>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative hidden md:block">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" strokeWidth={isSwiss ? 2 : 2.5} />
                    <input
                        type="text"
                        placeholder={isSwiss ? 'SEARCH...' : t('common.search')}
                        className={`w-56 h-10 pl-10 pr-4 border-2 outline-none transition-all ${isSwiss
                            ? 'border-black bg-white focus:border-swiss-red font-swiss uppercase text-sm tracking-wider placeholder:opacity-40'
                            : 'border-pencil bg-theme-bg-secondary rounded-wobbly-sm font-body text-lg placeholder:opacity-40 focus:border-ballpoint-blue focus:shadow-sketch-blue'
                            }`}
                    />
                </div>

                {/* Settings */}
                <Link href="/settings">
                    <motion.div
                        whileHover={isSwiss ? {} : { rotate: 90 }}
                        transition={{ duration: isSwiss ? 0 : 0.3 }}
                        className={`w-10 h-10 flex items-center justify-center border-2 cursor-pointer transition-all ${isSwiss
                            ? 'border-black bg-white hover:bg-swiss-red hover:text-white hover:border-swiss-red'
                            : 'border-pencil bg-theme-bg-secondary rounded-wobbly-sm shadow-sketch-sm hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5'
                            }`}
                        style={{ transition: isSwiss ? 'none' : undefined }}
                    >
                        <Settings size={20} strokeWidth={isSwiss ? 2 : 2.5} />
                    </motion.div>
                </Link>

                {/* User Avatar / Theme Indicator */}
                <motion.div
                    whileHover={isSwiss ? {} : { rotate: [-2, 2, 0] }}
                    className={`w-10 h-10 flex items-center justify-center border-2 cursor-pointer ${isSwiss
                        ? 'border-black bg-swiss-red'
                        : 'border-pencil bg-marker-pink rounded-wobbly-sm shadow-sketch-sm'
                        }`}
                >
                    {isSwiss ? (
                        <Briefcase size={18} className="text-white" strokeWidth={2} />
                    ) : (
                        <Pencil size={18} strokeWidth={2.5} />
                    )}
                </motion.div>
            </div>

            {/* Click outside to close */}
            {showWorkspaceSwitcher && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowWorkspaceSwitcher(false)}
                />
            )}
        </header>
    );
}

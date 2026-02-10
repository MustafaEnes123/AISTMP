'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    CheckSquare,
    Users,
    Building2,
    Package,
    FolderKanban,
    ShoppingCart,
    Calculator,
    Headphones,
    BarChart3,
    FolderOpen,
    Calendar,
    StickyNote,
    MessageCircle,
    Contact,
    Megaphone,
    Code2,
    Settings,
    ChevronLeft,
    ChevronRight,
    Globe,
    Pencil,
    Briefcase,
} from 'lucide-react';
import { useAppStore, INDIVIDUAL_TOOLS, BUSINESS_TOOLS } from '@/stores/app-store';
import { useTranslation, languageNames } from '@/lib/i18n';

interface NavItem {
    id: string;
    icon: React.ElementType;
    href: string;
    labelKey: string;
}

const allNavItems: NavItem[] = [
    { id: 'dashboard', icon: LayoutDashboard, href: '/dashboard', labelKey: 'sidebar.dashboard' },
    { id: 'tasks', icon: CheckSquare, href: '/tasks', labelKey: 'sidebar.tasks' },
    { id: 'hr', icon: Users, href: '/hr', labelKey: 'sidebar.hr' },
    { id: 'crm', icon: Building2, href: '/crm', labelKey: 'sidebar.crm' },
    { id: 'inventory', icon: Package, href: '/inventory', labelKey: 'sidebar.inventory' },
    { id: 'projects', icon: FolderKanban, href: '/projects', labelKey: 'sidebar.projects' },
    { id: 'sales', icon: ShoppingCart, href: '/sales', labelKey: 'sidebar.sales' },
    { id: 'accounting', icon: Calculator, href: '/accounting', labelKey: 'sidebar.accounting' },
    { id: 'support', icon: Headphones, href: '/support', labelKey: 'sidebar.support' },
    { id: 'analytics', icon: BarChart3, href: '/analytics', labelKey: 'sidebar.analytics' },
    { id: 'files', icon: FolderOpen, href: '/files', labelKey: 'sidebar.files' },
    { id: 'calendar', icon: Calendar, href: '/calendar', labelKey: 'sidebar.calendar' },
    { id: 'notes', icon: StickyNote, href: '/notes', labelKey: 'sidebar.notes' },
    { id: 'chat', icon: MessageCircle, href: '/chat', labelKey: 'sidebar.chat' },
    { id: 'contacts', icon: Contact, href: '/contacts', labelKey: 'sidebar.contacts' },
    { id: 'marketing', icon: Megaphone, href: '/marketing', labelKey: 'sidebar.marketing' },
    { id: 'devtools', icon: Code2, href: '/devtools', labelKey: 'sidebar.devtools' },
    { id: 'settings', icon: Settings, href: '/settings', labelKey: 'sidebar.settings' },
];

export function Sidebar() {
    const pathname = usePathname();
    const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed);
    const toggleSidebar = useAppStore((state) => state.toggleSidebar);
    const designTheme = useAppStore((state) => state.config.designTheme);
    const activeWorkspace = useAppStore((state) => state.getActiveWorkspace());
    const { t, language, setLanguage, languages } = useTranslation();
    const [showLanguages, setShowLanguages] = React.useState(false);

    // Filter nav items based on workspace type
    const allowedTools = activeWorkspace?.type === 'business'
        ? BUSINESS_TOOLS
        : INDIVIDUAL_TOOLS;

    const navItems = allNavItems.filter(item =>
        allowedTools.includes(item.id as any)
    );

    const isSwiss = designTheme === 'swiss';

    // Theme-specific styles
    const sidebarStyles = isSwiss
        ? 'fixed left-0 top-0 h-screen bg-theme-bg border-r-2 border-theme-border z-40 flex flex-col'
        : 'fixed left-0 top-0 h-screen bg-theme-bg border-r-2 border-dashed border-theme-border z-40 flex flex-col';

    const logoStyles = isSwiss
        ? 'w-10 h-10 bg-swiss-red border-2 border-black flex items-center justify-center flex-shrink-0'
        : 'w-10 h-10 bg-correction-red border-2 border-pencil rounded-wobbly-sm shadow-sketch-sm flex items-center justify-center flex-shrink-0';

    return (
        <motion.aside
            initial={false}
            animate={{ width: sidebarCollapsed ? 72 : 260 }}
            transition={{ duration: isSwiss ? 0 : 0.3, ease: 'easeInOut' }}
            className={sidebarStyles}
            style={isSwiss ? {} : { borderRadius: '0 255px 15px 0 / 0 15px 225px 0' }}
        >
            {/* Header */}
            <div className={`h-16 flex items-center px-4 gap-3 border-b-2 ${isSwiss ? 'border-theme-border' : 'border-dashed border-theme-border/50'}`}>
                <motion.div
                    whileHover={isSwiss ? {} : { rotate: [-5, 5, 0] }}
                    className={logoStyles}
                >
                    {isSwiss ? (
                        <Briefcase size={20} className="text-white" strokeWidth={2} />
                    ) : (
                        <Pencil size={20} className="text-white" strokeWidth={2.5} />
                    )}
                </motion.div>
                <AnimatePresence>
                    {!sidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: isSwiss ? 0 : 0.2 }}
                            className="overflow-hidden"
                        >
                            <h1 className={`text-xl whitespace-nowrap ${isSwiss ? 'font-swiss font-black uppercase tracking-tight' : 'font-heading'}`}>
                                AISTMP
                            </h1>
                            <p className={`text-sm whitespace-nowrap opacity-60 ${isSwiss ? 'font-swiss uppercase tracking-wider text-xs' : 'font-body'}`}>
                                {isSwiss ? 'SWISS EDITION' : 'Sketch Edition ✏️'}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-2 px-2">
                <ul className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                        const Icon = item.icon;

                        const itemStyles = isSwiss
                            ? isActive
                                ? 'relative flex items-center gap-3 px-3 py-2.5 bg-swiss-red text-white border-2 border-black'
                                : 'relative flex items-center gap-3 px-3 py-2.5 hover:bg-swiss-red hover:text-white border-2 border-transparent hover:border-black'
                            : isActive
                                ? 'relative flex items-center gap-3 px-3 py-2.5 rounded-wobbly-sm bg-theme-bg-accent border-2 border-theme-border shadow-sketch-sm'
                                : 'relative flex items-center gap-3 px-3 py-2.5 rounded-wobbly-sm hover:bg-theme-border/5';

                        return (
                            <li key={item.id}>
                                <Link href={item.href} className="block">
                                    <motion.div
                                        whileHover={isSwiss ? {} : { x: 4, rotate: 0.5 }}
                                        className={`transition-all ${itemStyles}`}
                                        style={{ transition: isSwiss ? 'none' : undefined }}
                                    >
                                        <Icon size={20} className="flex-shrink-0" strokeWidth={isSwiss ? 2 : 2.5} />
                                        <AnimatePresence>
                                            {!sidebarCollapsed && (
                                                <motion.span
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    transition={{ duration: isSwiss ? 0 : 0.2 }}
                                                    className={`whitespace-nowrap ${isSwiss
                                                            ? 'font-swiss uppercase text-sm font-semibold tracking-wider'
                                                            : `font-body text-lg ${isActive ? 'font-bold' : ''}`
                                                        }`}
                                                >
                                                    {t(item.labelKey)}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer */}
            <div className={`p-2 border-t-2 ${isSwiss ? 'border-theme-border' : 'border-dashed border-theme-border/50'} space-y-1`}>
                {/* Language Switcher */}
                <div className="relative">
                    <motion.button
                        whileHover={isSwiss ? {} : { x: 2 }}
                        onClick={() => setShowLanguages(!showLanguages)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 ${isSwiss
                                ? 'hover:bg-swiss-red hover:text-white border-2 border-transparent hover:border-black'
                                : 'rounded-wobbly-sm hover:bg-theme-border/5'
                            } transition-colors`}
                        style={{ transition: isSwiss ? 'none' : undefined }}
                    >
                        <Globe size={20} className="flex-shrink-0" strokeWidth={isSwiss ? 2 : 2.5} />
                        <AnimatePresence>
                            {!sidebarCollapsed && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className={isSwiss ? 'font-swiss uppercase text-sm font-semibold tracking-wider' : 'font-body text-lg'}
                                >
                                    {languageNames[language]}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>

                    <AnimatePresence>
                        {showLanguages && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, rotate: isSwiss ? 0 : -1 }}
                                animate={{ opacity: 1, y: 0, rotate: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className={`absolute bottom-full left-2 right-2 mb-1 bg-theme-bg-secondary border-2 border-theme-border overflow-hidden ${isSwiss ? '' : 'rounded-wobbly shadow-sketch'
                                    }`}
                            >
                                {languages.map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => {
                                            setLanguage(lang);
                                            setShowLanguages(false);
                                        }}
                                        className={`w-full px-4 py-2.5 text-left transition-colors ${isSwiss
                                                ? `font-swiss uppercase text-sm font-semibold tracking-wider ${lang === language ? 'bg-swiss-red text-white' : 'hover:bg-swiss-red hover:text-white'
                                                }`
                                                : `font-body text-lg ${lang === language ? 'bg-theme-bg-accent font-bold' : 'hover:bg-theme-border/5'
                                                }`
                                            }`}
                                        style={{ transition: isSwiss ? 'none' : undefined }}
                                    >
                                        {languageNames[lang]}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Collapse Toggle */}
                <motion.button
                    whileHover={isSwiss ? {} : { x: 2 }}
                    onClick={toggleSidebar}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 ${isSwiss
                            ? 'hover:bg-swiss-red hover:text-white border-2 border-transparent hover:border-black'
                            : 'rounded-wobbly-sm hover:bg-theme-border/5'
                        } transition-colors`}
                    title={sidebarCollapsed ? t('sidebar.expand') : t('sidebar.collapse')}
                    style={{ transition: isSwiss ? 'none' : undefined }}
                >
                    {sidebarCollapsed ? (
                        <ChevronRight size={20} className="flex-shrink-0" strokeWidth={isSwiss ? 2 : 2.5} />
                    ) : (
                        <>
                            <ChevronLeft size={20} className="flex-shrink-0" strokeWidth={isSwiss ? 2 : 2.5} />
                            <span className={isSwiss ? 'font-swiss uppercase text-sm font-semibold tracking-wider' : 'font-body text-lg'}>
                                {t('sidebar.collapse')}
                            </span>
                        </>
                    )}
                </motion.button>
            </div>
        </motion.aside>
    );
}

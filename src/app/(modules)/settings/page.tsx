'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sun, Moon, Monitor, Globe, FolderOpen, Key, Check, Pencil, Briefcase,
    AlertTriangle, Trash2, X
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, StickyNote } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTranslation, languageNames } from '@/lib/i18n';
import { useAppStore, ColorMode, DesignTheme } from '@/stores/app-store';

const colorModes: { value: ColorMode; icon: React.ElementType; label: string }[] = [
    { value: 'light', icon: Sun, label: 'Light ☀️' },
    { value: 'dark', icon: Moon, label: 'Dark 🌙' },
    { value: 'system', icon: Monitor, label: 'System 💻' },
];

const designThemes: { value: DesignTheme; icon: React.ElementType; label: string; description: string }[] = [
    { value: 'sketch', icon: Pencil, label: 'Sketch', description: 'Handwritten, playful, creative' },
    { value: 'swiss', icon: Briefcase, label: 'Swiss', description: 'Minimal, precise, brutalist' },
];

export default function SettingsPage() {
    const { t, language, setLanguage, languages } = useTranslation();
    const config = useAppStore((state) => state.config);
    const setColorMode = useAppStore((state) => state.setColorMode);
    const setDesignTheme = useAppStore((state) => state.setDesignTheme);
    const setApiKey = useAppStore((state) => state.setApiKey);
    const hardReset = useAppStore((state) => state.hardReset);
    const activeWorkspace = useAppStore((state) => state.getActiveWorkspace());

    const [localApiKey, setLocalApiKey] = useState(config.apiKey || '');
    const [saved, setSaved] = useState(false);
    const [showResetModal, setShowResetModal] = useState(false);
    const [resetConfirmText, setResetConfirmText] = useState('');

    const isSwiss = config.designTheme === 'swiss';

    const handleSaveApiKey = () => {
        setApiKey(localApiKey);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleHardReset = () => {
        if (resetConfirmText === 'DELETE ALL DATA') {
            hardReset();
        }
    };

    const cardVariant = isSwiss ? 'plain' : 'sketch';

    return (
        <MainLayout title={t('sidebar.settings')}>
            <h1 className={`text-3xl mb-6 ${isSwiss ? 'font-swiss font-black uppercase tracking-tight' : 'font-heading'}`}>
                {isSwiss ? 'SETTINGS' : `${t('settings.title')} ⚙️`}
            </h1>

            <div className="max-w-2xl space-y-6">
                {/* Design Theme */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Card variant={cardVariant}>
                        <div className={`p-4 border-b-2 ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'}`}>
                            <h2 className={`text-xl ${isSwiss ? 'font-swiss font-bold uppercase tracking-tight' : 'font-heading'}`}>
                                {isSwiss ? 'DESIGN SYSTEM' : 'Design System ✨'}
                            </h2>
                        </div>
                        <CardContent>
                            <p className={`mb-4 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider opacity-60' : 'font-body text-lg opacity-70'}`}>
                                {isSwiss ? 'CHOOSE YOUR VISUAL STYLE' : 'Choose your visual style'}
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {designThemes.map(({ value, icon: Icon, label, description }) => (
                                    <motion.button
                                        key={value}
                                        whileHover={isSwiss ? {} : { rotate: [-1, 1, 0] }}
                                        onClick={() => setDesignTheme(value)}
                                        className={`flex flex-col items-center gap-2 p-4 border-2 transition-all ${isSwiss
                                                ? config.designTheme === value
                                                    ? 'border-swiss-red bg-[#F2F2F2]'
                                                    : 'border-black hover:bg-swiss-red hover:text-white hover:border-swiss-red'
                                                : config.designTheme === value
                                                    ? 'border-pencil bg-postit-yellow shadow-sketch-sm rounded-wobbly-sm'
                                                    : 'border-pencil/30 hover:border-pencil hover:bg-pencil/5 rounded-wobbly-sm'
                                            }`}
                                        style={{ transition: isSwiss ? 'none' : undefined }}
                                    >
                                        <div className={`w-12 h-12 flex items-center justify-center border-2 ${value === 'swiss'
                                                ? 'border-black bg-swiss-red'
                                                : 'border-pencil bg-correction-red rounded-full shadow-sketch-sm'
                                            }`}>
                                            <Icon size={24} className="text-white" strokeWidth={2} />
                                        </div>
                                        <span className={value === 'swiss' ? 'font-swiss font-bold uppercase tracking-tight' : 'font-heading text-lg'}>
                                            {label}
                                        </span>
                                        <span className={`text-sm opacity-60 ${value === 'swiss' ? 'font-swiss uppercase tracking-wider text-xs' : 'font-body'}`}>
                                            {description}
                                        </span>
                                    </motion.button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Color Mode */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <Card variant={cardVariant}>
                        <div className={`p-4 border-b-2 ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'}`}>
                            <h2 className={`text-xl ${isSwiss ? 'font-swiss font-bold uppercase tracking-tight' : 'font-heading'}`}>
                                {isSwiss ? 'APPEARANCE' : t('settings.appearance')}
                            </h2>
                        </div>
                        <CardContent>
                            <p className={`mb-4 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider opacity-60' : 'font-body text-lg opacity-70'}`}>
                                {isSwiss ? 'LIGHT OR DARK MODE' : t('settings.themeDescription')}
                            </p>
                            <div className="grid grid-cols-3 gap-3">
                                {colorModes.map(({ value, icon: Icon, label }) => (
                                    <motion.button
                                        key={value}
                                        whileHover={isSwiss ? {} : { rotate: [-1, 1, 0] }}
                                        onClick={() => setColorMode(value)}
                                        className={`flex flex-col items-center gap-2 p-4 border-2 transition-all ${isSwiss
                                                ? config.colorMode === value
                                                    ? 'border-swiss-red bg-[#F2F2F2]'
                                                    : 'border-black hover:bg-swiss-red hover:text-white hover:border-swiss-red'
                                                : config.colorMode === value
                                                    ? 'border-pencil bg-postit-yellow shadow-sketch-sm rounded-wobbly-sm'
                                                    : 'border-pencil/30 hover:border-pencil hover:bg-pencil/5 rounded-wobbly-sm'
                                            }`}
                                        style={{ transition: isSwiss ? 'none' : undefined }}
                                    >
                                        <Icon size={28} strokeWidth={isSwiss ? 2 : 2.5} />
                                        <span className={isSwiss ? 'font-swiss text-sm font-semibold uppercase tracking-wider' : 'font-body text-lg'}>
                                            {isSwiss ? label.split(' ')[0].toUpperCase() : label}
                                        </span>
                                    </motion.button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Language */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <Card variant={cardVariant}>
                        <div className={`p-4 border-b-2 ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'}`}>
                            <h2 className={`text-xl flex items-center gap-2 ${isSwiss ? 'font-swiss font-bold uppercase tracking-tight' : 'font-heading'}`}>
                                <Globe size={20} strokeWidth={isSwiss ? 2 : 2.5} />
                                {isSwiss ? 'LANGUAGE' : t('settings.language')}
                            </h2>
                        </div>
                        <CardContent>
                            <p className={`mb-4 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider opacity-60' : 'font-body text-lg opacity-70'}`}>
                                {isSwiss ? 'SELECT YOUR PREFERRED LANGUAGE' : t('settings.languageDescription')}
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {languages.map((lang) => (
                                    <motion.button
                                        key={lang}
                                        whileHover={isSwiss ? {} : { x: 2 }}
                                        onClick={() => setLanguage(lang)}
                                        className={`flex items-center justify-between px-4 py-3 border-2 transition-all ${isSwiss
                                                ? language === lang
                                                    ? 'border-swiss-red bg-[#F2F2F2]'
                                                    : 'border-black hover:bg-swiss-red hover:text-white hover:border-swiss-red'
                                                : language === lang
                                                    ? 'border-pencil bg-postit-yellow shadow-sketch-sm rounded-wobbly-sm'
                                                    : 'border-pencil/30 hover:border-pencil rounded-wobbly-sm'
                                            }`}
                                        style={{ transition: isSwiss ? 'none' : undefined }}
                                    >
                                        <span className={isSwiss ? 'font-swiss text-sm font-semibold uppercase tracking-wider' : 'font-body text-lg'}>
                                            {languageNames[lang]}
                                        </span>
                                        {language === lang && <Check size={18} strokeWidth={isSwiss ? 2 : 2.5} />}
                                    </motion.button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Data Folder */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                    <Card variant={cardVariant}>
                        <div className={`p-4 border-b-2 ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'}`}>
                            <h2 className={`text-xl flex items-center gap-2 ${isSwiss ? 'font-swiss font-bold uppercase tracking-tight' : 'font-heading'}`}>
                                <FolderOpen size={20} strokeWidth={isSwiss ? 2 : 2.5} />
                                {isSwiss ? 'DATA LOCATION' : t('settings.dataFolder')}
                            </h2>
                        </div>
                        <CardContent>
                            <p className={`mb-4 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider opacity-60' : 'font-body text-lg opacity-70'}`}>
                                {isSwiss ? 'WHERE YOUR DATA IS STORED' : t('settings.dataFolderDescription')}
                            </p>
                            <div className="flex gap-2">
                                <Input value={config.dataFolderPath} readOnly className="flex-1" />
                                <Button variant="default">{isSwiss ? 'CHANGE' : t('common.change')}</Button>
                            </div>
                            {activeWorkspace && (
                                <div className={`mt-4 p-3 border-2 ${isSwiss ? 'border-black bg-[#F2F2F2]' : 'border-pencil/30 bg-pencil/5 rounded-lg'}`}>
                                    <p className={`text-sm ${isSwiss ? 'font-swiss uppercase tracking-wider' : 'font-body'}`}>
                                        <span className="opacity-60">Active Workspace:</span>{' '}
                                        <span className="font-bold">{activeWorkspace.name}</span>{' '}
                                        <span className="opacity-60">({activeWorkspace.type})</span>
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* API Key */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <Card variant={cardVariant}>
                        <div className={`p-4 border-b-2 ${isSwiss ? 'border-black' : 'border-dashed border-pencil/30'}`}>
                            <h2 className={`text-xl flex items-center gap-2 ${isSwiss ? 'font-swiss font-bold uppercase tracking-tight' : 'font-heading'}`}>
                                <Key size={20} strokeWidth={isSwiss ? 2 : 2.5} />
                                {isSwiss ? 'API KEY' : t('settings.apiKey')}
                            </h2>
                        </div>
                        <CardContent>
                            <p className={`mb-4 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider opacity-60' : 'font-body text-lg opacity-70'}`}>
                                {isSwiss ? 'CONFIGURE YOUR AI API KEY' : t('settings.apiKeyDescription')}
                            </p>
                            <div className="flex gap-2">
                                <Input
                                    type="password"
                                    value={localApiKey}
                                    onChange={(e) => setLocalApiKey(e.target.value)}
                                    placeholder="sk-..."
                                    className="flex-1"
                                />
                                <Button
                                    variant="primary"
                                    onClick={handleSaveApiKey}
                                    icon={saved ? <Check size={16} strokeWidth={2.5} /> : undefined}
                                >
                                    {saved ? (isSwiss ? 'SAVED' : t('common.saved')) : (isSwiss ? 'SAVE' : t('common.save'))}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Danger Zone */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                    <Card variant={cardVariant}>
                        <div className={`p-4 border-b-2 ${isSwiss ? 'border-swiss-red bg-swiss-red/10' : 'border-dashed border-correction-red/50 bg-correction-red/10'}`}>
                            <h2 className={`text-xl flex items-center gap-2 ${isSwiss
                                    ? 'font-swiss font-bold uppercase tracking-tight text-swiss-red'
                                    : 'font-heading text-correction-red'
                                }`}>
                                <AlertTriangle size={20} strokeWidth={isSwiss ? 2 : 2.5} />
                                {isSwiss ? 'DANGER ZONE' : 'Danger Zone ⚠️'}
                            </h2>
                        </div>
                        <CardContent>
                            <p className={`mb-4 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider opacity-60' : 'font-body text-lg opacity-70'}`}>
                                {isSwiss
                                    ? 'DESTRUCTIVE ACTIONS. PROCEED WITH CAUTION.'
                                    : 'These actions are destructive and cannot be undone.'}
                            </p>
                            <button
                                onClick={() => setShowResetModal(true)}
                                className={`w-full flex items-center justify-center gap-2 px-4 py-3 border-2 transition-all ${isSwiss
                                        ? 'border-swiss-red text-swiss-red hover:bg-swiss-red hover:text-white font-swiss font-bold uppercase tracking-wider'
                                        : 'border-correction-red text-correction-red hover:bg-correction-red hover:text-white font-body text-lg rounded-wobbly-sm'
                                    }`}
                                style={{ transition: isSwiss ? 'none' : undefined }}
                            >
                                <Trash2 size={18} />
                                {isSwiss ? 'DELETE ALL DATA & RESET APP' : 'Delete All Data & Reset App'}
                            </button>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* About */}
                <motion.div initial={{ opacity: 0, rotate: isSwiss ? 0 : 1 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                    {isSwiss ? (
                        <div className="p-6 border-4 border-black bg-[#F2F2F2] text-center">
                            <div className="w-16 h-16 bg-swiss-red border-2 border-black flex items-center justify-center mx-auto mb-4">
                                <Briefcase size={28} className="text-white" />
                            </div>
                            <h3 className="font-swiss font-black text-2xl uppercase tracking-tight mb-1">AISTMP</h3>
                            <p className="font-swiss text-sm uppercase tracking-wider opacity-60">AI SUPPORTED TEAM MANAGEMENT PANEL</p>
                            <p className="font-swiss text-xs uppercase tracking-wider opacity-40 mt-2">SWISS EDITION v3.0</p>
                        </div>
                    ) : (
                        <StickyNote color="blue" rotate={1} className="p-6 text-center">
                            <motion.div
                                whileHover={{ rotate: [-5, 5, 0] }}
                                className="w-16 h-16 rounded-wobbly bg-correction-red border-2 border-pencil shadow-sketch flex items-center justify-center mx-auto mb-4"
                            >
                                <Pencil size={28} className="text-white" strokeWidth={2.5} />
                            </motion.div>
                            <h3 className="font-heading text-2xl mb-1">AISTMP</h3>
                            <p className="font-body text-lg opacity-70">{t('common.appFullName')}</p>
                            <p className="font-body text-sm opacity-50 mt-2">Sketch Edition ✏️ v3.0</p>
                        </StickyNote>
                    )}
                </motion.div>
            </div>

            {/* Hard Reset Modal */}
            <AnimatePresence>
                {showResetModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowResetModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className={`w-full max-w-md p-6 ${isSwiss
                                    ? 'bg-white border-4 border-swiss-red'
                                    : 'bg-white border-2 border-correction-red shadow-sketch-red rounded-wobbly'
                                }`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h2 className={`text-xl flex items-center gap-2 ${isSwiss
                                        ? 'font-swiss font-bold uppercase tracking-tight text-swiss-red'
                                        : 'font-heading text-correction-red'
                                    }`}>
                                    <AlertTriangle size={24} />
                                    {isSwiss ? 'WARNING' : 'Are you sure? ⚠️'}
                                </h2>
                                <button onClick={() => setShowResetModal(false)} className="p-1 hover:opacity-70">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className={`p-4 mb-4 ${isSwiss ? 'bg-swiss-red/10 border-2 border-swiss-red' : 'bg-correction-red/10 border-2 border-correction-red/30 rounded-lg'
                                }`}>
                                <p className={isSwiss ? 'font-swiss uppercase text-sm tracking-wider' : 'font-body text-lg'}>
                                    {isSwiss
                                        ? 'THIS WILL PERMANENTLY DELETE ALL YOUR DATA, WORKSPACES, AND SETTINGS. THIS ACTION CANNOT BE UNDONE.'
                                        : 'This will permanently delete all your data, workspaces, and settings. This action cannot be undone.'}
                                </p>
                            </div>

                            <div className="mb-4">
                                <label className={`block mb-2 ${isSwiss ? 'font-swiss uppercase text-sm tracking-wider' : 'font-body'}`}>
                                    {isSwiss ? 'TYPE "DELETE ALL DATA" TO CONFIRM:' : 'Type "DELETE ALL DATA" to confirm:'}
                                </label>
                                <input
                                    type="text"
                                    value={resetConfirmText}
                                    onChange={(e) => setResetConfirmText(e.target.value)}
                                    className={`w-full p-3 border-2 ${isSwiss
                                            ? 'border-black focus:border-swiss-red font-mono'
                                            : 'border-pencil focus:border-correction-red rounded-lg'
                                        } outline-none`}
                                    placeholder="DELETE ALL DATA"
                                />
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => setShowResetModal(false)}
                                    className={`flex-1 px-4 py-3 border-2 ${isSwiss
                                            ? 'border-black bg-white hover:bg-[#F2F2F2] font-swiss font-bold uppercase tracking-wider'
                                            : 'border-pencil bg-white hover:bg-pencil/5 font-body text-lg rounded-wobbly-sm'
                                        }`}
                                >
                                    {isSwiss ? 'CANCEL' : 'Cancel'}
                                </button>
                                <button
                                    onClick={handleHardReset}
                                    disabled={resetConfirmText !== 'DELETE ALL DATA'}
                                    className={`flex-1 px-4 py-3 border-2 transition-all ${resetConfirmText === 'DELETE ALL DATA'
                                            ? isSwiss
                                                ? 'border-swiss-red bg-swiss-red text-white hover:bg-black font-swiss font-bold uppercase tracking-wider'
                                                : 'border-correction-red bg-correction-red text-white hover:shadow-none font-body text-lg rounded-wobbly-sm'
                                            : 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed font-body text-lg rounded-wobbly-sm'
                                        }`}
                                    style={{ transition: isSwiss ? 'none' : undefined }}
                                >
                                    {isSwiss ? 'DELETE EVERYTHING' : 'Delete Everything'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </MainLayout>
    );
}

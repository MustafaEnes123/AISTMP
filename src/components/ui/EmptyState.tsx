'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { Button } from './Button';

interface EmptyStateProps {
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    icon?: React.ReactNode;
    size?: 'sm' | 'md' | 'lg';
}

// Hand-drawn empty box doodle for Sketch theme
function SketchDoodle() {
    return (
        <svg viewBox="0 0 120 100" className="w-32 h-28 text-pencil/40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {/* Box body with wobbly hand-drawn lines */}
            <path d="M20 35 Q22 33 60 30 Q98 33 100 35 L95 75 Q60 78 25 75 Z" strokeDasharray="3,2" />
            {/* Box flaps */}
            <path d="M20 35 Q25 25 40 28 Q50 20 60 22" />
            <path d="M100 35 Q95 25 80 28 Q70 20 60 22" />
            {/* Dust particles */}
            <circle cx="45" cy="50" r="1.5" fill="currentColor" opacity="0.3" />
            <circle cx="75" cy="55" r="1" fill="currentColor" opacity="0.3" />
            <circle cx="60" cy="60" r="2" fill="currentColor" opacity="0.2" />
            {/* Zzz sleeping effect */}
            <text x="105" y="25" fontSize="12" fill="currentColor" opacity="0.5" className="font-heading">z</text>
            <text x="110" y="18" fontSize="10" fill="currentColor" opacity="0.4" className="font-heading">z</text>
            <text x="113" y="12" fontSize="8" fill="currentColor" opacity="0.3" className="font-heading">z</text>
        </svg>
    );
}

// Minimal geometric shape for Swiss theme
function SwissGeometric() {
    return (
        <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Dotted circle */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                    className="text-theme-border"
                />
                {/* Diagonal slash */}
                <line
                    x1="30"
                    y1="70"
                    x2="70"
                    y2="30"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-swiss-red"
                />
            </svg>
        </div>
    );
}

export function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
    icon,
    size = 'md',
}: EmptyStateProps) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    const sizeClasses = {
        sm: 'py-8',
        md: 'py-12',
        lg: 'py-20',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isSwiss ? 0 : 0.3 }}
            className={`flex flex-col items-center justify-center text-center ${sizeClasses[size]}`}
        >
            {/* Illustration */}
            <div className="mb-6">
                {icon || (isSwiss ? <SwissGeometric /> : <SketchDoodle />)}
            </div>

            {/* Title */}
            <h3 className={`mb-2 ${isSwiss
                ? 'font-swiss text-xl font-bold uppercase tracking-wide text-theme-text'
                : 'font-heading text-2xl text-pencil'
                }`}>
                {title}
            </h3>

            {/* Description */}
            <p className={`max-w-sm mb-6 ${isSwiss
                ? 'font-swiss text-sm uppercase tracking-wide text-theme-text-secondary'
                : 'font-body text-lg text-pencil/60'
                }`}>
                {description}
            </p>

            {/* Action Button */}
            {actionLabel && onAction && (
                <Button
                    variant="primary"
                    icon={<Plus size={18} strokeWidth={2.5} />}
                    onClick={onAction}
                >
                    {actionLabel}
                </Button>
            )}
        </motion.div>
    );
}

// Specialized empty state for Kanban columns
export function EmptyColumnState({
    title = "No items",
    onAction,
}: {
    title?: string;
    onAction?: () => void;
}) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    return (
        <div className={`flex flex-col items-center justify-center py-8 ${isSwiss ? '' : 'opacity-60'}`}>
            {isSwiss ? (
                <div className="w-16 h-16 border-2 border-dashed border-theme-border rounded flex items-center justify-center mb-3">
                    <Plus size={20} className="text-theme-text-secondary" />
                </div>
            ) : (
                <div className="w-12 h-8 border-2 border-dashed border-pencil/30 rounded-wobbly-sm mb-3 flex items-center justify-center">
                    <span className="text-pencil/40 text-xs">~</span>
                </div>
            )}
            <p className={`text-center ${isSwiss
                ? 'font-swiss text-xs uppercase tracking-wide text-theme-text-secondary'
                : 'font-body text-sm text-pencil/50'
                }`}>
                {title}
            </p>
            {onAction && (
                <button
                    onClick={onAction}
                    className={`mt-2 ${isSwiss
                        ? 'font-swiss text-xs uppercase text-swiss-red hover:underline'
                        : 'font-body text-sm text-ballpoint-blue hover:underline'
                        }`}
                >
                    + Add
                </button>
            )}
        </div>
    );
}

// Dashboard welcome state
export function WelcomeState({
    workspaceName,
    onQuickAction,
}: {
    workspaceName: string;
    onQuickAction?: (action: string) => void;
}) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
        >
            {/* Welcome Icon */}
            <div className="mb-6">
                {isSwiss ? (
                    <div className="w-20 h-20 mx-auto border-4 border-swiss-red flex items-center justify-center">
                        <span className="font-swiss text-4xl font-bold text-swiss-red">✓</span>
                    </div>
                ) : (
                    <div className="text-6xl">🎉</div>
                )}
            </div>

            {/* Welcome message */}
            <h2 className={`mb-2 ${isSwiss
                ? 'font-swiss text-3xl font-bold uppercase tracking-wide'
                : 'font-heading text-4xl text-pencil'
                }`}>
                Welcome to {workspaceName}!
            </h2>
            <p className={`mb-8 max-w-md mx-auto ${isSwiss
                ? 'font-swiss text-sm uppercase tracking-wide text-theme-text-secondary'
                : 'font-body text-xl text-pencil/70'
                }`}>
                Your workspace is ready. Start by adding your first item.
            </p>

            {/* Quick action suggestions */}
            <div className="flex flex-wrap gap-3 justify-center">
                {['Create Task', 'Add Note', 'Add Contact'].map((action) => (
                    <Button
                        key={action}
                        variant="default"
                        onClick={() => onQuickAction?.(action)}
                    >
                        {action}
                    </Button>
                ))}
            </div>
        </motion.div>
    );
}

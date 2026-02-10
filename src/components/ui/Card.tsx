'use client';

import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useAppStore } from '@/stores/app-store';

interface CardProps {
    children: React.ReactNode;
    variant?: 'sketch' | 'postit' | 'notebook' | 'plain' | 'filled' | 'outlined' | 'elevated';
    className?: string;
    rotate?: number;
}

export function Card({ children, variant = 'sketch', className, rotate }: CardProps) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    const getVariantClasses = () => {
        if (isSwiss) {
            return 'bg-theme-bg-secondary border-2 border-theme-border';
        }

        const variantClasses = {
            sketch: "bg-theme-bg-secondary border-2 border-theme-border rounded-wobbly shadow-sketch",
            postit: "bg-theme-bg-accent border-none rounded-sm shadow-postit",
            notebook: "bg-theme-bg-secondary border-2 border-theme-border rounded-wobbly-sm notebook-lines",
            plain: "bg-theme-bg-secondary border-2 border-theme-border rounded-wobbly",
            filled: "bg-theme-bg-secondary border-2 border-theme-border rounded-wobbly shadow-sketch",
            outlined: "bg-transparent border-2 border-theme-border rounded-wobbly",
            elevated: "bg-theme-bg-secondary border-2 border-theme-border rounded-wobbly shadow-theme",
        };
        return variantClasses[variant];
    };

    const rotations = [-2, -1, 0, 1, 2];
    const randomRotate = rotate !== undefined ? rotate : rotations[Math.floor(Math.random() * rotations.length)];

    return (
        <motion.div
            initial={{ rotate: variant === 'postit' && !isSwiss ? randomRotate : 0 }}
            whileHover={
                isSwiss
                    ? {}
                    : variant === 'postit'
                        ? { rotate: 0, scale: 1.02, y: -2 }
                        : { scale: 1.01 }
            }
            transition={{ duration: isSwiss ? 0 : 0.2 }}
            className={clsx(getVariantClasses(), "transition-all", className)}
            style={{ transition: isSwiss ? 'none' : undefined }}
        >
            {children}
        </motion.div>
    );
}

interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    return (
        <div className={clsx(
            "p-4 border-b-2",
            isSwiss ? "border-theme-border" : "border-dashed border-theme-border/30",
            className
        )}>
            {children}
        </div>
    );
}

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    return (
        <h3 className={clsx(
            "text-xl",
            isSwiss ? "font-swiss font-bold uppercase tracking-tight" : "font-heading",
            className
        )}>
            {children}
        </h3>
    );
}

interface CardContentProps {
    children: React.ReactNode;
    className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
    return (
        <div className={clsx("p-4", className)}>
            {children}
        </div>
    );
}

// Sticky Note Component
interface StickyNoteProps {
    children: React.ReactNode;
    color?: 'yellow' | 'pink' | 'green' | 'orange' | 'blue';
    rotate?: number;
    className?: string;
}

const stickyColors = {
    yellow: 'bg-postit-yellow dark:bg-yellow-900/50',
    pink: 'bg-marker-pink dark:bg-pink-900/50',
    green: 'bg-marker-green dark:bg-green-900/50',
    orange: 'bg-marker-orange dark:bg-orange-900/50',
    blue: 'bg-blue-100 dark:bg-blue-900/50',
};

export function StickyNote({ children, color = 'yellow', rotate, className }: StickyNoteProps) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    const rotations = [-3, -2, -1, 1, 2, 3];
    const randomRotate = rotate !== undefined ? rotate : rotations[Math.floor(Math.random() * rotations.length)];

    if (isSwiss) {
        return (
            <div className={clsx(
                "p-4 border-2 border-theme-border bg-theme-bg-secondary",
                className
            )}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            initial={{ rotate: randomRotate }}
            whileHover={{ rotate: 0, scale: 1.03, y: -4, boxShadow: '6px 6px 0px 0px rgba(0,0,0,0.2)' }}
            transition={{ duration: 0.2 }}
            className={clsx(
                "p-4 shadow-postit cursor-pointer",
                stickyColors[color],
                className
            )}
        >
            {children}
        </motion.div>
    );
}

// Index Card Component
interface IndexCardProps {
    children: React.ReactNode;
    className?: string;
}

export function IndexCard({ children, className }: IndexCardProps) {
    const designTheme = useAppStore((state) => state.config.designTheme);
    const isSwiss = designTheme === 'swiss';

    if (isSwiss) {
        return (
            <div className={clsx(
                "border-2 border-theme-border bg-theme-bg-secondary p-4",
                className
            )}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            whileHover={{ y: -2, rotate: 0.5 }}
            className={clsx(
                "bg-theme-bg-secondary border-2 border-theme-border rounded-wobbly-sm shadow-sketch p-4",
                "bg-gradient-to-b from-blue-50 to-white dark:from-blue-900/30 dark:to-gray-800",
                "before:absolute before:top-0 before:left-0 before:right-0 before:h-6 before:bg-blue-100 before:border-b-2 before:border-dashed before:border-theme-border/30",
                "relative overflow-hidden",
                className
            )}
        >
            <div className="pt-4">{children}</div>
        </motion.div>
    );
}

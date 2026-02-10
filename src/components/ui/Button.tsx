'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

interface ButtonProps {
    variant?: 'default' | 'primary' | 'danger' | 'ghost' | 'text' | 'filled' | 'tonal';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    icon?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    disabled?: boolean;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
}

export function Button({
    variant = 'default',
    size = 'md',
    loading = false,
    icon,
    children,
    className,
    disabled,
    onClick,
    type = 'button',
}: ButtonProps) {
    const baseClasses = "font-body inline-flex items-center justify-center gap-2 border-2 border-pencil cursor-pointer transition-all duration-100 select-none";

    const variantClasses = {
        default: "bg-white text-pencil shadow-sketch hover:shadow-sketch-hover hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1",
        primary: "bg-ballpoint-blue text-white shadow-sketch hover:shadow-sketch-hover hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1",
        danger: "bg-correction-red text-white shadow-sketch hover:shadow-sketch-hover hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1",
        ghost: "bg-transparent border-transparent shadow-none hover:bg-pencil/5",
        text: "bg-transparent border-transparent shadow-none hover:bg-pencil/5",
        filled: "bg-ballpoint-blue text-white shadow-sketch hover:shadow-sketch-hover hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none active:translate-x-1 active:translate-y-1",
        tonal: "bg-ballpoint-blue/10 text-ballpoint-blue border-ballpoint-blue/30 shadow-none hover:bg-ballpoint-blue/20",
    };

    const sizeClasses = {
        sm: "text-sm px-3 py-1.5 rounded-wobbly-sm",
        md: "text-lg px-5 py-2 rounded-wobbly",
        lg: "text-xl px-6 py-3 rounded-wobbly-md",
    };

    return (
        <motion.button
            whileHover={{ rotate: [-0.5, 0.5, 0] }}
            transition={{ duration: 0.2 }}
            className={clsx(baseClasses, variantClasses[variant], sizeClasses[size], disabled && "opacity-50 cursor-not-allowed", className)}
            disabled={disabled || loading}
            onClick={onClick}
            type={type}
        >
            {loading ? <Loader2 size={18} className="animate-spin" strokeWidth={2.5} /> : icon}
            {children}
        </motion.button>
    );
}

interface IconButtonProps {
    icon: React.ReactNode;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'standard' | 'filled' | 'outlined';
    className?: string;
    onClick?: () => void;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
}

export function IconButton({ icon, size = 'md', variant = 'standard', className, onClick, disabled, type = 'button' }: IconButtonProps) {
    const sizeClasses = {
        sm: "w-8 h-8",
        md: "w-10 h-10",
        lg: "w-12 h-12",
    };

    return (
        <motion.button
            whileHover={{ rotate: [-2, 2, 0], scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className={clsx(
                "inline-flex items-center justify-center border-2 border-pencil bg-white rounded-wobbly-sm shadow-sketch-sm hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all",
                sizeClasses[size],
                disabled && "opacity-50 cursor-not-allowed",
                className
            )}
            onClick={onClick}
            disabled={disabled}
            type={type}
        >
            {icon}
        </motion.button>
    );
}

interface FABProps {
    icon: React.ReactNode;
    label?: string;
    extended?: boolean;
    className?: string;
    onClick?: () => void;
}

export function FAB({ icon, label, extended, className, onClick }: FABProps) {
    return (
        <motion.button
            whileHover={{ rotate: [-1, 1, 0], scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={clsx(
                "fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 bg-correction-red text-white border-2 border-pencil shadow-sketch hover:shadow-sketch-hover hover:translate-x-0.5 hover:translate-y-0.5 transition-all",
                extended ? "px-5 py-3 rounded-wobbly" : "w-14 h-14 rounded-wobbly-sm",
                className
            )}
            onClick={onClick}
            type="button"
        >
            {icon}
            {extended && label && <span className="font-body text-lg">{label}</span>}
        </motion.button>
    );
}

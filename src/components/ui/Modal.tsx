'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { IconButton } from './Button';
import clsx from 'clsx';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    size?: 'sm' | 'md' | 'lg';
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
    const sizeClasses = {
        sm: 'max-w-sm',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-pencil/30 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        className={clsx(
                            "relative w-full bg-white border-2 border-pencil rounded-wobbly shadow-sketch p-6",
                            sizeClasses[size]
                        )}
                    >
                        {/* Header */}
                        {title && (
                            <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-dashed border-pencil/30">
                                <h2 className="font-heading text-2xl text-pencil">{title}</h2>
                                <IconButton
                                    icon={<X size={20} strokeWidth={2.5} />}
                                    size="sm"
                                    onClick={onClose}
                                />
                            </div>
                        )}

                        {/* Content */}
                        <div className="font-body text-pencil">
                            {children}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'default';
}

export function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'default',
}: ConfirmDialogProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
            <p className="text-lg mb-6">{message}</p>
            <div className="flex justify-end gap-3">
                <button onClick={onClose} className="sketch-btn">
                    {cancelLabel}
                </button>
                <button
                    onClick={() => { onConfirm(); onClose(); }}
                    className={clsx("sketch-btn", variant === 'danger' ? 'sketch-btn-danger' : 'sketch-btn-primary')}
                >
                    {confirmLabel}
                </button>
            </div>
        </Modal>
    );
}

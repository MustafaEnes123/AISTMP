'use client';

import React from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    leadingIcon?: React.ReactNode;
    trailingIcon?: React.ReactNode;
}

export function Input({ label, error, leadingIcon, trailingIcon, className, ...props }: InputProps) {
    return (
        <div className="w-full">
            {label && (
                <label className="block font-heading text-lg text-pencil mb-1 ml-1">
                    {label}
                </label>
            )}
            <div className="relative">
                {leadingIcon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil/60">
                        {leadingIcon}
                    </div>
                )}
                <input
                    className={clsx(
                        "w-full font-body text-lg bg-white border-2 border-pencil rounded-wobbly-sm px-4 py-3 outline-none transition-all",
                        "focus:border-ballpoint-blue focus:shadow-sketch-blue",
                        "placeholder:text-pencil/40",
                        leadingIcon && "pl-10",
                        trailingIcon && "pr-10",
                        error && "border-correction-red",
                        className
                    )}
                    {...props}
                />
                {trailingIcon && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {trailingIcon}
                    </div>
                )}
            </div>
            {error && (
                <p className="mt-1 ml-1 text-correction-red font-body text-sm">{error}</p>
            )}
        </div>
    );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
    return (
        <div className="w-full">
            {label && (
                <label className="block font-heading text-lg text-pencil mb-1 ml-1">
                    {label}
                </label>
            )}
            <textarea
                className={clsx(
                    "w-full font-body text-lg bg-white border-2 border-pencil rounded-wobbly px-4 py-3 outline-none transition-all resize-none",
                    "focus:border-ballpoint-blue focus:shadow-sketch-blue",
                    "placeholder:text-pencil/40",
                    "notebook-lines",
                    error && "border-correction-red",
                    className
                )}
                {...props}
            />
            {error && (
                <p className="mt-1 ml-1 text-correction-red font-body text-sm">{error}</p>
            )}
        </div>
    );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: { value: string; label: string }[];
}

export function Select({ label, options, className, ...props }: SelectProps) {
    return (
        <div className="w-full">
            {label && (
                <label className="block font-heading text-lg text-pencil mb-1 ml-1">
                    {label}
                </label>
            )}
            <select
                className={clsx(
                    "w-full font-body text-lg bg-white border-2 border-pencil rounded-wobbly-sm px-4 py-3 outline-none transition-all cursor-pointer",
                    "focus:border-ballpoint-blue focus:shadow-sketch-blue",
                    "appearance-none bg-no-repeat bg-right",
                    className
                )}
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%232d2d2d' stroke-width='2.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                    backgroundSize: '1.5rem',
                    backgroundPosition: 'right 0.75rem center',
                }}
                {...props}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
}

export function Checkbox({ label, className, ...props }: CheckboxProps) {
    return (
        <label className={clsx("flex items-center gap-3 cursor-pointer group", className)}>
            <div className="relative">
                <input type="checkbox" className="peer sr-only" {...props} />
                <div className="w-6 h-6 border-2 border-pencil rounded-sm bg-white transition-all peer-checked:bg-ballpoint-blue peer-checked:border-ballpoint-blue peer-focus:shadow-sketch-blue" />
                <svg
                    className="absolute top-0.5 left-0.5 w-5 h-5 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <span className="font-body text-lg text-pencil group-hover:marker-highlight">{label}</span>
        </label>
    );
}

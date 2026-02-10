'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { StickyNote as StickyIcon, Calendar, ArrowRight, Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { useTranslation } from '@/lib/i18n';
import Link from 'next/link';
import { useAppStore } from '@/stores/app-store';

const QUOTES = [
    "Focus on being productive instead of busy.",
    "The secret of getting ahead is getting started.",
    "Your future is created by what you do today.",
    "Don't count the days, make the days count.",
    "Simplicity is the ultimate sophistication.",
    "Small steps in the right direction can turn out to be the biggest step of your life."
];

const FOCUS_KEY = 'aistmp-daily-focus';

export function PersonalDashboard() {
    const { t } = useTranslation();
    const transactions = useAppStore((state) => state.data.transactions);

    const [currentTime, setCurrentTime] = useState(new Date());
    const [quote, setQuote] = useState('');
    const [focus, setFocus] = useState('');

    // Calculate Financials
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expenses;

    // Initialize
    useEffect(() => {
        // Time
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);

        // Random Quote
        const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        setQuote(randomQuote);

        // Load focus
        if (typeof window !== 'undefined') {
            const savedFocus = localStorage.getItem(FOCUS_KEY);
            if (savedFocus) setFocus(savedFocus);
        }

        return () => clearInterval(timer);
    }, []);

    // Handlers
    const handleFocusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setFocus(val);
        localStorage.setItem(FOCUS_KEY, val);
    };

    // Greeting logic
    const hour = currentTime.getHours();
    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
    else if (hour >= 17) greeting = 'Good Evening';

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <p className="font-body text-pencil/60 text-lg uppercase tracking-widest mb-2">
                    {currentTime.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
                <h1 className="font-heading text-5xl md:text-6xl text-pencil mb-4">
                    {greeting}
                </h1>
                <p className="font-handwriting text-2xl text-pencil/80 italic max-w-2xl mx-auto">
                    "{quote}"
                </p>
            </motion.div>

            {/* Main Focus */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
            >
                <div className="bg-white/50 backdrop-blur-sm border-2 border-pencil rounded-xl p-6 md:p-8 text-center max-w-2xl mx-auto shadow-sketch-sm">
                    <label className="block font-heading text-xl text-pencil/70 mb-3 uppercase tracking-wider">
                        Main Focus for Today
                    </label>
                    <input
                        type="text"
                        value={focus}
                        onChange={handleFocusChange}
                        placeholder="What is the one thing?"
                        className="w-full text-center font-heading text-3xl md:text-4xl bg-transparent border-b-2 border-dashed border-pencil/30 focus:border-ballpoint-blue focus:outline-none placeholder:text-pencil/20 py-2 transition-colors"
                    />
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Finance (Connected) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Link href="/accounting">
                        <Card variant="sketch" className="h-full hover:scale-[1.02] transition-transform cursor-pointer group">
                            <div className="p-4 border-b-2 border-dashed border-pencil/30">
                                <h2 className="font-heading text-xl text-pencil flex items-center gap-2">
                                    <Wallet size={20} />
                                    Personal Finance
                                </h2>
                            </div>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="text-center flex-1 border-r border-pencil/10">
                                        <p className="font-body text-sm text-pencil/60 mb-1 flex items-center justify-center gap-1">
                                            <TrendingDown size={14} className="text-green-600" /> Income
                                        </p>
                                        <p className="font-heading text-2xl text-green-700">${income.toLocaleString()}</p>
                                    </div>
                                    <div className="text-center flex-1">
                                        <p className="font-body text-sm text-pencil/60 mb-1 flex items-center justify-center gap-1">
                                            <TrendingUp size={14} className="text-correction-red" /> Expenses
                                        </p>
                                        <p className="font-heading text-2xl text-correction-red">${expenses.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="bg-pencil/5 p-4 rounded-lg text-center">
                                    <p className="font-body text-sm text-pencil/60 mb-1">Net Balance</p>
                                    <p className={`font-heading text-3xl ${balance >= 0 ? 'text-ballpoint-blue' : 'text-orange-600'}`}>
                                        ${balance.toLocaleString()}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <span className="text-sm text-ballpoint-blue group-hover:underline flex items-center justify-center gap-1">
                                        View Full Ledger <ArrowRight size={14} />
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                </motion.div>

                {/* Quick Tasks Link */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card variant="sketch" className="h-full">
                        <div className="p-4 border-b-2 border-dashed border-pencil/30">
                            <h2 className="font-heading text-xl text-pencil flex items-center gap-2">
                                <Calendar size={20} />
                                Quick Tasks
                            </h2>
                        </div>
                        <CardContent className="flex flex-col items-center justify-center h-[200px] text-center">
                            <p className="font-body text-pencil/60 mb-6">
                                Manage your daily priorities and move tasks to done.
                            </p>
                            <Link href="/tasks">
                                <button className="px-6 py-3 border-2 border-pencil rounded-wobbly-sm hover:bg-pencil/5 font-heading text-xl text-pencil transition-colors flex items-center gap-2 group">
                                    Open Tasks App
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </Link>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}

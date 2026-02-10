'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Users, DollarSign, Headphones, ArrowRight, Pencil, Star, Clock } from 'lucide-react';
import { StickyNote, Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/lib/i18n';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface StatCard {
    title: string;
    value: string;
    icon: React.ElementType;
    color: 'yellow' | 'pink' | 'green' | 'orange' | 'blue';
    href: string;
}

const stats: StatCard[] = [
    { title: 'Active Tasks', value: '0', icon: CheckSquare, color: 'yellow', href: '/tasks' },
    { title: 'Team Members', value: '0', icon: Users, color: 'pink', href: '/hr' },
    { title: 'Revenue', value: '$0', icon: DollarSign, color: 'green', href: '/sales' },
    { title: 'Open Tickets', value: '0', icon: Headphones, color: 'orange', href: '/support' },
];

const quickActions = [
    { label: 'New Task', href: '/tasks', icon: CheckSquare },
    { label: 'Add Contact', href: '/contacts', icon: Users },
    { label: 'Create Note', href: '/notes', icon: Pencil },
];

export function BusinessDashboard() {
    const { t } = useTranslation();
    const router = useRouter();

    const handleQuickAction = (action: string) => {
        if (action === 'Create Task') router.push('/tasks');
        else if (action === 'Add Note') router.push('/notes');
        else if (action === 'Add Contact') router.push('/contacts');
    };

    return (
        <div className="space-y-6">
            {/* Stats - Sticky Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20, rotate: i % 2 === 0 ? -2 : 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Link href={stat.href}>
                            <StickyNote color={stat.color} rotate={i % 2 === 0 ? -2 : 2} className="p-6 h-40 hover:scale-105 transition-transform">
                                <stat.icon size={28} className="text-pencil mb-3" strokeWidth={2.5} />
                                <p className="font-heading text-3xl text-pencil mb-1">{stat.value}</p>
                                <p className="font-body text-lg text-pencil/70">{stat.title}</p>
                            </StickyNote>
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity - Empty State */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-2"
                >
                    <Card variant="sketch">
                        <div className="p-4 border-b-2 border-dashed border-pencil/30">
                            <h2 className="font-heading text-2xl text-pencil flex items-center gap-2">
                                <Clock size={24} strokeWidth={2.5} />
                                {t('dashboard.recentActivity') || 'Recent Activity'}
                            </h2>
                        </div>
                        <CardContent className="p-6">
                            <div className="text-center py-8">
                                <div className="text-4xl mb-4">📭</div>
                                <p className="font-heading text-xl text-pencil mb-2">No activity yet</p>
                                <p className="font-body text-pencil/60">
                                    Your recent actions will appear here
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Card variant="sketch">
                            <div className="p-4 border-b-2 border-dashed border-pencil/30">
                                <h2 className="font-heading text-2xl text-pencil flex items-center gap-2">
                                    <Star size={24} strokeWidth={2.5} />
                                    Quick Actions
                                </h2>
                            </div>
                            <CardContent className="space-y-3">
                                {quickActions.map((action, i) => (
                                    <motion.div
                                        key={action.label}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + i * 0.1 }}
                                    >
                                        <Link href={action.href}>
                                            <Button variant="default" className="w-full justify-between" icon={<action.icon size={18} strokeWidth={2.5} />}>
                                                {action.label}
                                                <ArrowRight size={18} strokeWidth={2.5} />
                                            </Button>
                                        </Link>
                                    </motion.div>
                                ))}
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Tip Card */}
                    <motion.div
                        initial={{ opacity: 0, rotate: 2 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                    >
                        <StickyNote color="blue" rotate={2} className="p-4">
                            <p className="font-heading text-lg text-pencil mb-2">💡 Getting Started</p>
                            <p className="font-body text-pencil/80">
                                Start by creating your first task or adding team members to your workspace.
                            </p>
                        </StickyNote>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

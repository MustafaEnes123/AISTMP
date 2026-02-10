'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Ticket {
    id: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    status: 'open' | 'in-progress' | 'resolved' | 'closed';
    date: string;
}

const priorityColors = { low: 'bg-green-500', medium: 'bg-yellow-500', high: 'bg-orange-500', urgent: 'bg-red-500' };
const statusIcons = { open: AlertCircle, 'in-progress': Clock, resolved: CheckCircle, closed: CheckCircle };

export default function SupportPage() {
    const { t } = useTranslation();
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTicket, setNewTicket] = useState({ title: '', description: '', priority: 'medium' as Ticket['priority'] });

    const handleAdd = () => {
        if (!newTicket.title.trim()) return;
        setTickets([{ id: `TKT-${Date.now().toString().slice(-4)}`, ...newTicket, status: 'open', date: new Date().toISOString().split('T')[0] }, ...tickets]);
        setNewTicket({ title: '', description: '', priority: 'medium' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('support.title')}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {(['open', 'in-progress', 'resolved', 'closed'] as const).map((status) => (
                    <Card key={status} variant="filled">
                        <CardContent className="text-center">
                            <p className="headline-small text-surface-on">{(tickets ?? []).filter(t => t.status === status).length}</p>
                            <p className="label-small text-surface-on-variant capitalize">{t(`support.${status === 'in-progress' ? 'inProgress' : status}`)}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Tickets List or Empty State */}
            {(tickets ?? []).length === 0 ? (
                <EmptyState
                    title="No tickets yet"
                    description="Support tickets will appear here"
                    actionLabel={t('support.newTicket')}
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <div className="space-y-3">
                    {(tickets ?? []).map((ticket, i) => {
                        const StatusIcon = statusIcons[ticket.status];
                        return (
                            <motion.div key={ticket.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                                <Card variant="elevated" className="hover:shadow-elevation-2 transition-shadow">
                                    <CardContent className="flex items-center gap-4">
                                        <div className={`w-2 h-full min-h-[60px] rounded-full ${priorityColors[ticket.priority]}`} />
                                        <StatusIcon size={20} className={`flex-shrink-0 ${ticket.status === 'resolved' || ticket.status === 'closed' ? 'text-green-500' : 'text-surface-on-variant'}`} />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="label-small text-primary">{ticket.id}</span>
                                                <span className={`px-2 py-0.5 rounded-full label-small text-white ${priorityColors[ticket.priority]}`}>{t(`support.${ticket.priority === 'urgent' ? 'urgent' : ticket.priority}`)}</span>
                                            </div>
                                            <h3 className="label-large text-surface-on mt-1">{ticket.title}</h3>
                                            <p className="body-small text-surface-on-variant truncate">{ticket.description}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="body-small text-surface-on-variant">{ticket.date}</p>
                                            <span className={`inline-block mt-1 px-2 py-0.5 rounded-full label-small ${ticket.status === 'open' ? 'bg-blue-100 text-blue-700' : ticket.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                                                {t(`support.${ticket.status === 'in-progress' ? 'inProgress' : ticket.status}`)}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            )}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('support.newTicket')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newTicket.title} onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })} />
                    <Textarea label={t('common.description')} value={newTicket.description} onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })} />
                    <Select label={t('tasks.priority')} value={newTicket.priority} onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value as Ticket['priority'] })}
                        options={[{ value: 'low', label: t('tasks.low') }, { value: 'medium', label: t('tasks.medium') }, { value: 'high', label: t('tasks.high') }, { value: 'urgent', label: t('support.urgent') }]} />
                    <div className="flex justify-end gap-3 pt-4"><Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button><Button variant="filled" onClick={handleAdd}>{t('common.add')}</Button></div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

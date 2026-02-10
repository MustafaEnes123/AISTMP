'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, StickyNote } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { EmptyColumnState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Customer {
    id: string;
    name: string;
    company: string;
    value: number;
    stage: 'lead' | 'prospect' | 'customer' | 'churned';
}

const stages = [
    { id: 'lead', title: 'Leads 🎯', color: 'yellow' as const },
    { id: 'prospect', title: 'Prospects 🔍', color: 'orange' as const },
    { id: 'customer', title: 'Customers 🤝', color: 'green' as const },
    { id: 'churned', title: 'Churned 💔', color: 'pink' as const },
];

export default function CRMPage() {
    const { t } = useTranslation();
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCustomer, setNewCustomer] = useState({ name: '', company: '', value: '', stage: 'lead' as Customer['stage'] });

    const moveCustomer = (id: string, newStage: Customer['stage']) => {
        setCustomers((customers ?? []).map(c => c.id === id ? { ...c, stage: newStage } : c));
    };

    const handleAdd = () => {
        if (!newCustomer.name.trim()) return;
        setCustomers([...customers, { id: Date.now().toString(), ...newCustomer, value: parseFloat(newCustomer.value) || 0 }]);
        setNewCustomer({ name: '', company: '', value: '', stage: 'lead' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('sidebar.crm')}>
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-heading text-3xl text-pencil">{t('crm.title')} 🏢</h1>
                <Button variant="primary" icon={<Plus size={18} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)}>
                    {t('crm.addCustomer')}
                </Button>
            </div>

            {/* Pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {stages.map((stage, stageIdx) => {
                    const stageCustomers = (customers ?? []).filter(c => c.stage === stage.id);
                    const stageValue = stageCustomers.reduce((s, c) => s + c.value, 0);
                    return (
                        <motion.div
                            key={stage.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: stageIdx * 0.1 }}
                        >
                            <Card variant="sketch" className="min-h-[300px]">
                                <div className="p-3 border-b-2 border-dashed border-pencil/30">
                                    <h2 className="font-heading text-lg text-pencil">{stage.title}</h2>
                                    <span className="font-body text-sm text-pencil/50">
                                        ${stageValue.toLocaleString()}
                                    </span>
                                </div>
                                <CardContent className="space-y-3 p-3">
                                    {stageCustomers.length === 0 ? (
                                        <EmptyColumnState
                                            title="No deals"
                                            onAction={() => setIsModalOpen(true)}
                                        />
                                    ) : (
                                        stageCustomers.map((customer, i) => (
                                            <motion.div key={customer.id} initial={{ opacity: 0, rotate: i % 2 === 0 ? -1 : 1 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }}>
                                                <StickyNote color={stage.color} rotate={i % 2 === 0 ? -1 : 1} className="p-3">
                                                    <p className="font-heading text-lg text-pencil">{customer.name}</p>
                                                    <p className="font-body text-sm text-pencil/60">{customer.company}</p>
                                                    <p className="font-heading text-lg text-ballpoint-blue mt-2">${customer.value.toLocaleString()}</p>
                                                    <div className="flex gap-1 mt-2 pt-2 border-t border-pencil/20">
                                                        {stages.filter(s => s.id !== stage.id).slice(0, 2).map(s => (
                                                            <button key={s.id} onClick={() => moveCustomer(customer.id, s.id as Customer['stage'])}
                                                                className="font-body text-xs text-pencil/50 hover:text-pencil px-1.5 py-0.5 rounded hover:bg-white/50">
                                                                → {s.title.split(' ')[0]}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </StickyNote>
                                            </motion.div>
                                        ))
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('crm.addCustomer')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newCustomer.name} onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })} />
                    <Input label="Company" value={newCustomer.company} onChange={(e) => setNewCustomer({ ...newCustomer, company: e.target.value })} />
                    <Input label="Deal Value" type="number" value={newCustomer.value} onChange={(e) => setNewCustomer({ ...newCustomer, value: e.target.value })} />
                    <Select label="Stage" value={newCustomer.stage} onChange={(e) => setNewCustomer({ ...newCustomer, stage: e.target.value as Customer['stage'] })}
                        options={stages.map(s => ({ value: s.id, label: s.title }))} />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="default" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button>
                        <Button variant="primary" onClick={handleAdd}>{t('common.add')}</Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

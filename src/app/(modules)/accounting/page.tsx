'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, StickyNote } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

import { useAppStore, type Transaction } from '@/stores/app-store';

export default function AccountingPage() {
    const { t } = useTranslation();
    const transactions = useAppStore((state) => state.data.transactions);
    const addTransaction = useAppStore((state) => state.addTransaction);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTx, setNewTx] = useState({ description: '', amount: '', type: 'income' as Transaction['type'], category: 'Sales' });

    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const profit = income - expenses;

    const handleAdd = () => {
        if (!newTx.description.trim() || !newTx.amount) return;

        const tx: Transaction = {
            id: Date.now().toString(),
            ...newTx,
            amount: parseFloat(newTx.amount),
            date: new Date().toISOString().split('T')[0]
        };

        addTransaction(tx);
        setNewTx({ description: '', amount: '', type: 'income', category: 'Sales' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('sidebar.accounting')}>
            <h1 className="font-heading text-3xl text-pencil mb-6">{t('accounting.title')} 💰</h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <StickyNote color="green" rotate={-1} className="p-5">
                    <div className="flex items-center gap-3">
                        <ArrowUp size={28} className="text-green-700" strokeWidth={2.5} />
                        <div>
                            <p className="font-heading text-2xl text-green-800">${income.toLocaleString()}</p>
                            <p className="font-body text-green-700">{t('accounting.income')}</p>
                        </div>
                    </div>
                </StickyNote>
                <StickyNote color="pink" rotate={1} className="p-5">
                    <div className="flex items-center gap-3">
                        <ArrowDown size={28} className="text-pink-700" strokeWidth={2.5} />
                        <div>
                            <p className="font-heading text-2xl text-pink-800">${expenses.toLocaleString()}</p>
                            <p className="font-body text-pink-700">{t('accounting.expenses')}</p>
                        </div>
                    </div>
                </StickyNote>
                <StickyNote color="yellow" rotate={-1} className="p-5">
                    <div className="flex items-center gap-3">
                        <DollarSign size={28} className="text-pencil" strokeWidth={2.5} />
                        <div>
                            <p className={`font-heading text-2xl ${profit >= 0 ? 'text-green-800' : 'text-correction-red'}`}>${profit.toLocaleString()}</p>
                            <p className="font-body text-pencil/70">{t('accounting.profit')}</p>
                        </div>
                    </div>
                </StickyNote>
            </div>

            {/* Ledger Table - Notebook style */}
            <Card variant="sketch">
                <div className="p-4 border-b-2 border-dashed border-pencil/30 flex justify-between items-center">
                    <h2 className="font-heading text-xl text-pencil">{t('accounting.ledger')}</h2>
                    <Button variant="primary" size="sm" icon={<Plus size={16} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)}>
                        {t('common.add')}
                    </Button>
                </div>
                <CardContent className="p-0 notebook-lines overflow-auto">
                    {transactions.length === 0 ? (
                        <div className="p-8">
                            <EmptyState
                                title="No financial records yet"
                                description="Start by tracking your first expense or invoice to see your financial health."
                                actionLabel={t('common.add')}
                                onAction={() => setIsModalOpen(true)}
                            />
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-pencil/30">
                                    <th className="text-left font-heading text-lg p-3 text-pencil">Date</th>
                                    <th className="text-left font-heading text-lg p-3 text-pencil">Description</th>
                                    <th className="text-left font-heading text-lg p-3 text-pencil">Category</th>
                                    <th className="text-right font-heading text-lg p-3 text-pencil">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((tx, i) => (
                                    <motion.tr
                                        key={tx.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="border-b border-pencil/10 hover:bg-pencil/5"
                                        style={{ height: '48px' }}
                                    >
                                        <td className="p-3 font-body text-pencil/60">{tx.date}</td>
                                        <td className="p-3 font-body text-lg text-pencil">{tx.description}</td>
                                        <td className="p-3">
                                            <span className="px-2 py-1 bg-pencil/10 rounded font-body text-sm">{tx.category}</span>
                                        </td>
                                        <td className={`p-3 text-right font-heading text-lg ${tx.type === 'income' ? 'text-green-600' : 'text-correction-red'}`}>
                                            {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </CardContent>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('accounting.addTransaction')}>
                <div className="space-y-4">
                    <Input label={t('common.description')} value={newTx.description} onChange={(e) => setNewTx({ ...newTx, description: e.target.value })} />
                    <Input label="Amount" type="number" value={newTx.amount} onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })} />
                    <Select label="Type" value={newTx.type} onChange={(e) => setNewTx({ ...newTx, type: e.target.value as Transaction['type'] })}
                        options={[{ value: 'income', label: 'Income' }, { value: 'expense', label: 'Expense' }]} />
                    <Select label="Category" value={newTx.category} onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
                        options={[{ value: 'Sales', label: 'Sales' }, { value: 'Services', label: 'Services' }, { value: 'Operations', label: 'Operations' }, { value: 'Tools', label: 'Tools' }, { value: 'Team', label: 'Team' }]} />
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

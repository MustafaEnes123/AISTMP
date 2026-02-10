'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ShoppingCart, DollarSign, TrendingUp } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Order {
    id: string;
    customerName: string;
    total: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
    date: string;
}

const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' },
    confirmed: { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' },
    shipped: { color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' },
    delivered: { color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
    cancelled: { color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
};

export default function SalesPage() {
    const { t } = useTranslation();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newOrder, setNewOrder] = useState({ customerName: '', total: '', status: 'pending' as Order['status'] });

    const totalRevenue = (orders ?? []).filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = (orders ?? []).filter(o => o.status === 'pending').length;

    const handleAddOrder = () => {
        if (!newOrder.customerName.trim()) return;
        const order: Order = {
            id: `ORD-${Date.now().toString().slice(-4)}`,
            customerName: newOrder.customerName,
            total: parseFloat(newOrder.total) || 0,
            status: newOrder.status,
            date: new Date().toISOString().split('T')[0],
        };
        setOrders([order, ...orders]);
        setNewOrder({ customerName: '', total: '', status: 'pending' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('sales.title')}>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center">
                            <DollarSign size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="headline-small text-surface-on">${totalRevenue.toLocaleString()}</p>
                            <p className="label-medium text-surface-on-variant">{t('sales.revenue')}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center">
                            <ShoppingCart size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="headline-small text-surface-on">{(orders ?? []).length}</p>
                            <p className="label-medium text-surface-on-variant">{t('sales.orders')}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-yellow-500 flex items-center justify-center">
                            <TrendingUp size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="headline-small text-surface-on">{pendingOrders}</p>
                            <p className="label-medium text-surface-on-variant">{t('sales.pending')}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Orders Table or Empty State */}
            {(orders ?? []).length === 0 ? (
                <EmptyState
                    title="No orders yet"
                    description="Your sales orders will appear here"
                    actionLabel={t('sales.newOrder')}
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <Card variant="filled">
                    <CardContent className="p-0 overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                            <thead>
                                <tr className="border-b border-outline-variant">
                                    <th className="text-left p-4 label-large text-surface-on-variant">Order ID</th>
                                    <th className="text-left p-4 label-large text-surface-on-variant">Customer</th>
                                    <th className="text-left p-4 label-large text-surface-on-variant">{t('common.date')}</th>
                                    <th className="text-right p-4 label-large text-surface-on-variant">{t('sales.total')}</th>
                                    <th className="text-left p-4 label-large text-surface-on-variant">{t('common.status')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(orders ?? []).map((order) => (
                                    <tr key={order.id} className="border-b border-outline-variant last:border-0 hover:bg-surface-on-variant/5">
                                        <td className="p-4 label-large text-primary">{order.id}</td>
                                        <td className="p-4 label-large text-surface-on">{order.customerName}</td>
                                        <td className="p-4 body-medium text-surface-on-variant">{order.date}</td>
                                        <td className="p-4 text-right label-medium text-surface-on">${order.total.toLocaleString()}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full label-small ${statusConfig[order.status].color}`}>
                                                {t(`sales.${order.status}`)}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            )}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('sales.newOrder')}>
                <div className="space-y-4">
                    <Input label="Customer Name" value={newOrder.customerName} onChange={(e) => setNewOrder({ ...newOrder, customerName: e.target.value })} />
                    <Input label={t('sales.total')} type="number" value={newOrder.total} onChange={(e) => setNewOrder({ ...newOrder, total: e.target.value })} />
                    <Select label={t('common.status')} value={newOrder.status} onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value as Order['status'] })}
                        options={[{ value: 'pending', label: t('sales.pending') }, { value: 'confirmed', label: t('sales.confirmed') }]} />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button>
                        <Button variant="filled" onClick={handleAddOrder}>{t('common.add')}</Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Megaphone, Calendar, DollarSign, Eye } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Campaign { id: string; name: string; description: string; status: 'draft' | 'active' | 'paused' | 'completed'; budget: number; reach: number; startDate: string; endDate?: string; }

const initialCampaigns: Campaign[] = [];

const statusConfig = { draft: 'bg-gray-100 text-gray-700', active: 'bg-green-100 text-green-700', paused: 'bg-yellow-100 text-yellow-700', completed: 'bg-blue-100 text-blue-700' };

export default function MarketingPage() {
    const { t } = useTranslation();
    const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCampaign, setNewCampaign] = useState({ name: '', description: '', status: 'draft' as Campaign['status'], budget: '', startDate: '' });

    const totalBudget = campaigns.reduce((s, c) => s + c.budget, 0);
    const totalReach = campaigns.reduce((s, c) => s + c.reach, 0);
    const activeCampaigns = campaigns.filter(c => c.status === 'active').length;

    const handleAdd = () => {
        if (!newCampaign.name.trim()) return;
        setCampaigns([...campaigns, { id: Date.now().toString(), ...newCampaign, budget: parseFloat(newCampaign.budget) || 0, reach: 0 }]);
        setNewCampaign({ name: '', description: '', status: 'draft', budget: '', startDate: '' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('marketing.title')}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500 flex items-center justify-center"><Megaphone size={24} className="text-white" /></div>
                        <div><p className="headline-small text-surface-on">{activeCampaigns}</p><p className="label-medium text-surface-on-variant">{t('marketing.activeCampaigns')}</p></div>
                    </CardContent>
                </Card>
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center"><DollarSign size={24} className="text-white" /></div>
                        <div><p className="headline-small text-surface-on">${totalBudget.toLocaleString()}</p><p className="label-medium text-surface-on-variant">{t('marketing.totalBudget')}</p></div>
                    </CardContent>
                </Card>
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center"><Eye size={24} className="text-white" /></div>
                        <div><p className="headline-small text-surface-on">{totalReach.toLocaleString()}</p><p className="label-medium text-surface-on-variant">{t('marketing.totalReach')}</p></div>
                    </CardContent>
                </Card>
            </div>

            {campaigns.length === 0 ? (
                <EmptyState
                    title="No Active Campaigns"
                    description="Launch your first marketing campaign to track performance and reach."
                    actionLabel="Create Campaign"
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campaigns.map((campaign, i) => (
                        <motion.div key={campaign.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                            <Card variant="elevated" className="hover:shadow-elevation-2 transition-shadow">
                                <CardContent>
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="title-medium text-surface-on">{campaign.name}</h3>
                                            <span className={`inline-block mt-1 px-2 py-0.5 rounded-full label-small ${statusConfig[campaign.status]}`}>{t(`marketing.${campaign.status}`)}</span>
                                        </div>
                                        <div className="text-right">
                                            <p className="label-large text-primary">${campaign.budget.toLocaleString()}</p>
                                            <p className="label-small text-surface-on-variant">Budget</p>
                                        </div>
                                    </div>
                                    <p className="body-small text-surface-on-variant mb-4">{campaign.description}</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1 text-surface-on-variant"><Calendar size={14} /><span className="label-small">{campaign.startDate}</span></div>
                                        <div className="flex items-center gap-1 text-surface-on-variant"><Eye size={14} /><span className="label-small">{campaign.reach.toLocaleString()} reach</span></div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('marketing.newCampaign')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newCampaign.name} onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })} />
                    <Textarea label={t('common.description')} value={newCampaign.description} onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })} />
                    <Input label="Budget" type="number" value={newCampaign.budget} onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })} />
                    <Input label="Start Date" type="date" value={newCampaign.startDate} onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })} />
                    <Select label={t('common.status')} value={newCampaign.status} onChange={(e) => setNewCampaign({ ...newCampaign, status: e.target.value as Campaign['status'] })}
                        options={[{ value: 'draft', label: t('marketing.draft') }, { value: 'active', label: t('marketing.active') }]} />
                    <div className="flex justify-end gap-3 pt-4"><Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button><Button variant="filled" onClick={handleAdd}>{t('common.add')}</Button></div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

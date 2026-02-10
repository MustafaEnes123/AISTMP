'use client';

import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useTranslation } from '@/lib/i18n';
import { useAppStore } from '@/stores/app-store';
import { BusinessDashboard } from '@/components/dashboard/BusinessDashboard';
import { PersonalDashboard } from '@/components/dashboard/PersonalDashboard';

export default function DashboardPage() {
    const { t } = useTranslation();
    const activeWorkspace = useAppStore((state) => state.getActiveWorkspace()); // Use helper
    const workspaceType = activeWorkspace?.type || 'individual';

    return (
        <MainLayout title={t('sidebar.dashboard')}>
            {workspaceType === 'business' ? (
                <div key="business">
                    <div className="mb-8">
                        <h1 className="font-heading text-4xl text-pencil mb-2">
                            {t('dashboard.welcome')} ✏️
                        </h1>
                        <p className="font-body text-xl text-pencil/70">
                            Here's what's happening with your business today
                        </p>
                    </div>
                    <BusinessDashboard />
                </div>
            ) : (
                <div key="personal">
                    <PersonalDashboard />
                </div>
            )}
        </MainLayout>
    );
}

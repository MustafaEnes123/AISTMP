'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { useTranslation } from '@/lib/i18n';

// ... imports
import { EmptyState } from '@/components/ui/EmptyState';
// ...

export default function AnalyticsPage() {
    const { t } = useTranslation();

    return (
        <MainLayout title={t('analytics.title')}>
            <EmptyState
                title="No analytics data"
                description="Analytics data will appear here once you have activity in your workspace."
                actionLabel="Go to Dashboard"
                onAction={() => window.location.href = '/dashboard'}
            />
        </MainLayout>
    );
}

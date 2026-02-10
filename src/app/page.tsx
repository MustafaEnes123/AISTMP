'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/app-store';

export default function HomePage() {
    const router = useRouter();
    const isSetupComplete = useAppStore((state) => state.config.isSetupComplete);

    useEffect(() => {
        // Redirect based on setup status
        if (isSetupComplete) {
            router.push('/dashboard');
        } else {
            router.push('/setup');
        }
    }, [isSetupComplete, router]);

    // Loading state while redirecting
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center animate-pulse">
                    <span className="text-primary-on text-2xl font-bold">A</span>
                </div>
                <p className="body-medium text-surface-on-variant">Loading...</p>
            </div>
        </div>
    );
}

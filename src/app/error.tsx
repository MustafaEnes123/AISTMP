'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Page Error:', error);
    }, [error]);

    const handleReset = () => {
        // Clear specific local storage keys if needed, but 'reset()' tries to re-render the segment
        reset();
    };

    const hardReset = () => {
        if (typeof window !== 'undefined') {
            localStorage.clear();
            window.location.href = '/dashboard';
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
                <AlertCircle size={32} />
            </div>

            <h2 className="text-2xl font-bold mb-2 text-gray-900">Something went wrong!</h2>
            <p className="text-gray-600 mb-8 max-w-md">
                We encountered an error while loading this page. This might be due to missing data or a temporary glitch.
            </p>

            <div className="flex gap-4">
                <button
                    onClick={() => reset()}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    <RefreshCcw size={18} />
                    Try again
                </button>

                <button
                    onClick={hardReset}
                    className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                    Hard Reset App
                </button>
            </div>

            <details className="mt-8 text-left max-w-lg w-full bg-gray-50 p-4 rounded border border-gray-200">
                <summary className="cursor-pointer text-sm text-gray-500 font-medium">View Error Details</summary>
                <div className="mt-2 text-xs text-red-600 font-mono overflow-auto max-h-40">
                    {error.message}
                    {error.stack && <pre className="mt-2">{error.stack}</pre>}
                </div>
            </details>
        </div>
    );
}

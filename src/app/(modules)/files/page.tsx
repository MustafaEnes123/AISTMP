'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Folder, File, FileText, Image, Video, Music, ChevronRight, RefreshCw } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTranslation } from '@/lib/i18n';
import { useAppStore } from '@/stores/app-store';

interface FileItem {
    name: string;
    type: 'file' | 'directory';
    size?: number;
    extension?: string;
}

const getFileIcon = (ext?: string) => {
    if (!ext) return File;
    if (['jpg', 'png', 'gif', 'svg', 'webp'].includes(ext)) return Image;
    if (['mp4', 'mov', 'avi'].includes(ext)) return Video;
    if (['mp3', 'wav', 'ogg'].includes(ext)) return Music;
    if (['txt', 'md', 'json', 'js', 'ts'].includes(ext)) return FileText;
    return File;
};

const formatSize = (bytes?: number) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function FilesPage() {
    const { t } = useTranslation();
    const dataFolderPath = useAppStore((s) => s.config.dataFolderPath);
    const [files, setFiles] = useState<FileItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loadFiles = async () => {
        if (!dataFolderPath) return;
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`/api/files?path=${encodeURIComponent(dataFolderPath)}`);
            const data = await res.json();
            if (data.files) setFiles(data.files);
            else setError(data.error || 'Failed to load files');
        } catch {
            setError('Failed to load files');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadFiles(); }, [dataFolderPath]);

    const directories = files.filter(f => f.type === 'directory').sort((a, b) => a.name.localeCompare(b.name));
    const regularFiles = files.filter(f => f.type === 'file').sort((a, b) => a.name.localeCompare(b.name));

    return (
        <MainLayout title={t('files.title')}>
            <Card variant="filled" className="mb-6">
                <CardContent className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2 text-surface-on-variant">
                        <Folder size={18} />
                        <span className="body-medium truncate max-w-md">{dataFolderPath || 'No folder selected'}</span>
                    </div>
                    <Button variant="tonal" icon={<RefreshCw size={16} />} onClick={loadFiles} loading={loading}>
                        {t('common.refresh')}
                    </Button>
                </CardContent>
            </Card>

            {error && (
                <Card variant="outlined" className="mb-6 border-error">
                    <CardContent><p className="text-error body-medium">{error}</p></CardContent>
                </Card>
            )}

            <Card variant="filled">
                <CardHeader><CardTitle>{t('files.browser')}</CardTitle></CardHeader>
                <CardContent className="p-0">
                    {files.length === 0 && !loading && !error ? (
                        <div className="p-8 text-center text-surface-on-variant">
                            <Folder size={48} className="mx-auto mb-4 opacity-50" />
                            <p className="body-large">{t('files.empty')}</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-outline-variant">
                            {[...directories, ...regularFiles].map((file, i) => {
                                const Icon = file.type === 'directory' ? Folder : getFileIcon(file.extension);
                                return (
                                    <motion.div
                                        key={file.name}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.02 }}
                                        className="flex items-center gap-4 p-4 hover:bg-surface-on-variant/5 cursor-pointer transition-colors"
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${file.type === 'directory' ? 'bg-primary-container' : 'bg-surface-container-high'}`}>
                                            <Icon size={20} className={file.type === 'directory' ? 'text-primary-on-container' : 'text-surface-on-variant'} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="label-large text-surface-on truncate">{file.name}</p>
                                            <p className="body-small text-surface-on-variant">{file.type === 'directory' ? 'Folder' : formatSize(file.size)}</p>
                                        </div>
                                        {file.type === 'directory' && <ChevronRight size={18} className="text-surface-on-variant" />}
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </CardContent>
            </Card>
        </MainLayout>
    );
}

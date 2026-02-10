'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, Trash2, Copy, Check, Code2, Save } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button, FAB, IconButton } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { useTranslation } from '@/lib/i18n';

interface Snippet { id: string; name: string; language: string; code: string; }

const initialSnippets: Snippet[] = [
    { id: '1', name: 'Fetch API', language: 'javascript', code: "const res = await fetch('/api/data');\nconst data = await res.json();" },
    { id: '2', name: 'React State', language: 'typescript', code: "const [state, setState] = useState<Type>(initial);" },
    { id: '3', name: 'Tailwind Button', language: 'html', code: '<button class="px-4 py-2 bg-blue-500 text-white rounded-lg">Click</button>' },
];

export default function DevToolsPage() {
    const { t } = useTranslation();
    const [snippets, setSnippets] = useState<Snippet[]>(initialSnippets);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newSnippet, setNewSnippet] = useState({ name: '', language: 'javascript', code: '' });
    const [copiedId, setCopiedId] = useState<string | null>(null);

    // API Tester
    const [apiUrl, setApiUrl] = useState('https://jsonplaceholder.typicode.com/posts/1');
    const [apiMethod, setApiMethod] = useState('GET');
    const [apiResult, setApiResult] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    const handleCopy = (id: string, code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleApiTest = async () => {
        setApiLoading(true);
        try {
            const res = await fetch(apiUrl, { method: apiMethod });
            const data = await res.json();
            setApiResult(JSON.stringify(data, null, 2));
        } catch (err) {
            setApiResult(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
        } finally {
            setApiLoading(false);
        }
    };

    const handleAddSnippet = () => {
        if (!newSnippet.name.trim() || !newSnippet.code.trim()) return;
        setSnippets([...snippets, { id: Date.now().toString(), ...newSnippet }]);
        setNewSnippet({ name: '', language: 'javascript', code: '' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('devtools.title')}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* API Tester */}
                <Card variant="filled">
                    <CardHeader><CardTitle>{t('devtools.apiTester')}</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex gap-2">
                            <Select value={apiMethod} onChange={(e) => setApiMethod(e.target.value)} options={[{ value: 'GET', label: 'GET' }, { value: 'POST', label: 'POST' }, { value: 'PUT', label: 'PUT' }, { value: 'DELETE', label: 'DELETE' }]} className="w-28" />
                            <Input value={apiUrl} onChange={(e) => setApiUrl(e.target.value)} placeholder="https://api.example.com" className="flex-1" />
                            <Button variant="filled" icon={<Send size={16} />} onClick={handleApiTest} loading={apiLoading}>Send</Button>
                        </div>
                        <div className="bg-surface-container-highest rounded-xl p-4 min-h-[200px] max-h-[300px] overflow-auto">
                            <pre className="body-small text-surface-on font-mono whitespace-pre-wrap">{apiResult || 'Response will appear here...'}</pre>
                        </div>
                    </CardContent>
                </Card>

                {/* Code Snippets */}
                <Card variant="filled">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>{t('devtools.snippets')}</CardTitle>
                        <Button variant="tonal" size="sm" icon={<Plus size={16} />} onClick={() => setIsModalOpen(true)}>{t('common.add')}</Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {snippets.map((snippet, i) => (
                            <motion.div key={snippet.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                className="bg-surface-container-highest rounded-xl p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <Code2 size={16} className="text-primary" />
                                        <span className="label-large text-surface-on">{snippet.name}</span>
                                        <span className="px-2 py-0.5 rounded-full bg-surface-container label-small text-surface-on-variant">{snippet.language}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <IconButton icon={copiedId === snippet.id ? <Check size={14} /> : <Copy size={14} />} variant="standard" size="sm" onClick={() => handleCopy(snippet.id, snippet.code)} />
                                        <IconButton icon={<Trash2 size={14} />} variant="standard" size="sm" onClick={() => setSnippets(snippets.filter(s => s.id !== snippet.id))} />
                                    </div>
                                </div>
                                <pre className="body-small text-surface-on-variant font-mono whitespace-pre-wrap line-clamp-3">{snippet.code}</pre>
                            </motion.div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('devtools.newSnippet')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newSnippet.name} onChange={(e) => setNewSnippet({ ...newSnippet, name: e.target.value })} />
                    <Select label="Language" value={newSnippet.language} onChange={(e) => setNewSnippet({ ...newSnippet, language: e.target.value })}
                        options={[{ value: 'javascript', label: 'JavaScript' }, { value: 'typescript', label: 'TypeScript' }, { value: 'html', label: 'HTML' }, { value: 'css', label: 'CSS' }, { value: 'python', label: 'Python' }]} />
                    <Textarea label="Code" rows={6} value={newSnippet.code} onChange={(e) => setNewSnippet({ ...newSnippet, code: e.target.value })} className="font-mono" />
                    <div className="flex justify-end gap-3 pt-4"><Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button><Button variant="filled" onClick={handleAddSnippet}>{t('common.save')}</Button></div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

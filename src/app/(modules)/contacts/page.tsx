'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Phone, Mail, MapPin } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Contact { id: string; name: string; email: string; phone?: string; company?: string; location?: string; }

export default function ContactsPage() {
    const { t } = useTranslation();
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newContact, setNewContact] = useState({ name: '', email: '', phone: '', company: '', location: '' });

    const filtered = (contacts ?? []).filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.email.toLowerCase().includes(searchQuery.toLowerCase()));
    const grouped = filtered.reduce((acc, c) => {
        const letter = c.name[0]?.toUpperCase() ?? '#';
        acc[letter] = acc[letter] || [];
        acc[letter].push(c);
        return acc;
    }, {} as Record<string, Contact[]>);

    const handleAdd = () => {
        if (!newContact.name.trim() || !newContact.email.trim()) return;
        setContacts([...contacts, { id: Date.now().toString(), ...newContact }]);
        setNewContact({ name: '', email: '', phone: '', company: '', location: '' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('contacts.title')}>
            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-on-variant" />
                    <input type="text" placeholder={t('common.search')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-10 pl-10 pr-4 bg-surface-container-highest rounded-full placeholder-surface-on-variant focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <Button variant="filled" icon={<Plus size={18} />} onClick={() => setIsModalOpen(true)}>{t('contacts.newContact')}</Button>
            </div>

            {/* Contacts List or Empty State */}
            {(contacts ?? []).length === 0 ? (
                <EmptyState
                    title="No contacts yet"
                    description="Add your first contact to build your network"
                    actionLabel={t('contacts.newContact')}
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <div className="space-y-6">
                    {Object.keys(grouped).sort().map(letter => (
                        <div key={letter}>
                            <h2 className="title-medium text-primary mb-3 px-2">{letter}</h2>
                            <Card variant="filled">
                                <CardContent className="p-0 divide-y divide-outline-variant">
                                    {(grouped[letter] ?? []).map((contact, i) => (
                                        <motion.div key={contact.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                                            className="flex items-center gap-4 p-4 hover:bg-surface-on-variant/5 transition-colors cursor-pointer">
                                            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                                                <span className="title-medium text-primary-on-container">{contact.name.split(' ').map(n => n[0]).join('')}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="label-large text-surface-on">{contact.name}</h3>
                                                {contact.company && <p className="body-small text-surface-on-variant">{contact.company}</p>}
                                            </div>
                                            <div className="hidden md:flex items-center gap-4 text-surface-on-variant">
                                                {contact.phone && <span className="flex items-center gap-1 body-small"><Phone size={14} />{contact.phone}</span>}
                                                <span className="flex items-center gap-1 body-small"><Mail size={14} />{contact.email}</span>
                                                {contact.location && <span className="flex items-center gap-1 body-small"><MapPin size={14} />{contact.location}</span>}
                                            </div>
                                        </motion.div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            )}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('contacts.newContact')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newContact.name} onChange={(e) => setNewContact({ ...newContact, name: e.target.value })} />
                    <Input label="Email" type="email" value={newContact.email} onChange={(e) => setNewContact({ ...newContact, email: e.target.value })} />
                    <Input label="Phone" value={newContact.phone} onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })} />
                    <Input label="Company" value={newContact.company} onChange={(e) => setNewContact({ ...newContact, company: e.target.value })} />
                    <Input label="Location" value={newContact.location} onChange={(e) => setNewContact({ ...newContact, location: e.target.value })} />
                    <div className="flex justify-end gap-3 pt-4"><Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button><Button variant="filled" onClick={handleAdd}>{t('common.add')}</Button></div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

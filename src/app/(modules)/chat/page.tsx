'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Image, Paperclip } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { useTranslation } from '@/lib/i18n';

interface Message { id: string; text: string; sender: 'user' | 'other'; senderName: string; time: string; }
interface Channel { id: string; name: string; unread: number; }

const channels: Channel[] = [
    { id: '1', name: 'general', unread: 2 },
    { id: '2', name: 'engineering', unread: 0 },
    { id: '3', name: 'marketing', unread: 5 },
    { id: '4', name: 'support', unread: 1 },
];

const initialMessages: Record<string, Message[]> = {
    '1': [
        { id: '1', text: 'Hey team! Welcome to AISTMP 👋', sender: 'other', senderName: 'Sarah', time: '10:30 AM' },
        { id: '2', text: "Thanks! Excited to start using this!", sender: 'user', senderName: 'You', time: '10:32 AM' },
        { id: '3', text: 'The new dashboard looks amazing', sender: 'other', senderName: 'Mike', time: '10:35 AM' },
    ],
    '2': [{ id: '1', text: 'Sprint planning at 2pm today', sender: 'other', senderName: 'Alex', time: '9:00 AM' }],
    '3': [{ id: '1', text: 'New campaign assets ready for review', sender: 'other', senderName: 'Lisa', time: '11:00 AM' }],
    '4': [{ id: '1', text: 'Ticket #567 has been resolved', sender: 'user', senderName: 'You', time: '2:00 PM' }],
};

export default function ChatPage() {
    const { t } = useTranslation();
    const [activeChannel, setActiveChannel] = useState('1');
    const [messages, setMessages] = useState(initialMessages);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [activeChannel, messages]);

    const handleSend = () => {
        if (!newMessage.trim()) return;
        const msg: Message = { id: Date.now().toString(), text: newMessage, sender: 'user', senderName: 'You', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
        setMessages({ ...messages, [activeChannel]: [...(messages[activeChannel] || []), msg] });
        setNewMessage('');
    };

    const activeMessages = messages[activeChannel] || [];
    const activeChannelData = channels.find(c => c.id === activeChannel);

    return (
        <MainLayout title={t('chat.title')}>
            <div className="flex gap-4 h-[calc(100vh-180px)]">
                {/* Channels */}
                <Card variant="filled" className="w-64 flex-shrink-0">
                    <CardContent className="p-2">
                        <h3 className="title-small text-surface-on px-3 py-2">{t('chat.channels')}</h3>
                        <div className="space-y-1">
                            {channels.map(channel => (
                                <button
                                    key={channel.id}
                                    onClick={() => setActiveChannel(channel.id)}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${activeChannel === channel.id ? 'bg-secondary-container text-secondary-on-container' : 'text-surface-on-variant hover:bg-surface-on-variant/8'}`}
                                >
                                    <span className="label-large"># {channel.name}</span>
                                    {channel.unread > 0 && <span className="w-5 h-5 rounded-full bg-primary text-primary-on text-xs flex items-center justify-center">{channel.unread}</span>}
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Messages */}
                <Card variant="filled" className="flex-1 flex flex-col">
                    <div className="px-4 py-3 border-b border-outline-variant">
                        <h2 className="title-medium text-surface-on"># {activeChannelData?.name}</h2>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {activeMessages.map((msg, i) => (
                            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0">
                                    <span className="label-small text-primary-on-container">{msg.senderName[0]}</span>
                                </div>
                                <div className={`max-w-[70%] ${msg.sender === 'user' ? 'items-end' : ''}`}>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="label-medium text-surface-on">{msg.senderName}</span>
                                        <span className="label-small text-surface-on-variant">{msg.time}</span>
                                    </div>
                                    <div className={`px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-primary-on rounded-br-sm' : 'bg-surface-container-high text-surface-on rounded-bl-sm'}`}>
                                        <p className="body-medium">{msg.text}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t border-outline-variant">
                        <div className="flex items-center gap-2">
                            <button className="p-2 rounded-full hover:bg-surface-on-variant/8"><Paperclip size={20} className="text-surface-on-variant" /></button>
                            <button className="p-2 rounded-full hover:bg-surface-on-variant/8"><Image size={20} className="text-surface-on-variant" /></button>
                            <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder={t('chat.placeholder')} className="flex-1 h-10 px-4 bg-surface-container-highest rounded-full placeholder-surface-on-variant focus:outline-none focus:ring-2 focus:ring-primary" />
                            <button onClick={handleSend} disabled={!newMessage.trim()} className="w-10 h-10 rounded-full bg-primary hover:bg-primary/90 disabled:opacity-50 flex items-center justify-center">
                                <Send size={18} className="text-primary-on" />
                            </button>
                        </div>
                    </div>
                </Card>
            </div>
        </MainLayout>
    );
}

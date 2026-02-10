'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, FAB, IconButton } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { useTranslation } from '@/lib/i18n';

interface Event { id: string; title: string; date: string; time?: string; color: string; }

const initialEvents: Event[] = [
    { id: '1', title: 'Team Meeting', date: '2024-02-12', time: '10:00', color: 'bg-blue-500' },
    { id: '2', title: 'Project Review', date: '2024-02-15', time: '14:00', color: 'bg-green-500' },
    { id: '3', title: 'Client Call', date: '2024-02-18', time: '11:00', color: 'bg-purple-500' },
    { id: '4', title: 'Sprint Planning', date: '2024-02-22', time: '09:00', color: 'bg-orange-500' },
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const COLORS = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500'];

export default function CalendarPage() {
    const { t } = useTranslation();
    const [events, setEvents] = useState<Event[]>(initialEvents);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', date: '', time: '', color: 'bg-blue-500' });

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

    const days = Array.from({ length: 42 }, (_, i) => {
        const day = i - firstDay + 1;
        if (day < 1 || day > daysInMonth) return null;
        return day;
    });

    const getEventsForDay = (day: number) => {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return events.filter(e => e.date === dateStr);
    };

    const handleAdd = () => {
        if (!newEvent.title.trim() || !newEvent.date) return;
        setEvents([...events, { id: Date.now().toString(), ...newEvent }]);
        setNewEvent({ title: '', date: '', time: '', color: 'bg-blue-500' });
        setIsModalOpen(false);
    };

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    return (
        <MainLayout title={t('calendar.title')}>
            <Card variant="filled">
                <CardContent>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="headline-small text-surface-on">{monthName}</h2>
                        <div className="flex items-center gap-2">
                            <IconButton icon={<ChevronLeft size={20} />} variant="standard" onClick={prevMonth} />
                            <IconButton icon={<ChevronRight size={20} />} variant="standard" onClick={nextMonth} />
                        </div>
                    </div>

                    {/* Day Headers */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {DAYS.map(day => (
                            <div key={day} className="text-center p-2 label-large text-surface-on-variant">{day}</div>
                        ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1">
                        {days.map((day, i) => {
                            const dayEvents = day ? getEventsForDay(day) : [];
                            const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
                            return (
                                <div
                                    key={i}
                                    className={`min-h-[100px] p-2 rounded-xl transition-colors ${day ? 'bg-surface-container-high hover:bg-surface-on-variant/10' : ''}`}
                                >
                                    {day && (
                                        <>
                                            <span className={`label-large ${isToday ? 'w-7 h-7 rounded-full bg-primary text-primary-on flex items-center justify-center' : 'text-surface-on'}`}>
                                                {day}
                                            </span>
                                            <div className="mt-1 space-y-1">
                                                {dayEvents.slice(0, 2).map(event => (
                                                    <motion.div key={event.id} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className={`px-2 py-1 rounded text-white label-small truncate ${event.color}`}>
                                                        {event.title}
                                                    </motion.div>
                                                ))}
                                                {dayEvents.length > 2 && <span className="label-small text-surface-on-variant">+{dayEvents.length - 2} more</span>}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('calendar.newEvent')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} />
                    <Input label={t('common.date')} type="date" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} />
                    <Input label="Time" type="time" value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })} />
                    <div>
                        <label className="label-medium text-surface-on-variant block mb-2">Color</label>
                        <div className="flex gap-2">
                            {COLORS.map(color => (
                                <button key={color} onClick={() => setNewEvent({ ...newEvent, color })} className={`w-8 h-8 rounded-full ${color} ${newEvent.color === color ? 'ring-2 ring-offset-2 ring-primary' : ''}`} />
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4"><Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button><Button variant="filled" onClick={handleAdd}>{t('common.add')}</Button></div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

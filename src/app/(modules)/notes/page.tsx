'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, StickyNote as StickyIcon, Trash2, Clock } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StickyNote } from '@/components/ui/Card';
import { Button, FAB, IconButton } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { useTranslation } from '@/lib/i18n';

interface Note {
    id: string;
    title: string;
    content: string;
    color: 'yellow' | 'pink' | 'green' | 'orange' | 'blue';
    updatedAt: string;
}

const initialNotes: Note[] = [
    { id: '1', title: 'Project Ideas', content: 'New app features to explore:\n- AI integration\n- Mobile support\n- Real-time sync', color: 'yellow', updatedAt: '2024-02-08T10:30:00' },
    { id: '2', title: 'Meeting Notes', content: 'Q1 planning meeting:\n- Review objectives\n- Assign tasks\n- Set deadlines', color: 'pink', updatedAt: '2024-02-07T14:15:00' },
    { id: '3', title: 'Quick Tips', content: 'Productivity tips:\n1. Time blocking\n2. Pomodoro technique\n3. Daily standup', color: 'green', updatedAt: '2024-02-06T09:00:00' },
    { id: '4', title: 'Book Recommendations', content: '📚 Reading List:\n- Deep Work\n- Atomic Habits\n- The Lean Startup', color: 'orange', updatedAt: '2024-02-05T16:00:00' },
    { id: '5', title: 'Weekend Plans', content: '🎉 Fun stuff:\n- Hiking trip\n- Movie night\n- Brunch with friends', color: 'blue', updatedAt: '2024-02-04T11:00:00' },
];

const colorOptions: Note['color'][] = ['yellow', 'pink', 'green', 'orange', 'blue'];

export default function NotesPage() {
    const { t } = useTranslation();
    const [notes, setNotes] = useState<Note[]>(initialNotes);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [newNote, setNewNote] = useState<Omit<Note, 'id' | 'updatedAt'>>({ title: '', content: '', color: 'yellow' });

    const handleSave = () => {
        if (!newNote.title.trim()) return;
        if (editingNote) {
            setNotes(notes.map(n => n.id === editingNote.id ? { ...n, ...newNote, updatedAt: new Date().toISOString() } : n));
        } else {
            setNotes([{ id: Date.now().toString(), ...newNote, updatedAt: new Date().toISOString() }, ...notes]);
        }
        setNewNote({ title: '', content: '', color: 'yellow' });
        setEditingNote(null);
        setIsModalOpen(false);
    };

    const handleEdit = (note: Note) => {
        setEditingNote(note);
        setNewNote({ title: note.title, content: note.content, color: note.color });
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => setNotes(notes.filter(n => n.id !== id));

    const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    return (
        <MainLayout title={t('sidebar.notes')}>
            <h1 className="font-heading text-3xl text-pencil mb-6">{t('notes.title')} 📝</h1>

            {/* Notes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {notes.map((note, i) => (
                    <motion.div
                        key={note.id}
                        initial={{ opacity: 0, scale: 0.9, rotate: i % 3 - 1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <StickyNote
                            color={note.color}
                            rotate={i % 5 - 2}
                            className="p-4 min-h-[180px] cursor-pointer relative group"
                        >
                            <div onClick={() => handleEdit(note)}>
                                <h3 className="font-heading text-xl text-pencil mb-2 pr-8">{note.title}</h3>
                                <p className="font-body text-pencil/80 whitespace-pre-wrap line-clamp-6">{note.content}</p>
                            </div>

                            {/* Delete Button */}
                            <button
                                onClick={(e) => { e.stopPropagation(); handleDelete(note.id); }}
                                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/50 rounded"
                            >
                                <Trash2 size={16} className="text-pencil/60" strokeWidth={2.5} />
                            </button>

                            {/* Date */}
                            <div className="absolute bottom-3 left-4 flex items-center gap-1 text-pencil/50">
                                <Clock size={12} strokeWidth={2.5} />
                                <span className="font-body text-xs">{formatDate(note.updatedAt)}</span>
                            </div>
                        </StickyNote>
                    </motion.div>
                ))}
            </div>

            {/* Add/Edit Note Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingNote(null); setNewNote({ title: '', content: '', color: 'yellow' }); }}
                title={editingNote ? t('notes.editNote') : t('notes.newNote')}
            >
                <div className="space-y-4">
                    <Input
                        label={t('common.name')}
                        value={newNote.title}
                        onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                    />
                    <Textarea
                        label="Content"
                        rows={6}
                        value={newNote.content}
                        onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                    />
                    <div>
                        <label className="block font-heading text-lg text-pencil mb-2">Color</label>
                        <div className="flex gap-3">
                            {colorOptions.map((color) => {
                                const bgColors = { yellow: 'bg-postit-yellow', pink: 'bg-marker-pink', green: 'bg-marker-green', orange: 'bg-marker-orange', blue: 'bg-blue-100' };
                                return (
                                    <button
                                        key={color}
                                        onClick={() => setNewNote({ ...newNote, color })}
                                        className={`w-10 h-10 rounded-wobbly-sm border-2 transition-all ${bgColors[color]} ${newNote.color === color ? 'border-pencil shadow-sketch-sm scale-110' : 'border-transparent hover:scale-105'
                                            }`}
                                    />
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="default" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button>
                        <Button variant="primary" onClick={handleSave}>{t('common.save')}</Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

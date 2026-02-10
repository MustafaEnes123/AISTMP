'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, List, LayoutGrid, GripVertical, Circle, CheckCircle2 } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, StickyNote } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { EmptyState, EmptyColumnState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

// Trigger rebuild
interface Task {
    id: string;
    title: string;
    description?: string;
    status: 'todo' | 'inprogress' | 'done';
    priority: 'low' | 'medium' | 'high';
}

const columns = [
    { id: 'todo', title: 'To Do 📝', color: 'yellow' as const },
    { id: 'inprogress', title: 'In Progress ✏️', color: 'orange' as const },
    { id: 'done', title: 'Done ✅', color: 'green' as const },
];

const priorityConfig = {
    low: { label: 'Low', class: 'text-pencil/60' },
    medium: { label: 'Medium', class: 'text-ballpoint-blue' },
    high: { label: 'High', class: 'text-correction-red font-bold' },
};

export default function TasksPage() {
    const { t } = useTranslation();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [view, setView] = useState<'kanban' | 'list'>('kanban');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium' as Task['priority'] });

    const handleAddTask = () => {
        if (!newTask.title.trim()) return;
        setTasks([...tasks, { id: Date.now().toString(), ...newTask, status: 'todo' }]);
        setNewTask({ title: '', description: '', priority: 'medium' });
        setIsModalOpen(false);
    };

    const moveTask = (taskId: string, newStatus: Task['status']) => {
        setTasks((tasks ?? []).map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    };

    return (
        <MainLayout title={t('sidebar.tasks')}>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-heading text-3xl text-pencil">{t('tasks.title')} ✏️</h1>
                <div className="flex items-center gap-2">
                    <div className="flex bg-white border-2 border-pencil rounded-wobbly-sm shadow-sketch-sm overflow-hidden">
                        <button
                            onClick={() => setView('kanban')}
                            className={`px-3 py-2 flex items-center gap-1 transition-colors ${view === 'kanban' ? 'bg-postit-yellow' : 'hover:bg-pencil/5'}`}
                        >
                            <LayoutGrid size={18} strokeWidth={2.5} />
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={`px-3 py-2 flex items-center gap-1 transition-colors ${view === 'list' ? 'bg-postit-yellow' : 'hover:bg-pencil/5'}`}
                        >
                            <List size={18} strokeWidth={2.5} />
                        </button>
                    </div>
                    <Button variant="primary" icon={<Plus size={18} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)}>
                        {t('tasks.addTask')}
                    </Button>
                </div>
            </div>

            {/* Kanban View */}
            {view === 'kanban' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {columns.map((column, colIdx) => {
                        const columnTasks = (tasks ?? []).filter(t => t.status === column.id);
                        return (
                            <motion.div
                                key={column.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: colIdx * 0.1 }}
                            >
                                <Card variant="sketch" className="min-h-[400px]">
                                    <div className="p-4 border-b-2 border-dashed border-pencil/30">
                                        <h2 className="font-heading text-xl text-pencil">{column.title}</h2>
                                        <span className="font-body text-pencil/50">
                                            {columnTasks.length} tasks
                                        </span>
                                    </div>
                                    <CardContent className="space-y-3 p-3">
                                        {columnTasks.length === 0 ? (
                                            <EmptyColumnState
                                                title="No tasks"
                                                onAction={() => setIsModalOpen(true)}
                                            />
                                        ) : (
                                            columnTasks.map((task, i) => (
                                                <motion.div
                                                    key={task.id}
                                                    initial={{ opacity: 0, rotate: i % 2 === 0 ? -1 : 1 }}
                                                    animate={{ opacity: 1 }}
                                                    transition={{ delay: 0.2 + i * 0.05 }}
                                                >
                                                    <StickyNote color={column.color} rotate={i % 2 === 0 ? -1 : 1} className="p-4">
                                                        <div className="flex items-start gap-2">
                                                            <GripVertical size={16} className="text-pencil/40 mt-1 cursor-grab" strokeWidth={2.5} />
                                                            <div className="flex-1">
                                                                <p className="font-body text-lg text-pencil font-medium">{task.title}</p>
                                                                {task.description && (
                                                                    <p className="font-body text-sm text-pencil/60 mt-1">{task.description}</p>
                                                                )}
                                                                <p className={`font-body text-sm mt-2 ${priorityConfig[task.priority].class}`}>
                                                                    {priorityConfig[task.priority].label} priority
                                                                </p>
                                                            </div>
                                                        </div>
                                                        {/* Quick status buttons */}
                                                        <div className="flex gap-1 mt-3 pt-2 border-t border-pencil/20">
                                                            {columns.filter(c => c.id !== column.id).map(c => (
                                                                <button
                                                                    key={c.id}
                                                                    onClick={() => moveTask(task.id, c.id as Task['status'])}
                                                                    className="font-body text-xs text-pencil/50 hover:text-pencil px-2 py-1 rounded hover:bg-white/50 transition-colors"
                                                                >
                                                                    → {c.title.split(' ')[0]}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </StickyNote>
                                                </motion.div>
                                            ))
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            )}

            {/* List View */}
            {view === 'list' && (
                <Card variant="sketch">
                    <CardContent className="p-0 notebook-lines">
                        {(tasks ?? []).length === 0 ? (
                            <EmptyState
                                title="No tasks yet"
                                description="Create your first task to start organizing your work"
                                actionLabel={t('tasks.addTask')}
                                onAction={() => setIsModalOpen(true)}
                            />
                        ) : (
                            (tasks ?? []).map((task, i) => (
                                <motion.div
                                    key={task.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-center gap-4 px-4 py-3 hover:bg-pencil/5 transition-colors border-b border-pencil/10 last:border-0"
                                    style={{ minHeight: '48px' }}
                                >
                                    <button
                                        onClick={() => moveTask(task.id, task.status === 'done' ? 'todo' : 'done')}
                                        className="flex-shrink-0"
                                    >
                                        {task.status === 'done' ? (
                                            <CheckCircle2 size={22} className="text-green-600" strokeWidth={2.5} />
                                        ) : (
                                            <Circle size={22} className="text-pencil/40" strokeWidth={2.5} />
                                        )}
                                    </button>
                                    <div className="flex-1">
                                        <p className={`font-body text-lg ${task.status === 'done' ? 'line-through text-pencil/50' : 'text-pencil'}`}>
                                            {task.title}
                                        </p>
                                    </div>
                                    <span className={`font-body text-sm ${priorityConfig[task.priority].class}`}>
                                        {priorityConfig[task.priority].label}
                                    </span>
                                    <span className="font-body text-sm text-pencil/50 px-2 py-1 bg-pencil/5 rounded">
                                        {columns.find(c => c.id === task.status)?.title}
                                    </span>
                                </motion.div>
                            ))
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Add Task Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('tasks.addTask')}>
                <div className="space-y-4">
                    <Input
                        label={t('common.name')}
                        placeholder="Enter task title..."
                        value={newTask.title}
                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    />
                    <Textarea
                        label={t('common.description')}
                        placeholder="Add details..."
                        value={newTask.description}
                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                        rows={3}
                    />
                    <Select
                        label="Priority"
                        value={newTask.priority}
                        onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Task['priority'] })}
                        options={[
                            { value: 'low', label: 'Low' },
                            { value: 'medium', label: 'Medium' },
                            { value: 'high', label: 'High' },
                        ]}
                    />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="default" onClick={() => setIsModalOpen(false)}>
                            {t('common.cancel')}
                        </Button>
                        <Button variant="primary" onClick={handleAddTask}>
                            {t('common.add')}
                        </Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

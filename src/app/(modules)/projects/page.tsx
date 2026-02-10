'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, FolderKanban, Users } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Project {
    id: string;
    name: string;
    description: string;
    status: 'planning' | 'active' | 'on-hold' | 'completed';
    progress: number;
    team: string[];
    startDate: string;
    endDate?: string;
}

const statusConfig = {
    planning: { color: 'bg-blue-500', label: 'Planning' },
    active: { color: 'bg-green-500', label: 'Active' },
    'on-hold': { color: 'bg-yellow-500', label: 'On Hold' },
    completed: { color: 'bg-gray-500', label: 'Completed' },
};

export default function ProjectsPage() {
    const { t } = useTranslation();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProject, setNewProject] = useState({ name: '', description: '', status: 'planning' as Project['status'], startDate: '' });

    const handleAddProject = () => {
        if (!newProject.name.trim()) return;
        const project: Project = {
            id: Date.now().toString(),
            ...newProject,
            progress: 0,
            team: [],
        };
        setProjects([...projects, project]);
        setNewProject({ name: '', description: '', status: 'planning', startDate: '' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('projects.title')}>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {(['planning', 'active', 'on-hold', 'completed'] as const).map((status) => (
                    <Card key={status} variant="filled">
                        <CardContent className="text-center">
                            <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${statusConfig[status].color}`} />
                            <p className="headline-small text-surface-on">{(projects ?? []).filter(p => p.status === status).length}</p>
                            <p className="label-small text-surface-on-variant">{t(`projects.${status === 'on-hold' ? 'onHold' : status}`)}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Projects Grid or Empty State */}
            {(projects ?? []).length === 0 ? (
                <EmptyState
                    title="No projects yet"
                    description="Create your first project to start tracking progress"
                    actionLabel={t('projects.newProject')}
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(projects ?? []).map((project, index) => (
                        <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                            <Card variant="elevated" className="hover:shadow-elevation-2 transition-shadow">
                                <CardContent>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
                                                <FolderKanban size={20} className="text-primary-on-container" />
                                            </div>
                                            <div>
                                                <h3 className="title-medium text-surface-on">{project.name}</h3>
                                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full label-small ${statusConfig[project.status].color} text-white`}>
                                                    {t(`projects.${project.status === 'on-hold' ? 'onHold' : project.status}`)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="body-small text-surface-on-variant mb-4 line-clamp-2">{project.description}</p>

                                    {/* Progress */}
                                    <div className="mb-4">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="label-small text-surface-on-variant">{t('projects.progress')}</span>
                                            <span className="label-medium text-surface-on">{project.progress}%</span>
                                        </div>
                                        <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${project.progress}%` }} transition={{ duration: 0.8, delay: index * 0.1 }}
                                                className="h-full bg-primary rounded-full" />
                                        </div>
                                    </div>

                                    {/* Team */}
                                    <div className="flex items-center gap-2">
                                        <Users size={16} className="text-surface-on-variant" />
                                        <div className="flex -space-x-2">
                                            {(project.team ?? []).slice(0, 3).map((member, i) => (
                                                <div key={i} className="w-6 h-6 rounded-full bg-secondary-container border-2 border-surface flex items-center justify-center">
                                                    <span className="label-small text-secondary-on-container">{member[0]}</span>
                                                </div>
                                            ))}
                                            {(project.team ?? []).length > 3 && <span className="label-small text-surface-on-variant ml-2">+{project.team.length - 3}</span>}
                                        </div>
                                        {(project.team ?? []).length === 0 && <span className="label-small text-surface-on-variant">No team assigned</span>}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('projects.newProject')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newProject.name} onChange={(e) => setNewProject({ ...newProject, name: e.target.value })} />
                    <Textarea label={t('common.description')} value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
                    <Input label={t('projects.startDate')} type="date" value={newProject.startDate} onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })} />
                    <Select label={t('common.status')} value={newProject.status} onChange={(e) => setNewProject({ ...newProject, status: e.target.value as Project['status'] })}
                        options={[{ value: 'planning', label: t('projects.planning') }, { value: 'active', label: t('projects.active') }]} />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button>
                        <Button variant="filled" onClick={handleAddProject}>{t('common.add')}</Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

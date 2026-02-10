'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Mail } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StickyNote } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    status: 'active' | 'away' | 'offline';
}

const statusColors = { active: 'bg-green-500', away: 'bg-yellow-500', offline: 'bg-gray-400' };
const stickyColors: ('yellow' | 'pink' | 'green' | 'orange' | 'blue')[] = ['yellow', 'pink', 'green', 'orange', 'blue'];

export default function HRPage() {
    const { t } = useTranslation();
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newEmployee, setNewEmployee] = useState({ name: '', role: '', department: 'Engineering', email: '' });

    const filtered = (employees ?? []).filter(e =>
        e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAdd = () => {
        if (!newEmployee.name.trim()) return;
        setEmployees([...employees, { id: Date.now().toString(), ...newEmployee, status: 'active' }]);
        setNewEmployee({ name: '', role: '', department: 'Engineering', email: '' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('sidebar.hr')}>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-heading text-3xl text-pencil">{t('hr.title')} 👥</h1>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil/50" strokeWidth={2.5} />
                        <input
                            type="text"
                            placeholder={t('common.search')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-56 h-10 pl-10 pr-4 bg-white border-2 border-pencil rounded-wobbly-sm font-body text-lg placeholder-pencil/40 focus:outline-none focus:border-ballpoint-blue focus:shadow-sketch-blue transition-all"
                        />
                    </div>
                    <Button variant="primary" icon={<Plus size={18} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)}>
                        {t('hr.addEmployee')}
                    </Button>
                </div>
            </div>

            {/* Employee Grid or Empty State */}
            {filtered.length === 0 ? (
                <EmptyState
                    title="No team members yet"
                    description="Add your first employee to build your team roster"
                    actionLabel={t('hr.addEmployee')}
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((employee, i) => (
                        <motion.div
                            key={employee.id}
                            initial={{ opacity: 0, y: 20, rotate: i % 2 === 0 ? -2 : 2 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <StickyNote color={stickyColors[i % stickyColors.length]} rotate={i % 3 - 1} className="p-5">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-wobbly-sm bg-white border-2 border-pencil shadow-sketch-sm flex items-center justify-center flex-shrink-0">
                                        <span className="font-heading text-xl text-pencil">
                                            {employee.name.split(' ').map(n => n[0]).join('')}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-heading text-xl text-pencil">{employee.name}</h3>
                                            <div className={`w-2.5 h-2.5 rounded-full ${statusColors[employee.status]}`} />
                                        </div>
                                        <p className="font-body text-pencil/70">{employee.role}</p>
                                    </div>
                                </div>
                                <div className="mt-4 space-y-1">
                                    <p className="font-body text-sm text-pencil/60 flex items-center gap-2">
                                        <Mail size={14} strokeWidth={2.5} /> {employee.email}
                                    </p>
                                    <p className="font-body text-sm">
                                        <span className="inline-block px-2 py-0.5 bg-white/50 border border-pencil/30 rounded font-body text-sm">
                                            {employee.department}
                                        </span>
                                    </p>
                                </div>
                            </StickyNote>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Add Employee Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('hr.addEmployee')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newEmployee.name} onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })} />
                    <Input label="Role" value={newEmployee.role} onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })} />
                    <Input label="Email" type="email" value={newEmployee.email} onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })} />
                    <Select label="Department" value={newEmployee.department} onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}
                        options={[{ value: 'Engineering', label: 'Engineering' }, { value: 'Design', label: 'Design' }, { value: 'Product', label: 'Product' }, { value: 'Marketing', label: 'Marketing' }]} />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="default" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button>
                        <Button variant="primary" onClick={handleAdd}>{t('common.add')}</Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} strokeWidth={2.5} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

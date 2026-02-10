'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Package, AlertTriangle, Search } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, FAB } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/EmptyState';
import { useTranslation } from '@/lib/i18n';

interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    price: number;
    stock: number;
    minStock: number;
}

export default function InventoryPage() {
    const { t } = useTranslation();
    const [products, setProducts] = useState<Product[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', sku: '', category: 'Electronics', price: '', stock: '', minStock: '10' });

    const lowStockProducts = (products ?? []).filter(p => p.stock < p.minStock);
    const totalValue = (products ?? []).reduce((sum, p) => sum + (p.price * p.stock), 0);

    const filteredProducts = (products ?? []).filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddProduct = () => {
        if (!newProduct.name.trim()) return;
        const product: Product = {
            id: Date.now().toString(),
            name: newProduct.name,
            sku: newProduct.sku,
            category: newProduct.category,
            price: parseFloat(newProduct.price) || 0,
            stock: parseInt(newProduct.stock) || 0,
            minStock: parseInt(newProduct.minStock) || 10,
        };
        setProducts([...products, product]);
        setNewProduct({ name: '', sku: '', category: 'Electronics', price: '', stock: '', minStock: '10' });
        setIsModalOpen(false);
    };

    return (
        <MainLayout title={t('inventory.title')}>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center">
                            <Package size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="headline-small text-surface-on">{(products ?? []).length}</p>
                            <p className="label-medium text-surface-on-variant">{t('inventory.products')}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card variant="filled">
                    <CardContent className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center">
                            <AlertTriangle size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="headline-small text-surface-on">{lowStockProducts.length}</p>
                            <p className="label-medium text-surface-on-variant">{t('inventory.lowStock')}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card variant="filled">
                    <CardContent>
                        <p className="headline-small text-surface-on">${totalValue.toLocaleString()}</p>
                        <p className="label-medium text-surface-on-variant">Total Value</p>
                    </CardContent>
                </Card>
            </div>

            {/* Search & Add */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-on-variant" />
                    <input type="text" placeholder={t('common.search')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-10 pl-10 pr-4 bg-surface-container-highest rounded-full placeholder-surface-on-variant focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <Button variant="filled" icon={<Plus size={18} />} onClick={() => setIsModalOpen(true)}>{t('inventory.newProduct')}</Button>
            </div>

            {/* Products Table or Empty State */}
            {(products ?? []).length === 0 ? (
                <EmptyState
                    title="No products yet"
                    description="Add your first product to start tracking inventory"
                    actionLabel={t('inventory.newProduct')}
                    onAction={() => setIsModalOpen(true)}
                />
            ) : (
                <Card variant="filled">
                    <CardContent className="p-0 overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                            <thead>
                                <tr className="border-b border-outline-variant">
                                    <th className="text-left p-4 label-large text-surface-on-variant">{t('common.name')}</th>
                                    <th className="text-left p-4 label-large text-surface-on-variant">{t('inventory.sku')}</th>
                                    <th className="text-left p-4 label-large text-surface-on-variant">{t('inventory.category')}</th>
                                    <th className="text-right p-4 label-large text-surface-on-variant">{t('inventory.price')}</th>
                                    <th className="text-right p-4 label-large text-surface-on-variant">{t('inventory.stock')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((product) => (
                                    <tr key={product.id} className="border-b border-outline-variant last:border-0 hover:bg-surface-on-variant/5">
                                        <td className="p-4 label-large text-surface-on">{product.name}</td>
                                        <td className="p-4 body-medium text-surface-on-variant">{product.sku}</td>
                                        <td className="p-4"><span className="px-2 py-1 rounded-full bg-surface-container-high label-small">{product.category}</span></td>
                                        <td className="p-4 text-right label-medium text-surface-on">${product.price}</td>
                                        <td className="p-4 text-right">
                                            <span className={`label-medium ${product.stock < product.minStock ? 'text-error' : 'text-surface-on'}`}>
                                                {product.stock} {product.stock < product.minStock && <AlertTriangle size={14} className="inline ml-1" />}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            )}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('inventory.newProduct')}>
                <div className="space-y-4">
                    <Input label={t('common.name')} value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
                    <Input label={t('inventory.sku')} value={newProduct.sku} onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })} />
                    <Select label={t('inventory.category')} value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                        options={[{ value: 'Electronics', label: 'Electronics' }, { value: 'Accessories', label: 'Accessories' }, { value: 'Furniture', label: 'Furniture' }]} />
                    <div className="grid grid-cols-2 gap-4">
                        <Input label={t('inventory.price')} type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} />
                        <Input label={t('inventory.stock')} type="number" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="text" onClick={() => setIsModalOpen(false)}>{t('common.cancel')}</Button>
                        <Button variant="filled" onClick={handleAddProduct}>{t('common.add')}</Button>
                    </div>
                </div>
            </Modal>

            <FAB icon={<Plus size={24} />} onClick={() => setIsModalOpen(true)} />
        </MainLayout>
    );
}

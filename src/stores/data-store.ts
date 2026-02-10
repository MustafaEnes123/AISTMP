import { create } from 'zustand';

export interface DataItem {
    id: string;
    createdAt: string;
    updatedAt: string;
    [key: string]: unknown;
}

interface DataState<T extends DataItem> {
    items: T[];
    isLoading: boolean;
    error: string | null;
}

interface DataActions<T extends DataItem> {
    setItems: (items: T[]) => void;
    addItem: (item: T) => void;
    updateItem: (id: string, updates: Partial<T>) => void;
    removeItem: (id: string) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    reset: () => void;
}

type DataStore<T extends DataItem> = DataState<T> & DataActions<T>;

const createInitialState = <T extends DataItem>(): DataState<T> => ({
    items: [],
    isLoading: false,
    error: null,
});

export function createDataStore<T extends DataItem>() {
    return create<DataStore<T>>((set) => ({
        ...createInitialState<T>(),

        setItems: (items) => set({ items, isLoading: false, error: null }),

        addItem: (item) =>
            set((state) => ({ items: [...state.items, item] })),

        updateItem: (id, updates) =>
            set((state) => ({
                items: state.items.map((item) =>
                    item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
                ),
            })),

        removeItem: (id) =>
            set((state) => ({
                items: state.items.filter((item) => item.id !== id),
            })),

        setLoading: (isLoading) => set({ isLoading }),

        setError: (error) => set({ error, isLoading: false }),

        reset: () => set(createInitialState<T>()),
    }));
}

// Pre-created stores for each module
export interface Task extends DataItem {
    title: string;
    description: string;
    status: 'todo' | 'in-progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    dueDate?: string;
    assignee?: string;
}

export interface Employee extends DataItem {
    name: string;
    email: string;
    role: string;
    department: string;
    status: 'active' | 'away' | 'offline';
    avatar?: string;
    phone?: string;
}

export interface Customer extends DataItem {
    name: string;
    email: string;
    company: string;
    phone?: string;
    status: 'lead' | 'prospect' | 'customer' | 'churned';
    value?: number;
    notes?: string;
}

export interface Product extends DataItem {
    name: string;
    sku: string;
    category: string;
    price: number;
    stock: number;
    minStock: number;
    description?: string;
}

export interface Project extends DataItem {
    name: string;
    description: string;
    status: 'planning' | 'active' | 'on-hold' | 'completed';
    startDate: string;
    endDate?: string;
    progress: number;
    team: string[];
}

export interface Order extends DataItem {
    customerName: string;
    customerId: string;
    items: { productId: string; quantity: number; price: number }[];
    total: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
}

export interface Expense extends DataItem {
    description: string;
    amount: number;
    category: string;
    date: string;
    vendor?: string;
    receipt?: string;
}

export interface Ticket extends DataItem {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    status: 'open' | 'in-progress' | 'resolved' | 'closed';
    assignee?: string;
    customerEmail?: string;
}

export interface Event extends DataItem {
    title: string;
    description?: string;
    startDate: string;
    endDate: string;
    allDay: boolean;
    color?: string;
    attendees?: string[];
}

export interface Note extends DataItem {
    title: string;
    content: string;
    tags?: string[];
    pinned?: boolean;
}

export interface Message extends DataItem {
    senderId: string;
    senderName: string;
    content: string;
    channelId: string;
}

export interface Contact extends DataItem {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    address?: string;
    tags?: string[];
}

export interface Campaign extends DataItem {
    name: string;
    description: string;
    status: 'draft' | 'scheduled' | 'active' | 'paused' | 'completed';
    startDate?: string;
    endDate?: string;
    budget?: number;
    channel: string;
}

export interface Snippet extends DataItem {
    title: string;
    language: string;
    code: string;
    description?: string;
    tags?: string[];
}

// Store instances
export const useTaskStore = createDataStore<Task>();
export const useEmployeeStore = createDataStore<Employee>();
export const useCustomerStore = createDataStore<Customer>();
export const useProductStore = createDataStore<Product>();
export const useProjectStore = createDataStore<Project>();
export const useOrderStore = createDataStore<Order>();
export const useExpenseStore = createDataStore<Expense>();
export const useTicketStore = createDataStore<Ticket>();
export const useEventStore = createDataStore<Event>();
export const useNoteStore = createDataStore<Note>();
export const useMessageStore = createDataStore<Message>();
export const useContactStore = createDataStore<Contact>();
export const useCampaignStore = createDataStore<Campaign>();
export const useSnippetStore = createDataStore<Snippet>();

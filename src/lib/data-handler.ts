import { useAppStore } from '@/stores/app-store';

export interface DataHandlerOptions {
    module: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

// Generate unique IDs
export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Get timestamp
export function getTimestamp(): string {
    return new Date().toISOString();
}

// Generic data handler for CRUD operations via API routes
export class DataHandler<T extends { id: string }> {
    private module: string;

    constructor(options: DataHandlerOptions) {
        this.module = options.module;
    }

    private getDataFolderPath(): string {
        // Access store outside of React component
        const state = useAppStore.getState();
        return state.config.dataFolderPath;
    }

    async getAll(): Promise<ApiResponse<T[]>> {
        try {
            const response = await fetch(`/api/data?module=${this.module}`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });

            const result = await response.json();
            return result;
        } catch (error) {
            return { success: false, error: String(error) };
        }
    }

    async getById(id: string): Promise<ApiResponse<T | null>> {
        try {
            const response = await fetch(`/api/data?module=${this.module}&id=${id}`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });

            const result = await response.json();
            return result;
        } catch (error) {
            return { success: false, error: String(error) };
        }
    }

    async create(data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<T>> {
        try {
            const newItem = {
                ...data,
                id: generateId(),
                createdAt: getTimestamp(),
                updatedAt: getTimestamp(),
            };

            const response = await fetch('/api/data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    module: this.module,
                    data: newItem,
                    action: 'create',
                }),
            });

            const result = await response.json();
            return result;
        } catch (error) {
            return { success: false, error: String(error) };
        }
    }

    async update(id: string, updates: Partial<T>): Promise<ApiResponse<T>> {
        try {
            const response = await fetch('/api/data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    module: this.module,
                    id,
                    data: { ...updates, updatedAt: getTimestamp() },
                    action: 'update',
                }),
            });

            const result = await response.json();
            return result;
        } catch (error) {
            return { success: false, error: String(error) };
        }
    }

    async delete(id: string): Promise<ApiResponse<boolean>> {
        try {
            const response = await fetch('/api/data', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    module: this.module,
                    id,
                }),
            });

            const result = await response.json();
            return result;
        } catch (error) {
            return { success: false, error: String(error) };
        }
    }
}

// Pre-created handlers for each module
export const taskHandler = new DataHandler({ module: 'tasks' });
export const employeeHandler = new DataHandler({ module: 'employees' });
export const customerHandler = new DataHandler({ module: 'customers' });
export const productHandler = new DataHandler({ module: 'products' });
export const projectHandler = new DataHandler({ module: 'projects' });
export const orderHandler = new DataHandler({ module: 'orders' });
export const expenseHandler = new DataHandler({ module: 'expenses' });
export const ticketHandler = new DataHandler({ module: 'tickets' });
export const eventHandler = new DataHandler({ module: 'events' });
export const noteHandler = new DataHandler({ module: 'notes' });
export const messageHandler = new DataHandler({ module: 'messages' });
export const contactHandler = new DataHandler({ module: 'contacts' });
export const campaignHandler = new DataHandler({ module: 'campaigns' });
export const snippetHandler = new DataHandler({ module: 'snippets' });

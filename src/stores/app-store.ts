// ... imports
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ============================================
// TYPES
// ============================================

export type Language = 'en' | 'tr' | 'fr' | 'it' | 'de' | 'es';
export type ColorMode = 'light' | 'dark' | 'system';
export type DesignTheme = 'sketch' | 'swiss';
export type WorkspaceType = 'individual' | 'business';

// Version for data reset detection
const CURRENT_VERSION = '3.0.0';
const MAX_WORKSPACES = 10;

// ============================================
// INTERFACES
// ============================================

export interface Workspace {
    id: string;
    name: string;
    type: WorkspaceType;
    createdAt: string;
    color?: string;
}

export interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
    date: string;
    category: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: 'todo' | 'inprogress' | 'done';
    priority: 'low' | 'medium' | 'high';
}

interface AppConfig {
    dataFolderPath: string;
    apiKey?: string;
    colorMode: ColorMode;
    designTheme: DesignTheme;
    language: Language;
    isSetupComplete: boolean;
    appVersion: string;
}

interface WorkspaceState {
    workspaces: Workspace[];
    activeWorkspaceId: string | null;
}

interface DataState {
    transactions: Transaction[];
    tasks: Task[];
}

interface AppState {
    config: AppConfig;
    workspace: WorkspaceState;
    data: DataState;
    sidebarCollapsed: boolean;

    // Config actions
    setDataFolder: (path: string) => void;
    setApiKey: (key: string) => void;
    setColorMode: (mode: ColorMode) => void;
    setDesignTheme: (theme: DesignTheme) => void;
    setLanguage: (lang: Language) => void;
    toggleSidebar: () => void;

    // Workspace actions
    createWorkspace: (name: string, type: WorkspaceType) => Workspace | null;
    switchWorkspace: (id: string) => void;
    deleteWorkspace: (id: string) => void;
    updateWorkspace: (id: string, updates: Partial<Omit<Workspace, 'id'>>) => void;
    getActiveWorkspace: () => Workspace | null;

    // Data actions
    addTransaction: (tx: Transaction) => void;
    setTransactions: (txs: Transaction[]) => void;
    addTask: (task: Task) => void;
    updateTask: (taskId: string, updates: Partial<Task>) => void;
    deleteTask: (taskId: string) => void;

    // Setup actions
    completeSetup: (dataFolder: string, theme: DesignTheme, workspace: Omit<Workspace, 'id' | 'createdAt'>, apiKey?: string) => void;
    resetApp: () => void;
    hardReset: () => void;
}

// ============================================
// DEFAULTS
// ============================================

const defaultConfig: AppConfig = {
    dataFolderPath: '',
    apiKey: undefined,
    colorMode: 'light',
    designTheme: 'sketch',
    language: 'en',
    isSetupComplete: false,
    appVersion: CURRENT_VERSION,
};

const defaultWorkspaceState: WorkspaceState = {
    workspaces: [],
    activeWorkspaceId: null,
};

const defaultDataState: DataState = {
    transactions: [],
    tasks: [],
};

// ============================================
// HELPER FUNCTIONS
// ============================================

const generateId = (): string => {
    return `ws_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

// ============================================
// STORE
// ============================================

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            config: defaultConfig,
            workspace: defaultWorkspaceState,
            data: defaultDataState,
            sidebarCollapsed: false,

            // Config actions
            setDataFolder: (path: string) =>
                set((state) => ({
                    config: { ...state.config, dataFolderPath: path },
                })),

            setApiKey: (key: string) =>
                set((state) => ({
                    config: { ...state.config, apiKey: key },
                })),

            setColorMode: (mode: ColorMode) =>
                set((state) => ({
                    config: { ...state.config, colorMode: mode },
                })),

            setDesignTheme: (theme: DesignTheme) =>
                set((state) => ({
                    config: { ...state.config, designTheme: theme },
                })),

            setLanguage: (lang: Language) =>
                set((state) => ({
                    config: { ...state.config, language: lang },
                })),

            toggleSidebar: () =>
                set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

            // Workspace actions
            createWorkspace: (name: string, type: WorkspaceType) => {
                const state = get();

                // Check limit
                if (state.workspace.workspaces.length >= MAX_WORKSPACES) {
                    console.warn('Maximum workspace limit reached');
                    return null;
                }

                const newWorkspace: Workspace = {
                    id: generateId(),
                    name,
                    type,
                    createdAt: new Date().toISOString(),
                };

                set((state) => ({
                    workspace: {
                        ...state.workspace,
                        workspaces: [...state.workspace.workspaces, newWorkspace],
                        activeWorkspaceId: newWorkspace.id,
                    },
                }));

                return newWorkspace;
            },

            switchWorkspace: (id: string) =>
                set((state) => {
                    const exists = state.workspace.workspaces.find((w) => w.id === id);
                    if (!exists) return state;
                    return {
                        workspace: {
                            ...state.workspace,
                            activeWorkspaceId: id,
                        },
                    };
                }),

            deleteWorkspace: (id: string) =>
                set((state) => {
                    const filtered = state.workspace.workspaces.filter((w) => w.id !== id);
                    const newActiveId =
                        state.workspace.activeWorkspaceId === id
                            ? filtered[0]?.id ?? null
                            : state.workspace.activeWorkspaceId;

                    return {
                        workspace: {
                            workspaces: filtered,
                            activeWorkspaceId: newActiveId,
                        },
                    };
                }),

            updateWorkspace: (id: string, updates: Partial<Omit<Workspace, 'id'>>) =>
                set((state) => ({
                    workspace: {
                        ...state.workspace,
                        workspaces: state.workspace.workspaces.map((w) =>
                            w.id === id ? { ...w, ...updates } : w
                        ),
                    },
                })),

            getActiveWorkspace: () => {
                const state = get();
                return (
                    state.workspace.workspaces.find(
                        (w) => w.id === state.workspace.activeWorkspaceId
                    ) ?? null
                );
            },

            // Data actions
            addTransaction: (tx: Transaction) =>
                set((state) => ({
                    data: { ...state.data, transactions: [tx, ...state.data.transactions] },
                })),

            setTransactions: (txs: Transaction[]) =>
                set((state) => ({
                    data: { ...state.data, transactions: txs },
                })),

            addTask: (task: Task) =>
                set((state) => ({
                    data: { ...state.data, tasks: [...state.data.tasks, task] },
                })),

            updateTask: (taskId: string, updates: Partial<Task>) =>
                set((state) => ({
                    data: {
                        ...state.data,
                        tasks: state.data.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t)
                    }
                })),

            deleteTask: (taskId: string) =>
                set((state) => ({
                    data: {
                        ...state.data,
                        tasks: state.data.tasks.filter(t => t.id !== taskId)
                    }
                })),

            // Setup actions
            completeSetup: (dataFolder: string, theme: DesignTheme, workspaceData: Omit<Workspace, 'id' | 'createdAt'>, apiKey?: string) => {
                const newWorkspace: Workspace = {
                    id: generateId(),
                    ...workspaceData,
                    createdAt: new Date().toISOString(),
                };

                set({
                    config: {
                        dataFolderPath: dataFolder,
                        apiKey,
                        colorMode: 'light',
                        designTheme: theme,
                        language: 'en',
                        isSetupComplete: true,
                        appVersion: CURRENT_VERSION,
                    },
                    workspace: {
                        workspaces: [newWorkspace],
                        activeWorkspaceId: newWorkspace.id,
                    },
                    data: defaultDataState,
                    sidebarCollapsed: false,
                });
            },

            resetApp: () =>
                set({
                    config: defaultConfig,
                    workspace: defaultWorkspaceState,
                    data: defaultDataState,
                    sidebarCollapsed: false,
                }),

            hardReset: () => {
                // Clear all localStorage
                if (typeof window !== 'undefined') {
                    localStorage.clear();
                }
                // Reset state
                set({
                    config: defaultConfig,
                    workspace: defaultWorkspaceState,
                    data: defaultDataState,
                    sidebarCollapsed: false,
                });
                // Force reload
                if (typeof window !== 'undefined') {
                    window.location.href = '/setup';
                }
            },
        }),
        {
            name: 'aistmp-v3',
            onRehydrateStorage: () => (state) => {
                if (state && state.config.appVersion !== CURRENT_VERSION) {
                    console.log('🚀 AISTMP v3.0 - Upgrading from previous version...');
                    state.resetApp();
                }
            },
        }
    )
);

// ============================================
// TOOL DEFINITIONS FOR WORKSPACE TYPES
// ============================================

export const INDIVIDUAL_TOOLS = [
    'dashboard',
    'tasks',
    'calendar',
    'notes',
    'files',
    'contacts',
    'accounting',
    'analytics',
    'settings',
] as const;

export const BUSINESS_TOOLS = [
    'dashboard',
    'tasks',
    'hr',
    'crm',
    'inventory',
    'projects',
    'sales',
    'accounting',
    'support',
    'analytics',
    'files',
    'calendar',
    'notes',
    'chat',
    'contacts',
    'marketing',
    'devtools',
    'settings',
] as const;

export type IndividualTool = typeof INDIVIDUAL_TOOLS[number];
export type BusinessTool = typeof BUSINESS_TOOLS[number];

// Version check on load
// Version check on load - Handled by onRehydrateStorage
// if (typeof window !== 'undefined') {
//     const stored = localStorage.getItem('aistmp-v3');
//     if (stored) {
//         try {
//             const parsed = JSON.parse(stored);
//             if (parsed?.state?.config?.appVersion !== CURRENT_VERSION) {
//                 console.log('🚀 AISTMP v3.0 - Clearing old data...');
//                 localStorage.removeItem('aistmp-v3');
//                 localStorage.removeItem('aistmp-config');
//             }
//         } catch {
//             localStorage.removeItem('aistmp-v3');
//         }
//     }
// }

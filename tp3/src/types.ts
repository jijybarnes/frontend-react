export interface Column {
    key: string;
    label: string;
}

// On utilise un type générique <T> pour dire : "un tableau de n'importe quoi"
export interface GenericTableProps<T> {
    data: T[];
    columns: Column[];
}

export const Column = null as unknown as { key: string; label: string};

export type SortDirection = 'asc' | 'desc' | null;

export interface SortConfig {
    key: string;
    direction: SortDirection;
}

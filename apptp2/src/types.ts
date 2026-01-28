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

export interface User {
    id: number
    name: string
    email: string
}

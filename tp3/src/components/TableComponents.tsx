import { Column, type SortConfig } from '../types';

interface HeaderProps {
    columns: Column[];
    filters: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
    sortConfig: SortConfig;
    onSort: (key: string) => void;
}

export const Header = ({ columns, filters, onFilterChange, sortConfig, onSort }: HeaderProps) => {
    // Petite fonction pour afficher l'icône de tri
    const getSortIcon = (columnKey: string) => {
        if (sortConfig.key !== columnKey) return '↕️';
        if (sortConfig.direction === 'asc') return '🔼';
        if (sortConfig.direction === 'desc') return '🔽';
        return '↕️';
    };

    return (
        <thead>
            <tr>
                {columns.map((col) => (
                    <th 
                        key={col.key} 
                        onClick={() => onSort(col.key)} 
                        style={{ cursor: 'pointer', backgroundColor: '#f4f4f4' }}
                    >
                        {col.label} {getSortIcon(col.key)}
                    </th>
                ))}
            </tr>
            <tr>
                {columns.map((col) => (
                    <th key={`filter-${col.key}`}>
                        <input
                            type="text"
                            placeholder="Filtrer..."
                            value={filters[col.key] || ''}
                            onChange={(e) => onFilterChange(col.key, e.target.value)}
                            onClick={(e) => e.stopPropagation()} // Empêche de trier quand on clique sur l'input
                        />
                    </th>
                ))}
            </tr>
        </thead>
    );
};

export const Body = <T extends Record<string, any>>({ data, columns }: { data: T[], columns: Column[] }) => (
    <tbody>
        {data.map((item, index) => (
            <tr key={index}>
                {columns.map((col) => (
                    <td key={col.key}>{item[col.key]}</td>
                ))}
            </tr>
        ))}
    </tbody>
);

export const Footer = ({ count, colSpan }: { count: number, colSpan: number }) => (
    <tfoot>
        <tr>
            <td colSpan={colSpan}>Total : {count} éléments</td>
        </tr>
    </tfoot>
);
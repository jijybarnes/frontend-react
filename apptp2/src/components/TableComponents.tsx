import { Column } from '../types';

interface HeaderProps {
    columns: Column[];
    filters: Record<string, string>;
    onFilterChange: (key: string, value: string) => void;
}

export const Header = ({ columns, filters, onFilterChange }: HeaderProps) => (
    <thead>
        {/* Ligne des titres */}
        <tr>
            {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
            ))}
        </tr>
        {/* Ligne des filtres */}
        <tr>
            {columns.map((col) => (
                <th key={`filter-${col.key}`}>
                    <input
                        type="text"
                        placeholder={`Filtrer ${col.label}...`}
                        value={filters[col.key] || ''}
                        onChange={(e) => onFilterChange(col.key, e.target.value)}
                        style={{ width: '90%', padding: '4px' }}
                    />
                </th>
            ))}
        </tr>
    </thead>
);
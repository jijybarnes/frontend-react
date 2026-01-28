import { useMemo } from 'react';
import { Header, Body, Footer } from './TableComponents';
import { Column, type SortConfig } from '../types';
import { usePersistedState } from '../hooks/usePersistentState';

export const Tableau = <T extends Record<string, any>>({ data, columns }: { data: T[], columns: Column[] }) => {
    // lecture du cookie 
    const [filters, setFilters] = usePersistedState<Record<string, string>>('user-table-filters', {});
    const [sortConfig, setSortConfig] = usePersistedState<SortConfig>('user-table-sort', { 
            key: '', 
            direction: null 
        });

    const handleSort = (key: string) => {
        let direction: SortConfig['direction'] = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
            direction = null;
        }
        setSortConfig({ key, direction });
    };

    const processedData = useMemo(() => {
        // filtrage
        let filtered = data.filter((item) =>
            columns.every((col) =>
                String(item[col.key] || '').toLowerCase().includes(filters[col.key]?.toLowerCase() || '')
            )
        );

        if (sortConfig.key && sortConfig.direction) {
            filtered = [...filtered].sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        return filtered;
    }, [data, filters, sortConfig, columns]);

    return (
        <table className="generic-table">
            <Header 
                columns={columns} 
                filters={filters} 
                onFilterChange={(key, val) => setFilters(prev => ({...prev, [key]: val}))}
                sortConfig={sortConfig}
                onSort={handleSort}
            />
            <Body data={processedData} columns={columns} />
            <Footer count={processedData.length} colSpan={columns.length} />
        </table>
    );
};
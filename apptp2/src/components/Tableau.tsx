import { useState } from 'react';
import { Header, Body, Footer } from './TableComponents';
import { Column } from '../types';

interface TableauProps<T> {
    data: T[];
    columns: Column[];
}

export const Tableau = <T extends Record<string, any>>({ data, columns }: TableauProps<T>) => {
    // État pour stocker les filtres : { "name": "ali", "email": "@gmail" }
    const [filters, setFilters] = useState<Record<string, string>>({});

    // Fonction de mise à jour des filtres
    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Calcul des données filtrées
    const filteredData = data.filter((item) => {
        // Pour chaque colonne, on vérifie si la valeur de l'item correspond au filtre
        return columns.every((col) => {
            const filterValue = filters[col.key]?.toLowerCase() || '';
            const itemValue = String(item[col.key] || '').toLowerCase();
            return itemValue.includes(filterValue);
        });
    });

    return (
        <table className="generic-table" border={1} style={{ borderCollapse: 'collapse', width: '100%' }}>
            <Header 
                columns={columns} 
                filters={filters} 
                onFilterChange={handleFilterChange} 
            />
            <Body data={filteredData} columns={columns} />
            <Footer count={filteredData.length} colSpan={columns.length} />
        </table>
    );
};
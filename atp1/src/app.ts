interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Utilisateur ${i + 1}`,
    email: `user${i + 1}@example.com`
}));

const renderTable = (data: User[]): void => {
    const tbody = document.querySelector('#userTable tbody') as HTMLTableSectionElement;
    if (!tbody) return;
    
    tbody.innerHTML = data.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
        </tr>
    `).join('');
};

// ... même logique de filtrage avec typage des éléments HTML
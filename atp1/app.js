const users = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `Utilisateur ${i + 1}`,
    email: `user${i + 1}@example.com`
}));

function renderTable(data) {
    const tbody = document.querySelector('#userTable tbody');
    tbody.innerHTML = data.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
        </tr>
    `).join('');
}

function filterUsers() {
    const nameVal = document.getElementById('filterName').value.toLowerCase();
    const emailVal = document.getElementById('filterEmail').value.toLowerCase();

    const filtered = users.filter(u => 
        u.name.toLowerCase().includes(nameVal) && 
        u.email.toLowerCase().includes(emailVal)
    );
    renderTable(filtered);
}

document.querySelectorAll('.filters input').forEach(input => {
    input.addEventListener('input', filterUsers);
});

renderTable(users);
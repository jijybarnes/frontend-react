// 1. Sélection des éléments
const searchInput = document.getElementById('search-input');
const statusDisplay = document.getElementById('status-display');

// 2. Ajout de l'écouteur d'événement
// L'événement 'input' est préférable à 'keyup' car il capture aussi 
// le copier-coller et les suppressions à la souris.
searchInput.addEventListener('input', (event) => {
    
    // 3. Récupération de la valeur actuelle
    const currentStatus = event.target.value;

    // 4. Mise à jour de l'affichage
    if (currentStatus === "") {
        statusDisplay.textContent = "En attente de saisie...";
    } else {
        statusDisplay.textContent = "État actuel : " + currentStatus;
    }
});
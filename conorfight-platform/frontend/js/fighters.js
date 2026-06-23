// Fighters page specific JavaScript

document.addEventListener('DOMContentLoaded', () => {
    console.log("Fighters page loaded!");

    const searchInput = document.getElementById('fighter-search-input');
    const fighterCards = document.querySelectorAll('.fighter-grid .fighter-card');

    searchInput.addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        fighterCards.forEach(card => {
            const fighterName = card.querySelector('h3').textContent.toLowerCase();
            if (fighterName.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

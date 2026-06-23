// News page specific JavaScript

document.addEventListener('DOMContentLoaded', () => {
    console.log("News page loaded!");

    const filterButtons = document.querySelectorAll('.filter-btn');
    const newsItems = document.querySelectorAll('.news-grid .news-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');

            const filterCategory = button.textContent.toLowerCase();

            newsItems.forEach(item => {
                const itemCategory = item.querySelector('.news-category').textContent.toLowerCase();

                if (filterCategory === 'all news' || itemCategory.includes(filterCategory)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

// Main JavaScript for index.html

document.addEventListener('DOMContentLoaded', () => {
    // Load all products initially
    loadProducts('all');
    updateCartCount();
    updateAuthUI();
    
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter products
            const filter = btn.getAttribute('data-filter');
            loadProducts(filter);
        });
    });
});

// Scroll to products section
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

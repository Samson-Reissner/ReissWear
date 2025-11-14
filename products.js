// Product data - dynamically generated from assets folders
const femaleProducts = [
    { id: 1, name: 'Elegant Evening Gown', price: 89.99, image: 'Assets/women/1.jpg', category: 'women' },
    { id: 2, name: 'Cocktail Dress', price: 69.99, image: 'Assets/women/2.jpg', category: 'women' },
    { id: 3, name: 'Business Suit', price: 79.99, image: 'Assets/women/3.jpg', category: 'women' },
    { id: 4, name: 'Summer Maxi Dress', price: 59.99, image: 'Assets/women/4.jpg', category: 'women' },
    { id: 5, name: 'Formal Ball Gown', price: 99.99, image: 'Assets/women/5.jpg', category: 'women' },
    { id: 6, name: 'Casual Chic Outfit', price: 49.99, image: 'Assets/women/6.jpg', category: 'women' },
    { id: 7, name: 'Designer Cocktail Dress', price: 84.99, image: 'Assets/women/7.jpg', category: 'women' },
    { id: 8, name: 'Wedding Guest Dress', price: 74.99, image: 'Assets/women/8.jpg', category: 'women' }
];

const maleProducts = [
    { id: 9, name: 'Classic Tuxedo', price: 89.99, image: 'Assets/men/1.jpg', category: 'men' },
    { id: 10, name: 'Business Suit - Navy', price: 79.99, image: 'Assets/men/2.jpg', category: 'men' },
    { id: 11, name: 'Casual Blazer Set', price: 69.99, image: 'Assets/men/3.jpg', category: 'men' },
    { id: 12, name: 'Three-Piece Suit', price: 94.99, image: 'Assets/men/4.jpg', category: 'men' },
    { id: 13, name: 'Modern Slim Fit Suit', price: 84.99, image: 'Assets/men/5.jpg', category: 'men' },
    { id: 14, name: 'Casual Smart Outfit', price: 59.99, image: 'Assets/men/6.jpg', category: 'men' },
    { id: 15, name: 'Designer Tuxedo', price: 99.99, image: 'Assets/men/mussah k.jpg', category: 'men' }
];

const allProducts = [...femaleProducts, ...maleProducts];

// Function to create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22350%22><rect fill=%22%23e0e0e0%22 width=%22280%22 height=%22350%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2220%22 fill=%22%23999%22>${product.name}</text></svg>'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}/day</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

// Load products based on filter
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    let productsToShow = allProducts;
    
    if (filter === 'women') {
        productsToShow = femaleProducts;
    } else if (filter === 'men') {
        productsToShow = maleProducts;
    }

    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
}

// Get product by ID
function getProductById(id) {
    return allProducts.find(product => product.id === id);
}

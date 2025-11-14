// Shopping cart functionality

// Get cart from localStorage
function getCart() {
    if (!isLoggedIn()) {
        return [];
    }
    const username = getCurrentUser();
    const cart = localStorage.getItem(`cart_${username}`);
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    if (!isLoggedIn()) {
        return;
    }
    const username = getCurrentUser();
    localStorage.setItem(`cart_${username}`, JSON.stringify(cart));
}

// Add item to cart
function addToCart(productId) {
    // Check if user is logged in
    if (!isLoggedIn()) {
        showNotification('Please login to add items to cart', 'error');
        openLoginModal();
        return;
    }
    
    const product = getProductById(productId);
    if (!product) return;
    
    const cart = getCart();
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        showNotification('Item already in cart', 'error');
        return;
    }
    
    cart.push(product);
    saveCart(cart);
    updateCartCount();
    showNotification('Item added to cart!');
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCount();
    loadCartItems();
    showNotification('Item removed from cart');
}

// Update cart count in navbar
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const cart = getCart();
        cartCountElement.textContent = cart.length;
    }
}

// Load cart items on cart page
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Browse our collection and add items to your cart</p>
                <a href="index.html" class="cta-button" style="display: inline-block; margin-top: 1rem; text-decoration: none;">Continue Shopping</a>
            </div>
        `;
        updateCartSummary(0);
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22150%22><rect fill=%22%23e0e0e0%22 width=%22120%22 height=%22150%22/><text x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2212%22 fill=%22%23999%22>Image</text></svg>'">
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">$${item.price.toFixed(2)}/day</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    updateCartSummary(subtotal);
}

// Update cart summary
function updateCartSummary(subtotal) {
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    }
    
    if (totalElement) {
        const serviceFee = 5.00;
        const total = subtotal + serviceFee;
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// Initialize cart page
if (window.location.pathname.includes('cart.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        loadCartItems();
        updateCartCount();
        updateAuthUI();
    });
}

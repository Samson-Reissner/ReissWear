// Checkout functionality

document.addEventListener('DOMContentLoaded', () => {
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.getElementById('close-checkout');
    const confirmPayment = document.getElementById('confirm-payment');
    
    // Open checkout modal
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            // Check if user is logged in
            if (!isLoggedIn()) {
                showNotification('Please login to checkout', 'error');
                openLoginModal();
                return;
            }
            
            const cart = getCart();
            if (cart.length === 0) {
                showNotification('Your cart is empty', 'error');
                return;
            }
            
            loadCheckoutDetails();
            checkoutModal.style.display = 'block';
        };
    }
    
    // Close checkout modal
    if (closeCheckout) {
        closeCheckout.onclick = () => {
            checkoutModal.style.display = 'none';
        };
    }
    
    // Close modal when clicking outside
    window.onclick = (event) => {
        if (event.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    };
    
    // Confirm payment
    if (confirmPayment) {
        confirmPayment.onclick = () => {
            const selectedPayment = document.querySelector('input[name="payment"]:checked');
            if (!selectedPayment) {
                showNotification('Please select a payment method', 'error');
                return;
            }
            
            const paymentMethod = selectedPayment.value;
            processPayment(paymentMethod);
        };
    }
});

// Load checkout details
function loadCheckoutDetails() {
    const cart = getCart();
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    
    if (checkoutItems) {
        checkoutItems.innerHTML = cart.map(item => `
            <div class="checkout-item">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `).join('');
    }
    
    if (checkoutTotal) {
        const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
        const serviceFee = 5.00;
        const total = subtotal + serviceFee;
        checkoutTotal.textContent = `$${total.toFixed(2)}`;
    }
}

// Process payment
function processPayment(paymentMethod) {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const total = subtotal + 5.00;
    
    // Simulate payment processing
    showNotification('Processing payment...', 'success');
    
    setTimeout(() => {
        // Clear cart
        saveCart([]);
        updateCartCount();
        
        // Close modal
        document.getElementById('checkout-modal').style.display = 'none';
        
        // Show success message
        showNotification(`Payment of $${total.toFixed(2)} via ${paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1)} successful!`, 'success');
        
        // Reload cart page
        setTimeout(() => {
            window.location.reload();
        }, 2000);
    }, 1500);
}

// Authentication functionality

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current user
function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

// Login function
function login(username, password) {
    // Get stored users
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    // Check if user exists and password matches
    if (users[username] && users[username] === password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', username);
        return true;
    }
    
    return false;
}

// Register function
function register(username, password) {
    // Get stored users
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    // Check if user already exists
    if (users[username]) {
        return false;
    }
    
    // Add new user
    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login after registration
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', username);
    
    return true;
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    showNotification('Logged out successfully');
    updateAuthUI();
    
    // Redirect to home if on cart page
    if (window.location.pathname.includes('cart.html')) {
        window.location.href = 'index.html';
    }
}

// Update UI based on auth state
function updateAuthUI() {
    const authLink = document.getElementById('auth-link');
    if (!authLink) return;
    
    if (isLoggedIn()) {
        authLink.textContent = 'Logout';
        authLink.onclick = (e) => {
            e.preventDefault();
            logout();
        };
    } else {
        authLink.textContent = 'Login';
        authLink.onclick = (e) => {
            e.preventDefault();
            openLoginModal();
        };
    }
}

// Open login modal
function openLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.style.display = 'block';
    document.getElementById('modal-title').textContent = 'Login';
    document.getElementById('auth-form').reset();
}

// Modal functionality
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('login-modal');
    const closeBtn = modal?.querySelector('.close');
    const authForm = document.getElementById('auth-form');
    const toggleRegister = document.getElementById('toggle-register');
    
    let isRegisterMode = false;
    
    // Close modal
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
        };
    }
    
    // Close modal when clicking outside
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
    
    // Toggle between login and register
    if (toggleRegister) {
        toggleRegister.onclick = (e) => {
            e.preventDefault();
            isRegisterMode = !isRegisterMode;
            
            if (isRegisterMode) {
                document.getElementById('modal-title').textContent = 'Register';
                authForm.querySelector('button[type="submit"]').textContent = 'Register';
                toggleRegister.innerHTML = 'Already have an account? <a href="#" id="toggle-register">Login</a>';
            } else {
                document.getElementById('modal-title').textContent = 'Login';
                authForm.querySelector('button[type="submit"]').textContent = 'Login';
                toggleRegister.innerHTML = 'Don\'t have an account? <a href="#" id="toggle-register">Register</a>';
            }
        };
    }
    
    // Handle form submission
    if (authForm) {
        authForm.onsubmit = (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (isRegisterMode) {
                if (register(username, password)) {
                    showNotification('Registration successful!');
                    modal.style.display = 'none';
                    updateAuthUI();
                    updateCartCount();
                } else {
                    showNotification('Username already exists', 'error');
                }
            } else {
                if (login(username, password)) {
                    showNotification('Login successful!');
                    modal.style.display = 'none';
                    updateAuthUI();
                    updateCartCount();
                } else {
                    showNotification('Invalid username or password', 'error');
                }
            }
        };
    }
});

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

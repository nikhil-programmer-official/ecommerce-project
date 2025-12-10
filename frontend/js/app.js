// app.js - Main application file
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('token');
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initialized');
    
    // 1. Set up navbar buttons
    setupNavbar();
    
    // 2. Update cart count
    updateCartCount();
    
    // 3. Update auth buttons
    updateAuthButtons();
    
    // 4. Set up modal
    setupModal();
});

// ===== NAVBAR FUNCTIONS =====
function setupNavbar() {
    console.log('Setting up navbar');
    
    // Method 1: Direct event listeners
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    if (loginBtn) {
        console.log('Adding click to login button');
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Login clicked');
            showLoginModal();
        });
    }
    
    if (registerBtn) {
        console.log('Adding click to register button');
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Register clicked');
            showRegisterModal();
        });
    }
    
    // Method 2: Event delegation as backup
    document.body.addEventListener('click', function(e) {
        // Check if login button was clicked (by ID or class)
        if (e.target.id === 'loginBtn' || 
            e.target.classList.contains('login-btn') ||
            (e.target.tagName === 'BUTTON' && e.target.textContent.includes('Login'))) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Login clicked via delegation');
            showLoginModal();
        }
        
        // Check if register button was clicked
        if (e.target.id === 'registerBtn' || 
            e.target.classList.contains('register-btn') ||
            (e.target.tagName === 'BUTTON' && e.target.textContent.includes('Register'))) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Register clicked via delegation');
            showRegisterModal();
        }
    });
}

// ===== MODAL FUNCTIONS =====
function setupModal() {
    // Create modal if it doesn't exist
    if (!document.getElementById('authModal')) {
        createModal();
    }
}

function createModal() {
    const modal = document.createElement('div');
    modal.id = 'authModal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 30px;
            border-radius: 10px;
            width: 90%;
            max-width: 400px;
        ">
            <span class="close-modal" style="
                position: absolute;
                top: 10px;
                right: 15px;
                font-size: 24px;
                cursor: pointer;
                color: #666;
            ">&times;</span>
            <div id="authForms"></div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add close functionality
    modal.querySelector('.close-modal').onclick = function() {
        modal.style.display = 'none';
    };
    
    // Close when clicking outside
    modal.onclick = function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    };
}

function showLoginModal() {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    
    modal.style.display = 'block';
    
    document.getElementById('authForms').innerHTML = `
        <div>
            <h2 style="text-align: center; margin-bottom: 20px;">Login</h2>
            <form id="loginForm">
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px;">Email</label>
                    <input type="email" id="loginEmail" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;" required>
                </div>
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 5px;">Password</label>
                    <input type="password" id="loginPassword" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;" required>
                </div>
                <button type="submit" style="width: 100%; padding: 12px; background: #4A6CF7; color: white; border: none; border-radius: 4px; cursor: pointer;">Login</button>
                <p style="text-align: center; margin-top: 15px;">
                    Don't have an account? 
                    <a href="#" id="showRegister" style="color: #4A6CF7;">Register</a>
                </p>
            </form>
        </div>
    `;
    
    // Add form handler
    const form = document.getElementById('loginForm');
    form.onsubmit = handleLogin;
    
    // Add switch to register
    document.getElementById('showRegister').onclick = function(e) {
        e.preventDefault();
        showRegisterModal();
    };
}

function showRegisterModal() {
    const modal = document.getElementById('authModal');
    if (!modal) return;
    
    modal.style.display = 'block';
    
    document.getElementById('authForms').innerHTML = `
        <div>
            <h2 style="text-align: center; margin-bottom: 20px;">Register</h2>
            <form id="registerForm">
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px;">Name</label>
                    <input type="text" id="registerName" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;" required>
                </div>
                <div style="margin-bottom: 15px;">
                    <label style="display: block; margin-bottom: 5px;">Email</label>
                    <input type="email" id="registerEmail" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;" required>
                </div>
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 5px;">Password</label>
                    <input type="password" id="registerPassword" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;" minlength="6" required>
                </div>
                <button type="submit" style="width: 100%; padding: 12px; background: #4A6CF7; color: white; border: none; border-radius: 4px; cursor: pointer;">Register</button>
                <p style="text-align: center; margin-top: 15px;">
                    Already have an account? 
                    <a href="#" id="showLogin" style="color: #4A6CF7;">Login</a>
                </p>
            </form>
        </div>
    `;
    
    // Add form handler
    const form = document.getElementById('registerForm');
    form.onsubmit = handleRegister;
    
    // Add switch to login
    document.getElementById('showLogin').onclick = function(e) {
        e.preventDefault();
        showLoginModal();
    };
}

// ===== AUTH FUNCTIONS =====
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            authToken = data.token;
            currentUser = data.user;
            
            document.getElementById('authModal').style.display = 'none';
            updateAuthButtons();
            alert('Login successful!');
        } else {
            alert(data.message || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            authToken = data.token;
            currentUser = data.user;
            
            document.getElementById('authModal').style.display = 'none';
            updateAuthButtons();
            alert('Registration successful!');
        } else {
            alert(data.message || 'Registration failed');
        }
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed');
    }
}

function updateAuthButtons() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;
    
    if (authToken && currentUser) {
        authButtons.innerHTML = `
            <span style="margin-right: 10px;">Welcome, ${currentUser.name}</span>
            <button onclick="logout()" class="btn btn-outline">Logout</button>
        `;
    } else {
        authButtons.innerHTML = `
            <button id="loginBtn" class="btn btn-outline">Login</button>
            <button id="registerBtn" class="btn btn-primary">Register</button>
        `;
        
        // Re-initialize buttons
        setTimeout(() => {
            const loginBtn = document.getElementById('loginBtn');
            const registerBtn = document.getElementById('registerBtn');
            
            if (loginBtn) loginBtn.onclick = showLoginModal;
            if (registerBtn) registerBtn.onclick = showRegisterModal;
        }, 100);
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    authToken = null;
    currentUser = null;
    updateAuthButtons();
    updateCartCount();
    alert('Logged out successfully');
}

// ===== CART FUNCTIONS =====
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cartCount;
    });
}

// Make functions available globally
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
window.logout = logout;
window.updateAuthButtons = updateAuthButtons;
// navbar.js - Fixes all navbar button issues
document.addEventListener('DOMContentLoaded', function() {
    console.log('Navbar script loaded');
    
    // Initialize everything
    initNavbar();
    updateCartCount();
});

function initNavbar() {
    console.log('Initializing navbar...');
    
    // Event delegation for navbar clicks
    document.addEventListener('click', function(event) {
        console.log('Click detected:', event.target);
        
        // Check if login button was clicked
        if (event.target.id === 'loginBtn' || 
            event.target.closest('#loginBtn') ||
            (event.target.textContent && event.target.textContent.includes('Login'))) {
            console.log('Login button clicked via event delegation');
            event.preventDefault();
            showLoginModal();
        }
        
        // Check if register button was clicked
        if (event.target.id === 'registerBtn' || 
            event.target.closest('#registerBtn') ||
            (event.target.textContent && event.target.textContent.includes('Register'))) {
            console.log('Register button clicked via event delegation');
            event.preventDefault();
            showRegisterModal();
        }
        
        // Check if cart icon was clicked
        if (event.target.classList.contains('cart-icon') || 
            event.target.closest('.cart-icon') ||
            event.target.classList.contains('fa-shopping-cart')) {
            console.log('Cart icon clicked');
            // Let the normal link work, but we can handle it if needed
        }
    });
    
    // Also try direct initialization after a delay
    setTimeout(initDirectButtons, 1000);
}

function initDirectButtons() {
    console.log('Trying direct button initialization...');
    
    // Direct approach - find buttons and attach events
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    if (loginBtn) {
        console.log('Found login button directly:', loginBtn);
        loginBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Direct login click');
            showLoginModal();
            return false;
        };
        loginBtn.style.cursor = 'pointer';
    } else {
        console.log('Login button not found directly');
    }
    
    if (registerBtn) {
        console.log('Found register button directly:', registerBtn);
        registerBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Direct register click');
            showRegisterModal();
            return false;
        };
        registerBtn.style.cursor = 'pointer';
    } else {
        console.log('Register button not found directly');
    }
}

function showLoginModal() {
    console.log('Showing login modal');
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        
        // Load login form
        document.getElementById('authForms').innerHTML = `
            <div style="width: 100%;">
                <h2 style="text-align: center; margin-bottom: 20px; color: #333;">Login</h2>
                <form id="loginForm" style="width: 100%;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Email</label>
                        <input type="email" id="loginEmail" required 
                               style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Password</label>
                        <input type="password" id="loginPassword" required 
                               style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <button type="submit" 
                            style="width: 100%; padding: 12px; background: #4A6CF7; color: white; 
                                   border: none; border-radius: 4px; font-weight: 600; cursor: pointer;">
                        Login
                    </button>
                    <p style="text-align: center; margin-top: 15px; color: #666;">
                        Don't have an account? 
                        <a href="#" onclick="showRegisterModal(); return false;" 
                           style="color: #4A6CF7; text-decoration: none; font-weight: 500;">
                            Register
                        </a>
                    </p>
                </form>
            </div>
        `;
        
        // Add form handler
        setTimeout(() => {
            const form = document.getElementById('loginForm');
            if (form) {
                form.onsubmit = function(e) {
                    e.preventDefault();
                    handleLogin();
                };
            }
        }, 100);
        
        // Add close button if not exists
        if (!modal.querySelector('.close')) {
            const closeBtn = document.createElement('span');
            closeBtn.className = 'close';
            closeBtn.innerHTML = '&times;';
            closeBtn.style.cssText = `
                position: absolute;
                top: 15px;
                right: 15px;
                font-size: 24px;
                cursor: pointer;
                color: #666;
                z-index: 10001;
            `;
            closeBtn.onclick = function() {
                modal.style.display = 'none';
            };
            modal.querySelector('.modal-content').appendChild(closeBtn);
        }
        
        // Close on outside click
        modal.onclick = function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        };
    } else {
        console.error('Modal not found!');
        // Create modal dynamically
        createAuthModal();
        setTimeout(showLoginModal, 100);
    }
}

function showRegisterModal() {
    console.log('Showing register modal');
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.style.alignItems = 'center';
        modal.style.justifyContent = 'center';
        
        // Load register form
        document.getElementById('authForms').innerHTML = `
            <div style="width: 100%;">
                <h2 style="text-align: center; margin-bottom: 20px; color: #333;">Create Account</h2>
                <form id="registerForm" style="width: 100%;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Full Name</label>
                        <input type="text" id="registerName" required 
                               style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Email</label>
                        <input type="email" id="registerEmail" required 
                               style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500;">Password</label>
                        <input type="password" id="registerPassword" required minlength="6"
                               style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <button type="submit" 
                            style="width: 100%; padding: 12px; background: #4A6CF7; color: white; 
                                   border: none; border-radius: 4px; font-weight: 600; cursor: pointer;">
                        Create Account
                    </button>
                    <p style="text-align: center; margin-top: 15px; color: #666;">
                        Already have an account? 
                        <a href="#" onclick="showLoginModal(); return false;" 
                           style="color: #4A6CF7; text-decoration: none; font-weight: 500;">
                            Login
                        </a>
                    </p>
                </form>
            </div>
        `;
        
        // Add form handler
        setTimeout(() => {
            const form = document.getElementById('registerForm');
            if (form) {
                form.onsubmit = function(e) {
                    e.preventDefault();
                    handleRegister();
                };
            }
        }, 100);
    }
}

function createAuthModal() {
    console.log('Creating auth modal dynamically');
    
    // Create modal element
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
        align-items: center;
        justify-content: center;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    modalContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 10px;
        width: 90%;
        max-width: 400px;
        position: relative;
        box-shadow: 0 5px 30px rgba(0,0,0,0.3);
    `;
    
    const authForms = document.createElement('div');
    authForms.id = 'authForms';
    
    modalContent.appendChild(authForms);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    console.log('Modal created and added to body');
}

// Make functions globally available
window.showLoginModal = showLoginModal;
window.showRegisterModal = showRegisterModal;
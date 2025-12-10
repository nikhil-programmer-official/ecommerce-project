// Global JavaScript that runs on all pages
document.addEventListener('DOMContentLoaded', function() {
    console.log('Global script loaded');
    
    // Initialize auth buttons
    setTimeout(initializeAuthButtons, 100);
    
    // Update cart count
    updateCartCount();
    
    // Check if user is logged in
    checkAuthStatus();
});

function initializeAuthButtons() {
    console.log('Initializing auth buttons...');
    
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    if (loginBtn) {
        console.log('Login button found, adding event');
        loginBtn.addEventListener('click', showLoginModal);
    }
    
    if (registerBtn) {
        console.log('Register button found, adding event');
        registerBtn.addEventListener('click', function() {
            console.log('Register button clicked');
            const authModal = document.getElementById('authModal');
            if (authModal) {
                authModal.style.display = 'block';
                showRegisterForm();
            }
        });
    }
    
    // Add modal close handlers
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            const authModal = document.getElementById('authModal');
            if (authModal) authModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const authModal = document.getElementById('authModal');
        if (event.target == authModal) {
            authModal.style.display = 'none';
        }
    });
}

function checkAuthStatus() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        console.log('User is logged in');
        // You can update UI here
    }
}

// Add this to all your HTML files before other scripts
// <script src="js/global.js"></script>
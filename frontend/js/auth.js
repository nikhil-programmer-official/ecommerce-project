// Auth Modal
const authModal = document.getElementById('authModal');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const closeBtn = document.querySelector('.close');

function showLoginModal() {
    authModal.style.display = 'block';
    document.getElementById('authForms').innerHTML = `
        <div class="auth-form active" id="loginForm">
            <h2>Login</h2>
            <form id="loginFormElement">
                <div class="form-group">
                    <label for="loginEmail">Email</label>
                    <input type="email" id="loginEmail" required>
                </div>
                <div class="form-group">
                    <label for="loginPassword">Password</label>
                    <input type="password" id="loginPassword" required>
                </div>
                <button type="submit" class="btn btn-primary">Login</button>
                <p style="margin-top: 1rem;">
                    Don't have an account? 
                    <a href="#" onclick="showRegisterForm()">Register</a>
                </p>
            </form>
        </div>
    `;
}

function showRegisterForm() {
    document.getElementById('authForms').innerHTML = `
        <div class="auth-form active" id="registerForm">
            <h2>Register</h2>
            <form id="registerFormElement">
                <div class="form-group">
                    <label for="registerName">Name</label>
                    <input type="text" id="registerName" required>
                </div>
                <div class="form-group">
                    <label for="registerEmail">Email</label>
                    <input type="email" id="registerEmail" required>
                </div>
                <div class="form-group">
                    <label for="registerPassword">Password</label>
                    <input type="password" id="registerPassword" required>
                </div>
                <button type="submit" class="btn btn-primary">Register</button>
                <p style="margin-top: 1rem;">
                    Already have an account? 
                    <a href="#" onclick="showLoginModal()">Login</a>
                </p>
            </form>
        </div>
    `;
}

// Event Listeners
loginBtn.addEventListener('click', showLoginModal);
registerBtn.addEventListener('click', () => {
    authModal.style.display = 'block';
    showRegisterForm();
});

closeBtn.addEventListener('click', () => {
    authModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.style.display = 'none';
    }
});

// Form Submission
document.addEventListener('click', (e) => {
    if (e.target.closest('#loginFormElement')) {
        e.preventDefault();
        const form = document.getElementById('loginFormElement');
        if (form) {
            form.addEventListener('submit', handleLogin);
        }
    }
    
    if (e.target.closest('#registerFormElement')) {
        e.preventDefault();
        const form = document.getElementById('registerFormElement');
        if (form) {
            form.addEventListener('submit', handleRegister);
        }
    }
});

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
            
            authModal.style.display = 'none';
            updateAuthButtons();
            showNotification('Login successful!');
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
            
            authModal.style.display = 'none';
            updateAuthButtons();
            showNotification('Registration successful!');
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
    if (authToken && currentUser) {
        authButtons.innerHTML = `
            <span>Welcome, ${currentUser.name}</span>
            <button onclick="logout()" class="btn btn-outline">Logout</button>
        `;
    } else {
        authButtons.innerHTML = `
            <button id="loginBtn" class="btn btn-outline">Login</button>
            <button id="registerBtn" class="btn btn-primary">Register</button>
        `;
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
    showNotification('Logged out successfully');
}
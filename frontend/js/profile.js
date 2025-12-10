async function loadUserProfile() {
    if (!authToken) {
        window.location.href = 'index.html';
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/profile`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            const user = await response.json();
            displayUserInfo(user);
            loadUserOrders();
        } else {
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

function displayUserInfo(user) {
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('profileName').value = user.name;
    document.getElementById('profileEmail').value = user.email;
}

async function loadUserOrders() {
    try {
        const response = await fetch(`${API_BASE_URL}/orders/myorders`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            const orders = await response.json();
            displayOrders(orders);
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function displayOrders(orders) {
    const ordersList = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p>No orders yet.</p>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <span>Order #${order._id.substring(0, 8)}</span>
                <span class="order-date">${new Date(order.createdAt).toLocaleDateString()}</span>
                <span class="order-status ${order.isPaid ? 'completed' : 'pending'}">
                    ${order.isPaid ? 'Completed' : 'Pending'}
                </span>
            </div>
            <div class="order-items">
                ${order.orderItems.map(item => `
                    <div class="order-item">
                        <img src="${item.image}" alt="${item.name}" class="order-item-image">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Quantity: ${item.quantity} × $${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <strong>Total: $${order.totalPrice.toFixed(2)}</strong>
                <button onclick="viewOrderDetails('${order._id}')" class="btn btn-outline">View Details</button>
            </div>
        </div>
    `).join('');
}

function viewOrderDetails(orderId) {
    // You can create an order details page or show modal
    alert(`Order ID: ${orderId}\nRedirecting to order details...`);
}

async function updateProfile(event) {
    event.preventDefault();
    
    const name = document.getElementById('profileName').value;
    const password = document.getElementById('profilePassword').value;
    
    // Note: You need to create an update profile endpoint in backend
    alert('Profile update feature requires backend endpoint');
}

// Tab navigation
document.addEventListener('DOMContentLoaded', () => {
    loadUserProfile();
    
    // Tab switching
    const navLinks = document.querySelectorAll('.profile-nav a');
    const sections = document.querySelectorAll('.profile-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Update active states
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
        });
    });
    
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', updateProfile);
    }
});
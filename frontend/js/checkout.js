function loadCartForCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderItemsContainer = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');
    
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        orderTotal.textContent = '0.00';
        return false;
    }
    
    let total = 0;
    orderItemsContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="order-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            </div>
        `;
    }).join('');
    
    orderTotal.textContent = total.toFixed(2);
    return true;
}

async function placeOrder(event) {
    event.preventDefault();
    
    if (!authToken) {
        alert('Please login to place order');
        showLoginModal();
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    const orderData = {
        orderItems: cart.map(item => ({
            product: item.productId,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            image: item.image
        })),
        shippingAddress: {
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            postalCode: '000000', // Add input for this if needed
            country: 'Country' // Add input for this if needed
        },
        paymentMethod: document.getElementById('paymentMethod').value,
        itemsPrice: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        taxPrice: 0, // Calculate tax if needed
        shippingPrice: 0, // Calculate shipping if needed
        totalPrice: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(orderData)
        });
        
        if (response.ok) {
            const order = await response.json();
            localStorage.removeItem('cart');
            alert(`Order placed successfully! Order ID: ${order._id}`);
            window.location.href = 'index.html';
        } else {
            const error = await response.json();
            alert(error.message || 'Failed to place order');
        }
    } catch (error) {
        console.error('Order error:', error);
        alert('Failed to place order');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (!loadCartForCheckout()) {
        document.querySelector('button[type="submit"]').disabled = true;
    }
    
    updateAuthButtons();
    
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', placeOrder);
    }
    
    // Auto-fill user data if logged in
    if (currentUser) {
        document.getElementById('fullName').value = currentUser.name || '';
        document.getElementById('email').value = currentUser.email || '';
    }
});

async function placeOrder(event) {
    console.log('Place order clicked'); // Debug
    event.preventDefault();
    
    if (!authToken) {
        alert('Please login to place order');
        showLoginModal();
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    // Basic form validation
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    
    if (!fullName || !email || !address || !city) {
        alert('Please fill in all required fields');
        return;
    }
    
    try {
        const orderData = {
            orderItems: cart.map(item => ({
                product: item.productId,
                name: item.name,
                quantity: item.quantity,
                price: item.price,
                image: item.image
            })),
            shippingAddress: {
                address: address,
                city: city,
                postalCode: '000000',
                country: 'Country'
            },
            paymentMethod: document.getElementById('paymentMethod').value,
            itemsPrice: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            taxPrice: 0,
            shippingPrice: 0,
            totalPrice: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };
        
        console.log('Sending order:', orderData);
        
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(orderData)
        });
        
        const data = await response.json();
        console.log('Order response:', data);
        
        if (response.ok) {
            localStorage.removeItem('cart');
            alert(`✅ Order placed successfully!\nOrder ID: ${data._id}`);
            window.location.href = 'index.html';
        } else {
            alert(data.message || 'Failed to place order');
        }
    } catch (error) {
        console.error('Order error:', error);
        alert('Failed to place order. Please try again.');
    }
}

// Make sure event listener is properly attached
document.addEventListener('DOMContentLoaded', () => {
    console.log('Checkout page loaded');
    
    // Load cart items
    loadCartForCheckout();
    
    // Update auth buttons
    updateAuthButtons();
    
    // Attach form submit handler
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        console.log('Found checkout form');
        checkoutForm.addEventListener('submit', placeOrder);
    } else {
        console.error('Checkout form not found!');
    }
});
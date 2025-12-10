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
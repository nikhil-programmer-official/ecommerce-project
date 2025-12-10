async function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/products/${productId}`);
        const product = await response.json();
        displayProductDetails(product);
    } catch (error) {
        console.error('Error loading product:', error);
        document.getElementById('productDetails').innerHTML = `
            <div class="error">
                <h2>Product not found</h2>
                <a href="products.html" class="btn btn-primary">Back to Products</a>
            </div>
        `;
    }
}

function displayProductDetails(product) {
    const container = document.getElementById('productDetails');
    container.innerHTML = `
        <div class="product-detail">
            <div class="product-images">
                <img src="${product.image}" alt="${product.name}" class="main-image">
            </div>
            <div class="product-info-detail">
                <h1>${product.name}</h1>
                <div class="product-meta">
                    <span class="category">${product.category}</span>
                    <span class="rating">⭐ ${product.rating || '4.5'}/5</span>
                </div>
                <div class="price">$${product.price.toFixed(2)}</div>
                <div class="description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                </div>
                <div class="stock-status">
                    ${product.stock > 0 ? 
                        `<span class="in-stock">In Stock (${product.stock} available)</span>` : 
                        `<span class="out-of-stock">Out of Stock</span>`
                    }
                </div>
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button onclick="updateQuantity(-1)" class="qty-btn">-</button>
                        <input type="number" id="quantity" value="1" min="1" max="${product.stock}">
                        <button onclick="updateQuantity(1)" class="qty-btn">+</button>
                    </div>
                    <button onclick="addToCart('${product._id}')" class="btn btn-primary btn-large">
                        Add to Cart
                    </button>
                    <button onclick="buyNow('${product._id}')" class="btn btn-secondary btn-large">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `;
}

function updateQuantity(change) {
    const input = document.getElementById('quantity');
    const current = parseInt(input.value);
    const max = parseInt(input.max);
    const newValue = Math.min(Math.max(current + change, 1), max);
    input.value = newValue;
}

function buyNow(productId) {
    const quantity = document.getElementById('quantity').value;
    // Add to cart and redirect to checkout
    addToCart(productId);
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
    loadProductDetails();
    updateAuthButtons();
});
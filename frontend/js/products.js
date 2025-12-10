let allProducts = [];

async function loadAllProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        allProducts = await response.json();
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayProducts(products) {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="viewProductDetails('${product._id}')">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-description">${product.description.substring(0, 80)}...</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button onclick="addToCartClick('${product._id}', event)" class="btn btn-primary">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function addToCartClick(productId, event) {
    if (event) event.stopPropagation();
    addToCart(productId);
}



function viewProductDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// Filter products
document.addEventListener('DOMContentLoaded', () => {
    loadAllProducts();
    updateAuthButtons();
    
    // Add search functionality
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
});

function filterProducts() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || '';
    
    const filtered = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        return matchesSearch && matchesCategory;
    });
    
    displayProducts(filtered);
}

// Prevent event bubbling for Add to Cart button
function addToCart(productId, event) {
    event.stopPropagation();
    addToCart(productId);
}

function addSearch() {
    const searchInput = document.createElement('input');
    searchInput.placeholder = '🔍 Search products...';
    searchInput.style.cssText = `
        padding: 10px;
        width: 300px;
        border: 2px solid #e0e0e0;
        border-radius: 25px;
        margin: 20px auto;
        display: block;
        font-size: 16px;
    `;
    
    document.querySelector('.products-page').prepend(searchInput);
    
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allProducts.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.description.toLowerCase().includes(term)
        );
        displayProducts(filtered);
    });
}
// Product Detail Page JavaScript

let currentProduct;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        loadProductDetails(productId);
        // Import products data from main products.js
        // For now, using inline products data (would normally be imported)
    } else {
        // Handle no product ID case
        document.querySelector('.product-detail').innerHTML = '<p>Product not found.</p>';
    }

    // Setup event listeners
    setupEventListeners();
});

// Load product details from URL parameter
function loadProductDetails(productId) {
    // Find product in the products array (would normally come from shared data)
    const products = [
        { id: 1, name: "Wireless Bluetooth Headphones", price: 89.99, category: "electronics", description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
        { id: 2, name: "Smart Watch Pro", price: 299.99, category: "electronics", description: "Advanced fitness tracking with heart rate monitoring and GPS.", image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400" },
        { id: 3, name: "Casual Cotton T-Shirt", price: 24.99, category: "clothing", description: "Comfortable 100% cotton t-shirt available in multiple colors.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
        { id: 4, name: "JavaScript Mastery Book", price: 39.99, category: "books", description: "Comprehensive guide to modern JavaScript development and best practices.", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400" },
        { id: 5, name: "Laptop Stand", price: 49.99, category: "electronics", description: "Adjustable aluminum laptop stand for better ergonomics and cooling.", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400" },
        { id: 6, name: "Running Shoes", price: 119.99, category: "clothing", description: "Lightweight running shoes with advanced cushioning technology.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
        { id: 7, name: "Web Development Handbook", price: 59.99, category: "books", description: "Complete guide to full-stack web development with modern frameworks.", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400" },
        { id: 8, name: "Wireless Mouse", price: 34.99, category: "electronics", description: "Ergonomic wireless mouse with customizable RGB lighting.", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400" }
    ];

    currentProduct = products.find(p => p.id === parseInt(productId));

    if (currentProduct) {
        displayProductDetails(currentProduct);
    } else {
        document.querySelector('.product-detail').innerHTML = '<p>Product not found.</p>';
    }
}

// Display product details
function displayProductDetails(product) {
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = formatCurrency(product.price);
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-image').src = product.image;
    document.getElementById('product-image').alt = product.name;
}

// Setup event listeners
function setupEventListeners() {
    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCartFromDetail);
    }

    // Back to products button
    const backBtn = document.getElementById('back-to-products');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            window.location.href = 'products.html';
        });
    }

    // Quantity input validation
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            // Ensure quantity is between 1 and 10
            const value = parseInt(this.value);
            if (value < 1) this.value = 1;
            if (value > 10) this.value = 10;
        });
    }
}

// Add product to cart from detail page
function addToCartFromDetail() {
    if (!currentProduct) return;

    const quantityInput = document.getElementById('quantity');
    const quantity = parseInt(quantityInput.value) || 1;

    addToCart(
        currentProduct.id,
        currentProduct.name,
        currentProduct.price,
        currentProduct.image,
        quantity
    );
}

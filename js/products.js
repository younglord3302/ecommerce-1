// Products JavaScript

// Sample product data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 89.99,
        category: "electronics",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 299.99,
        category: "electronics",
        description: "Advanced fitness tracking with heart rate monitoring and GPS.",
        image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400"
    },
    {
        id: 3,
        name: "Casual Cotton T-Shirt",
        price: 24.99,
        category: "clothing",
        description: "Comfortable 100% cotton t-shirt available in multiple colors.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 4,
        name: "JavaScript Mastery Book",
        price: 39.99,
        category: "books",
        description: "Comprehensive guide to modern JavaScript development and best practices.",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400"
    },
    {
        id: 5,
        name: "Laptop Stand",
        price: 49.99,
        category: "electronics",
        description: "Adjustable aluminum laptop stand for better ergonomics and cooling.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"
    },
    {
        id: 6,
        name: "Running Shoes",
        price: 119.99,
        category: "clothing",
        description: "Lightweight running shoes with advanced cushioning technology.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 7,
        name: "Web Development Handbook",
        price: 59.99,
        category: "books",
        description: "Complete guide to full-stack web development with modern frameworks.",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400"
    },
    {
        id: 8,
        name: "Wireless Mouse",
        price: 34.99,
        category: "electronics",
        description: "Ergonomic wireless mouse with customizable RGB lighting.",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400"
    }
];

// DOM elements
let productsGrid;
let featuredProductsGrid;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize page-specific functionality
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        initIndexPage();
    } else if (window.location.pathname.includes('products.html')) {
        initProductsPage();
    }
});

// Index page products display
function initIndexPage() {
    featuredProductsGrid = document.getElementById('featured-products');
    if (featuredProductsGrid) {
        displayFeaturedProducts();
    }
}

// Products page functionality
function initProductsPage() {
    productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        displayAllProducts();

        // Setup category filtering
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');

                // Filter products
                const category = this.dataset.category;
                filterProducts(category);
            });
        });
    }
}

// Display featured products on home page
function displayFeaturedProducts() {
    const featured = products.slice(0, 4); // Show first 4 products as featured
    featuredProductsGrid.innerHTML = '';

    featured.forEach(product => {
        const productCard = createProductCard(product);
        featuredProductsGrid.appendChild(productCard);
    });
}

// Display all products
function displayAllProducts(productsToShow = products) {
    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="price">${formatCurrency(product.price)}</p>
            <p>${product.description}</p>
            <button class="btn btn-secondary" onclick="viewProduct(${product.id})">View Details</button>
        </div>
    `;

    return card;
}

// Filter products by category
function filterProducts(category) {
    let filteredProducts;

    if (category === 'all') {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }

    displayAllProducts(filteredProducts);
}

// View product details
function viewProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// Export products data for use in other scripts
window.ShopEaseProducts = {
    products,
    getProductById: (id) => products.find(product => product.id === parseInt(id)),
    displayAllProducts,
    displayFeaturedProducts,
    createProductCard,
    filterProducts
};

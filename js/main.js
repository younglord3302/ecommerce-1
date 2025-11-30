// Main JavaScript file for global functionality

// Update cart count in navigation
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

// Storage utilities
const Storage = {
    getCart: () => JSON.parse(localStorage.getItem('cart')) || [],
    saveCart: (cart) => localStorage.setItem('cart', JSON.stringify(cart)),
    clearCart: () => localStorage.removeItem('cart')
};

// Format currency
function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 1rem;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        z-index: 1000;
        max-width: 300px;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize common functionality
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();

    // Logo click handler
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
});

// Cart management functions
function addToCart(productId, productName, price, image, quantity = 1) {
    const cart = Storage.getCart();

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            image: image,
            quantity: quantity
        });
    }

    Storage.saveCart(cart);
    updateCartCount();
    showNotification(`${productName} added to cart!`);
}

function removeFromCart(productId) {
    let cart = Storage.getCart();
    cart = cart.filter(item => item.id !== productId);
    Storage.saveCart(cart);
    updateCartCount();
}

function updateCartQuantity(productId, newQuantity) {
    const cart = Storage.getCart();
    const item = cart.find(item => item.id === productId);

    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            Storage.saveCart(cart);
            updateCartCount();
        }
    }
}

function getCartTotal() {
    const cart = Storage.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Export functions for use in other scripts
window.ShopEase = {
    updateCartCount,
    Storage,
    formatCurrency,
    showNotification,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal
};

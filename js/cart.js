// Shopping Cart JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    setupCartEventListeners();
});

// Load and display cart items
function loadCart() {
    const cart = Storage.getCart();

    if (cart.length === 0) {
        showEmptyCart();
        return;
    }

    hideEmptyCart();
    displayCartItems(cart);
    updateCartTotal();
}

// Show empty cart message
function showEmptyCart() {
    document.getElementById('cart-empty').style.display = 'block';
    document.getElementById('cart-items').style.display = 'none';
    document.getElementById('cart-summary').style.display = 'none';
}

// Hide empty cart message
function hideEmptyCart() {
    document.getElementById('cart-empty').style.display = 'none';
    document.getElementById('cart-items').style.display = 'block';
    document.getElementById('cart-summary').style.display = 'block';
}

// Display cart items
function displayCartItems(cart) {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const cartItem = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItem);
    });
}

// Create cart item element
function createCartItemElement(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>${formatCurrency(item.price)} each</p>
        </div>
        <div class="quantity-controls">
            <button class="decrease-qty" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="increase-qty" data-id="${item.id}">+</button>
        </div>
        <div>
            <p class="price">${formatCurrency(item.price * item.quantity)}</p>
            <button class="remove-btn" data-id="${item.id}">×</button>
        </div>
    `;

    return itemDiv;
}

// Update cart total
function updateCartTotal() {
    const total = getCartTotal();
    document.getElementById('cart-total').textContent = formatCurrency(total);
}

// Setup cart event listeners
function setupCartEventListeners() {
    // Quantity increase buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('increase-qty')) {
            const productId = parseInt(e.target.dataset.id);
            updateCartItemQuantity(productId, 1);
        }
    });

    // Quantity decrease buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('decrease-qty')) {
            const productId = parseInt(e.target.dataset.id);
            updateCartItemQuantity(productId, -1);
        }
    });

    // Remove item buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-btn')) {
            const productId = parseInt(e.target.dataset.id);
            removeItemFromCart(productId);
        }
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            window.location.href = 'checkout.html';
        });
    }
}

// Update cart item quantity
function updateCartItemQuantity(productId, change) {
    const cart = Storage.getCart();
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeItemFromCart(productId);
            return;
        }

        Storage.saveCart(cart);
        loadCart();
        updateCartCount();
    }
}

// Remove item from cart
function removeItemFromCart(productId) {
    const cart = Storage.getCart();
    const newCart = cart.filter(item => item.id !== productId);
    Storage.saveCart(newCart);
    loadCart();
    updateCartCount();

    // Show notification
    showNotification('Item removed from cart');
}

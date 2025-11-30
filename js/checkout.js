// Checkout JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutItems();
    setupCheckoutEventListeners();

    // Automatically populate order total
    updateOrderTotal();
});

// Load checkout items
function loadCheckoutItems() {
    const cart = Storage.getCart();

    displayCheckoutItems(cart);
    displayOrderSummary(cart);
}

// Display checkout items in the summary
function displayCheckoutItems(cart) {
    const checkoutItemsContainer = document.getElementById('checkout-items');
    checkoutItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        checkoutItemsContainer.innerHTML = '<p>No items in cart</p>';
        return;
    }

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            <div class="checkout-item-info">
                <h4>${item.name} × ${item.quantity}</h4>
                <p>${formatCurrency(item.price * item.quantity)}</p>
            </div>
        `;
        checkoutItemsContainer.appendChild(itemDiv);
    });
}

// Display order summary in cart section
function displayOrderSummary(cart) {
    const orderSummaryContainer = document.getElementById('checkout-items');
    orderSummaryContainer.innerHTML = '';

    if (cart.length === 0) {
        orderSummaryContainer.innerHTML = '<p>No items in cart</p>';
        return;
    }

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            <div class="checkout-item-details">
                <h4>${item.name} × ${item.quantity}</h4>
            </div>
            <p class="checkout-item-price">${formatCurrency(item.price * item.quantity)}</p>
        `;
        orderSummaryContainer.appendChild(itemDiv);
    });
}

// Update order total
function updateOrderTotal() {
    const total = getCartTotal();
    document.getElementById('order-total').textContent = formatCurrency(total);
}

// Setup checkout event listeners
function setupCheckoutEventListeners() {
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleOrderSubmission);
    }
}

// Handle order submission
function handleOrderSubmission(e) {
    e.preventDefault();

    const cart = Storage.getCart();

    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    // Get form data
    const formData = new FormData(e.target);
    const orderData = {
        name: formData.get('name'),
        email: formData.get('email'),
        address: formData.get('address'),
        city: formData.get('city'),
        zip: formData.get('zip'),
        country: formData.get('country'),
        cardNumber: formData.get('card-number'),
        expiry: formData.get('expiry'),
        cvv: formData.get('cvv'),
        total: getCartTotal(),
        items: cart,
        orderDate: new Date().toISOString()
    };

    // Validate form data
    if (!validateForm(orderData)) {
        return;
    }

    // Simulate order processing
    processOrder(orderData);
}

// Validate checkout form
function validateForm(data) {
    const errors = [];

    // Check required fields
    if (!data.name.trim()) errors.push('Name is required');
    if (!data.email.trim() || !data.email.includes('@')) errors.push('Valid email is required');
    if (!data.address.trim()) errors.push('Address is required');
    if (!data.city.trim()) errors.push('City is required');
    if (!data.zip.trim()) errors.push('ZIP code is required');
    if (!data.cardNumber.trim() || data.cardNumber.replace(/\s/g, '').length < 16) errors.push('Valid card number is required');
    if (!data.expiry.trim()) errors.push('Expiry date is required');
    if (!data.cvv.trim() || data.cvv.length < 3) errors.push('CVV is required');

    if (errors.length > 0) {
        showNotification(errors.join('\n'), 'error');
        return false;
    }

    return true;
}

// Process order
function processOrder(orderData) {
    // Show loading state
    const submitBtn = document.querySelector('#checkout-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;

    // Simulate API call delay
    setTimeout(() => {
        // Store order data (in a real app, this would be sent to server)
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(orderData);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Clear cart
        Storage.clearCart();
        updateCartCount();

        // Show success message
        showNotification('Order placed successfully!', 'success');

        // Redirect or show confirmation
        setTimeout(() => {
            showOrderConfirmation(orderData);
        }, 1000);

    }, 2000);
}

// Show order confirmation
function showOrderConfirmation(orderData) {
    const checkoutSection = document.querySelector('.checkout');
    checkoutSection.innerHTML = `
        <div class="order-confirmation">
            <h2>Order Confirmed!</h2>
            <div class="confirmation-details">
                <p><strong>Order Total:</strong> ${formatCurrency(orderData.total)}</p>
                <p><strong>Items:</strong> ${orderData.items.length} item(s)</p>
                <p><strong>Shipping Address:</strong> ${orderData.address}, ${orderData.city}, ${orderData.zip}, ${orderData.country}</p>
                <p><strong>Email:</strong> ${orderData.email}</p>
            </div>
            <div class="confirmation-actions">
                <a href="index.html" class="btn btn-primary">Continue Shopping</a>
                <button class="btn btn-secondary" onclick="printOrderDetails()">Print Receipt</button>
            </div>
        </div>
    `;
}

// Print order details
function printOrderDetails() {
    window.print();
}

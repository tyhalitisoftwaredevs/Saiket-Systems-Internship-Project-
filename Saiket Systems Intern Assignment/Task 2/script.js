// E-commerce Landing Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Shopping Cart
    let cart = [];
    let cartCount = 0;
    let cartTotal = 0;

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    let isDarkTheme = false;

    themeToggle.addEventListener('click', function() {
        isDarkTheme = !isDarkTheme;
        body.classList.toggle('dark-theme');
        
        const icon = themeToggle.querySelector('i');
        if (isDarkTheme) {
            icon.className = 'fas fa-sun';
            themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
        } else {
            icon.className = 'fas fa-moon';
            themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
        }
    });

    // Add to Cart Functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountElement = document.getElementById('cartCount');
    const cartBtn = document.getElementById('cartBtn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            
            // Add item to cart
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            
            cartCount++;
            cartTotal += price;
            
            // Update cart display
            updateCartDisplay();
            
            // Button feedback
            this.innerHTML = 'Added!';
            this.classList.add('btn-success');
            setTimeout(() => {
                this.innerHTML = 'Add to Cart';
                this.classList.remove('btn-success');
            }, 1000);
        });
    });

    function updateCartDisplay() {
        cartCountElement.textContent = cartCount;
        cartBtn.classList.add('cart-updated');
        setTimeout(() => {
            cartBtn.classList.remove('cart-updated');
        }, 500);
    }

    // Cart Modal
    cartBtn.addEventListener('click', function() {
        const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
        updateCartModal();
        cartModal.show();
    });

    function updateCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartTotalElement = document.getElementById('cartTotal');
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-muted">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span>${item.name} x${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
        }
        
        cartTotalElement.textContent = cartTotal.toFixed(2);
    }

    // Newsletter Form Validation
    const newsletterForm = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('email');
    const subscribeMessage = document.getElementById('subscribeMessage');

    newsletterForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Reset validation
        emailInput.classList.remove('is-valid', 'is-invalid');
        
        if (!emailRegex.test(email)) {
            emailInput.classList.add('is-invalid');
            return;
        }
        
        emailInput.classList.add('is-valid');
        
        // Show success message
        subscribeMessage.classList.remove('d-none');
        newsletterForm.reset();
        emailInput.classList.remove('is-valid');
        
        // Hide message after 3 seconds
        setTimeout(() => {
            subscribeMessage.classList.add('d-none');
        }, 3000);
    });

    // Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Product Card Hover Effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
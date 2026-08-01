// Product data
const products = {
    phones: [
        { name: "Samsung Galaxy S26 Ultra", price: 2150000, img: "images/icons/phone.svg" },
        { name: "Samsung Galaxy S26", price: 1450000, img: "images/icons/phone.svg" },
        { name: "Samsung Galaxy A57", price: 420000, img: "images/icons/phone.svg" },
        { name: "Samsung Galaxy A17 5G", price: 285000, img: "images/icons/phone.svg" },
        { name: "Google Pixel 10a", price: 610000, img: "images/icons/phone.svg" },
        { name: "Google Pixel 10 Pro", price: 1650000, img: "images/icons/phone.svg" },
        { name: "OnePlus 16", price: 980000, img: "images/icons/phone.svg" },
        { name: "OnePlus 15R", price: 720000, img: "images/icons/phone.svg" },
        { name: "Oppo Find X9 Ultra", price: 1750000, img: "images/icons/phone.svg" },
        { name: "Xiaomi 17 Ultra", price: 1350000, img: "images/icons/phone.svg" },
        { name: "Honor Magic 8 Pro", price: 1100000, img: "images/icons/phone.svg" },
        { name: "Nothing Phone (4a)", price: 380000, img: "images/icons/phone.svg" },
        { name: "Nothing Phone (4a) Pro", price: 445000, img: "images/icons/phone.svg" },
        { name: "Infinix Note 60", price: 195000, img: "images/icons/phone.svg" },
        { name: "Infinix Note 60 Pro", price: 235000, img: "images/icons/phone.svg" },
        { name: "Infinix Note 60 Ultra", price: 295000, img: "images/icons/phone.svg" },
        { name: "Tecno Camon 30", price: 165000, img: "images/icons/phone.svg" },
        { name: "Tecno Spark 30", price: 105000, img: "images/icons/phone.svg" },
        { name: "itel P55", price: 68000, img: "images/icons/phone.svg" },
        { name: "Poco X8 Pro", price: 310000, img: "images/icons/phone.svg" },
    ],
    laptops: [
        { name: "Apple MacBook Air M5 13\"", price: 1550000, img: "images/icons/laptop.svg" },
        { name: "Apple MacBook Neo", price: 890000, img: "images/icons/laptop.svg" },
        { name: "Apple MacBook Pro M5 Pro", price: 2450000, img: "images/icons/laptop.svg" },
        { name: "Dell Inspiron 14", price: 720000, img: "images/icons/laptop.svg" },
        { name: "Dell XPS 13", price: 1350000, img: "images/icons/laptop.svg" },
        { name: "HP Pavilion 15", price: 680000, img: "images/icons/laptop.svg" },
        { name: "HP Envy x360", price: 950000, img: "images/icons/laptop.svg" },
        { name: "Lenovo ThinkPad E14", price: 780000, img: "images/icons/laptop.svg" },
        { name: "Lenovo Legion Slim 5", price: 1450000, img: "images/icons/laptop.svg" },
        { name: "Lenovo IdeaPad Slim 3", price: 520000, img: "images/icons/laptop.svg" },
        { name: "Asus Zenbook A14", price: 980000, img: "images/icons/laptop.svg" },
        { name: "Asus Vivobook 15", price: 610000, img: "images/icons/laptop.svg" },
        { name: "Acer Swift Air 14", price: 895000, img: "images/icons/laptop.svg" },
        { name: "Acer Aspire Go 15", price: 480000, img: "images/icons/laptop.svg" },
        { name: "MSI Prestige Flip 14 AI+", price: 1650000, img: "images/icons/laptop.svg" },
        { name: "Microsoft Surface Laptop Ultra", price: 2100000, img: "images/icons/laptop.svg" },
        { name: "Razer Blade 16", price: 3400000, img: "images/icons/laptop.svg" },
        { name: "Framework Laptop 13", price: 1250000, img: "images/icons/laptop.svg" },
        { name: "Alienware 16X Aurora", price: 2650000, img: "images/icons/laptop.svg" },
        { name: "Gigabyte Aero X16", price: 1980000, img: "images/icons/laptop.svg" },
    ],
    ipads: [
        { name: "iPad 9th Gen", price: 380000, img: "images/icons/ipad.svg" },
        { name: "iPad Air 5th Gen", price: 650000, img: "images/icons/ipad.svg" },
        { name: "iPad Mini 6th Gen", price: 590000, img: "images/icons/ipad.svg" },
        { name: "iPad Pro 11-inch", price: 1150000, img: "images/icons/ipad.svg" },
    ],
    routers: [
        { name: "TP-Link Archer C6", price: 35000, img: "images/icons/router.svg" },
        { name: "TP-Link Archer AX10", price: 58000, img: "images/icons/router.svg" },
        { name: "MTN 4G Wi-Fi Router", price: 28000, img: "images/icons/router.svg" },
        { name: "Glo 4G LTE Router", price: 25000, img: "images/icons/router.svg" },
        { name: "Airtel 4G Router", price: 26500, img: "images/icons/router.svg" },
        { name: "Huawei B310 Router", price: 42000, img: "images/icons/router.svg" },
        { name: "Huawei B535 Router", price: 65000, img: "images/icons/router.svg" },
        { name: "Tenda AC10 Router", price: 31000, img: "images/icons/router.svg" },
        { name: "Netgear Nighthawk AX12", price: 145000, img: "images/icons/router.svg" },
        { name: "D-Link DIR-825 Router", price: 39000, img: "images/icons/router.svg" },
    ]
};

// Rendering products into their grids
function renderProducts() {
    for (const category in products) {
        const grid = document.getElementById(`${category}-grid`);
        if (!grid) continue;

        products[category].forEach((product) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
        <img src="${product.img}" alt="${product.name}" loading="lazy">
        <h3>${product.name}</h3>
        <p class="price">₦${product.price.toLocaleString('en-NG')}</p>
        <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}">Add to Cart</button>
      `;
            grid.appendChild(card);
        });
    }
}
// Auto-generation of  brand checkboxes from product names
function getBrand(productName) {
    // Assumes brand is the first word of the product name (e.g. "Samsung Galaxy S26" -> "Samsung")
    return productName.split(' ')[0];
}

function generateBrandFilters() {
    const brandSet = new Set();

    for (const category in products) {
        products[category].forEach((product) => {
            brandSet.add(getBrand(product.name));
        });
    }

    const brandContainer = document.getElementById('brand-filters');
    const sortedBrands = Array.from(brandSet).sort();

    sortedBrands.forEach((brand) => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="checkbox" class="filter-brand" value="${brand}" checked> ${brand}`;
        brandContainer.appendChild(label);
    });
}

generateBrandFilters();
// Search functionality
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-bar button');

// Combined filter + search 
function applyFiltersAndSearch() {
    const query = searchInput.value.trim().toLowerCase();

    const checkedCategories = Array.from(document.querySelectorAll('.filter-category:checked'))
        .map((cb) => cb.value);

    const checkedBrands = Array.from(document.querySelectorAll('.filter-brand:checked'))
        .map((cb) => cb.value);

    const priceRadio = document.querySelector('.filter-price:checked');
    const [minPrice, maxPrice] = priceRadio.value === 'all'
        ? [0, Infinity]
        : priceRadio.value.split('-').map(Number);

    for (const category in products) {
        const grid = document.getElementById(`${category}-grid`);
        const section = grid.closest('.products');
        if (!grid) continue;

        grid.innerHTML = '';


        if (!checkedCategories.includes(category)) {
            section.style.display = 'none';
            continue;
        }

        const filtered = products[category].filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(query);
            const matchesBrand = checkedBrands.includes(getBrand(product.name));
            const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
            return matchesSearch && matchesBrand && matchesPrice;
        });

        filtered.forEach((product) => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
        <img src="${product.img}" alt="${product.name}" loading="lazy">
        <h3>${product.name}</h3>
        <p class="price">₦${product.price.toLocaleString('en-NG')}</p>
        <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}">Add to Cart</button>
      `;
            grid.appendChild(card);
        });

        section.style.display = filtered.length === 0 ? 'none' : '';
    }

    attachAddToCartListeners();
}

//  Wire up all filter inputs to trigger re-filtering 
document.querySelectorAll('.filter-category, .filter-price').forEach((input) => {
    input.addEventListener('change', applyFiltersAndSearch);
});

// Brand checkboxes are generated dynamically, so attach listeners after creating them
document.querySelectorAll('.filter-brand').forEach((input) => {
    input.addEventListener('change', applyFiltersAndSearch);
});

searchButton.addEventListener('click', applyFiltersAndSearch);
searchInput.addEventListener('keyup', applyFiltersAndSearch);

//Clear filters button 
document.getElementById('clear-filters').addEventListener('click', () => {
    document.querySelectorAll('.filter-category, .filter-brand').forEach((cb) => (cb.checked = true));
    document.querySelector('.filter-price[value="all"]').checked = true;
    searchInput.value = '';
    applyFiltersAndSearch();
});

// Initial render on page load
applyFiltersAndSearch();

renderProducts();
// Grabing of all the slides and controls
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');
const slider = document.getElementById('hero-slider');

let currentSlide = 0;
let autoSlideInterval;


function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');


    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;

    currentSlide = index;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Next / Prev button clicks
nextBtn.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    resetAutoSlide();
});

// Dot clicks
dots.forEach((dot) => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-slide'));
        goToSlide(index);
        resetAutoSlide();
    });
});

// Auto-slide every 5 seconds
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

startAutoSlide();

// Touch / swipe support 
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50; // minimum px distance to count as a swipe

    if (touchEndX < touchStartX - swipeThreshold) {
        // Swiped left -> next slide
        goToSlide(currentSlide + 1);
        resetAutoSlide();
    }

    if (touchEndX > touchStartX + swipeThreshold) {
        // Swiped right -> previous slide
        goToSlide(currentSlide - 1);
        resetAutoSlide();
    }
}

// Cart functionality
let cart = [];

const cartCountEl = document.getElementById('cart-count');

function attachAddToCartListeners() {
    document.querySelectorAll('.add-to-cart').forEach((button) => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price'));

            const existingItem = cart.find((item) => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            updateCartCount();
            showAddedFeedback(button);
        });
    });
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;
}

// Quick visual feedback when you click "Add to Cart"
function showAddedFeedback(button) {
    const originalText = button.textContent;
    button.textContent = 'Added ✓';
    button.disabled = true;

    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 800);
}

// Cart panel open/close
const cartToggle = document.getElementById('cart-toggle');
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');

cartToggle.addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
});

closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function openCart() {
    cartPanel.classList.add('active');
    cartOverlay.classList.add('active');
    renderCartItems();
}

function closeCart() {
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// Render cart items into the panel 
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total-amount');

function formatNaira(amount) {
    return '₦' + amount.toLocaleString('en-NG');
}

function renderCartItems() {
    // Clear current contents
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        cartTotalEl.textContent = formatNaira(0);
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item';
        itemRow.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${formatNaira(item.price)}</p>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn decrease" data-index="${index}">−</button>
        <span>${item.quantity}</span>
        <button class="qty-btn increase" data-index="${index}">+</button>
      </div>
    `;

        cartItemsContainer.appendChild(itemRow);
    });

    cartTotalEl.textContent = formatNaira(total);

    // Attach listeners to the newly created +/- buttons
    document.querySelectorAll('.qty-btn.increase').forEach((btn) => {
        btn.addEventListener('click', () => changeQuantity(btn.dataset.index, 1));
    });

    document.querySelectorAll('.qty-btn.decrease').forEach((btn) => {
        btn.addEventListener('click', () => changeQuantity(btn.dataset.index, -1));
    });
}

function changeQuantity(index, delta) {
    const item = cart[index];
    item.quantity += delta;

    if (item.quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCartCount();
    renderCartItems();
}

// Hamburger menu toggle
const hamburgerBtn = document.getElementById('hamburger-btn');
const mainNav = document.querySelector('.main-nav');

hamburgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});
// Checkout modal open/close
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutModal = document.getElementById('checkout-modal');
const proceedToCheckoutBtn = document.getElementById('proceed-to-checkout');
const closeCheckoutBtn = document.getElementById('close-checkout');

proceedToCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty. Add something before checking out!');
        return;
    }
    closeCart();
    openCheckout();
});

closeCheckoutBtn.addEventListener('click', closeCheckout);
checkoutOverlay.addEventListener('click', closeCheckout);

function openCheckout() {
    renderCheckoutSummary();
    checkoutOverlay.classList.add('active');
    checkoutModal.classList.add('active');
}

function closeCheckout() {
    checkoutOverlay.classList.remove('active');
    checkoutModal.classList.remove('active');
}

const DELIVERY_FEE = 2500;

function renderCheckoutSummary() {
    const itemsContainer = document.getElementById('checkout-items');
    itemsContainer.innerHTML = '';

    let subtotal = 0;

    cart.forEach((item) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const row = document.createElement('div');
        row.className = 'checkout-item-row';
        row.innerHTML = `<span>${item.name} × ${item.quantity}</span><span>${formatNaira(itemTotal)}</span>`;
        itemsContainer.appendChild(row);
    });

    document.getElementById('checkout-subtotal').textContent = formatNaira(subtotal);
    document.getElementById('checkout-delivery').textContent = formatNaira(DELIVERY_FEE);
    document.getElementById('checkout-total').textContent = formatNaira(subtotal + DELIVERY_FEE);
}

// Handling of order submission 
const checkoutForm = document.getElementById('checkout-form');
const confirmationOverlay = document.getElementById('confirmation-overlay');

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('checkout-name').value;

    // Generating a simple fake order ID
    const orderId = 'NG' + Math.floor(100000 + Math.random() * 900000);

    document.getElementById('confirm-name').textContent = name;
    document.getElementById('confirm-order-id').textContent = '#' + orderId;

    closeCheckout();
    confirmationOverlay.classList.add('active');

    // Cleaingr the cart since the "order" is placed
    cart = [];
    updateCartCount();
});

document.getElementById('close-confirmation').addEventListener('click', () => {
    confirmationOverlay.classList.remove('active');
    checkoutForm.reset();
});

// Contact form submission
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value;

        alert(`Thanks, ${name}! Your message has been received. We'll get back to you soon.`);

        contactForm.reset();
    });
}
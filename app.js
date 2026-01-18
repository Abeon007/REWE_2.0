// Demo data
const products = {
    fruit: [
        { id: 1, name: "Bananas", price: 1.29, weight: "per kg", icon: "fas fa-banana" },
        { id: 2, name: "Apples", price: 2.49, weight: "per kg", icon: "fas fa-apple-alt" },
        { id: 3, name: "Oranges", price: 1.99, weight: "per kg", icon: "fas fa-orange" },
        { id: 4, name: "Strawberries", price: 3.99, weight: "500g", icon: "fas fa-strawberry" },
        { id: 5, name: "Grapes", price: 4.49, weight: "per kg", icon: "fas fa-grapes" },
        { id: 6, name: "Avocados", price: 1.79, weight: "each", icon: "fas fa-avocado" }
    ],
    vegetables: [
        { id: 7, name: "Tomatoes", price: 2.99, weight: "per kg", icon: "fas fa-tomato" },
        { id: 8, name: "Cucumbers", price: 0.99, weight: "each", icon: "fas fa-cucumber" },
        { id: 9, name: "Bell Peppers", price: 1.49, weight: "each", icon: "fas fa-pepper" },
        { id: 10, name: "Carrots", price: 1.19, weight: "per kg", icon: "fas fa-carrot" },
        { id: 11, name: "Potatoes", price: 2.29, weight: "per kg", icon: "fas fa-potato" },
        { id: 12, name: "Lettuce", price: 1.79, weight: "each", icon: "fas fa-leaf" }
    ],
    bakery: [
        { id: 13, name: "Whole Wheat Bread", price: 2.49, weight: "500g", icon: "fas fa-bread-loaf" },
        { id: 14, name: "Croissants", price: 0.89, weight: "each", icon: "fas fa-croissant" },
        { id: 15, name: "Bagels", price: 1.29, weight: "pack of 4", icon: "fas fa-bagel" },
        { id: 16, name: "Baguette", price: 1.99, weight: "each", icon: "fas fa-baguette" },
        { id: 17, name: "Pretzels", price: 1.49, weight: "pack of 6", icon: "fas fa-pretzel" }
    ],
    "snack-savory": [
        { id: 18, name: "Potato Chips", price: 1.99, weight: "200g", icon: "fas fa-chips" },
        { id: 19, name: "Mixed Nuts", price: 3.49, weight: "250g", icon: "fas fa-nuts" },
        { id: 20, name: "Cheese Crackers", price: 2.29, weight: "150g", icon: "fas fa-cracker" },
        { id: 21, name: "Beef Jerky", price: 4.99, weight: "100g", icon: "fas fa-meat" }
    ],
    "snack-sweet": [
        { id: 22, name: "Chocolate Bar", price: 1.49, weight: "100g", icon: "fas fa-candy" },
        { id: 23, name: "Gummy Bears", price: 2.99, weight: "300g", icon: "fas fa-gummy" },
        { id: 24, name: "Cookies", price: 2.49, weight: "250g", icon: "fas fa-cookie" },
        { id: 25, name: "Ice Cream", price: 3.99, weight: "500ml", icon: "fas fa-ice-cream" }
    ],
    other: [
        { id: 26, name: "Milk", price: 1.19, weight: "1L", icon: "fas fa-milk" },
        { id: 27, name: "Eggs", price: 2.79, weight: "10 pieces", icon: "fas fa-egg" },
        { id: 28, name: "Bottled Water", price: 0.49, weight: "1.5L", icon: "fas fa-water" },
        { id: 29, name: "Coffee", price: 4.99, weight: "250g", icon: "fas fa-coffee" },
        { id: 30, name: "Pasta", price: 1.29, weight: "500g", icon: "fas fa-pasta" }
    ]
};

// Language texts
const texts = {
    en: {
        welcomeTitle: "Welcome to REWE self-checkout",
        welcomeSubtitle: "Scan your first item to begin",
        scanTip: "Tip: Hold barcode facing up towards the scanner for best results",
        helpTip: "Need help? Tap the help button in the bottom right corner",
        scanItem: "Scan item",
        searchItem: "Search item",
        addBag: "Add bag",
        undo: "Undo last item",
        cart: "Your Cart",
        items: "items",
        emptyCart: "Your cart is empty",
        emptyCartSub: "Scan or search for items to add them",
        subtotal: "Subtotal",
        bagFee: "Bag fee",
        coupons: "Coupons",
        total: "Total",
        checkout: "Proceed to checkout",
        couponsTitle: "Coupons & Savings",
        couponsSubtitle: "Apply coupons or continue to payment",
        skipCoupons: "Skip coupons",
        continuePayment: "Continue to payment",
        paymentTitle: "Select Payment Method",
        paymentSubtitle: "Choose how you'd like to pay",
        cardPayment: "Card payment",
        cardDesc: "Debit / Credit / EC Card",
        cashPayment: "Cash payment",
        cashDesc: "Pay with cash",
        giftPayment: "Gift card",
        giftDesc: "Use REWE gift card",
        backToCoupons: "Back to coupons",
        completeTitle: "Payment successful!",
        completeSubtitle: "Thank you for shopping at REWE",
        transactionId: "Transaction ID:",
        paymentMethod: "Payment method:",
        totalPaid: "Total paid:",
        time: "Time:",
        newTransaction: "Start new transaction",
        feedback: "How was your self-checkout experience?",
        searchTitle: "Search Products",
        bagTitle: "Add shopping bag",
        standardBag: "Standard shopping bag",
        standardBagDesc: "Reusable plastic bag (€0.25)",
        ecoBag: "Eco-friendly bag",
        ecoBagDesc: "Biodegradable bag (€0.35)",
        noBag: "No bag needed",
        noBagDesc: "I brought my own bag",
        add: "Add",
        skip: "Skip",
        confirmTitle: "Confirm Payment",
        confirmText: "Complete transaction of",
        confirmDesc: "This action will process your payment and complete the transaction.",
        cancel: "Cancel",
        confirmPayment: "Confirm Payment",
        helpTitle: "Help & Assistance",
        scanningHelp: "Scanning Items",
        scanningDesc: "Hold the barcode facing up towards the red scanner light. Wait for the beep sound to confirm the item was scanned.",
        undoHelp: "Correcting Mistakes",
        undoDesc: "Use the \"Undo last item\" button to remove the most recently added item from your cart.",
        bagHelp: "Adding Bags",
        bagHelpDesc: "If you need a shopping bag, tap \"Add bag\" and select the type of bag you want. Bag fees will be added to your total.",
        couponsHelp: "Using Coupons",
        couponsHelpDesc: "After scanning all items, you can apply coupons on the coupons screen to get discounts on your purchase.",
        paymentHelp: "Payment Options",
        paymentHelpDesc: "We accept cash, debit/credit cards (EC, Visa, Mastercard), and REWE gift cards.",
        moreHelp: "Need more help?",
        callAssistance: "Call for assistance",
        categories: {
            fruit: "Fruit",
            vegetables: "Vegetables",
            bakery: "Bakery",
            "snack-savory": "Snack Savory",
            "snack-sweet": "Snack Sweet",
            other: "Other"
        },
        toastAdded: "Added:",
        weight: "kg"
    },
    de: {
        welcomeTitle: "Willkommen an der REWE Selbstbedienungskasse",
        welcomeSubtitle: "Scannen Sie Ihren ersten Artikel, um zu beginnen",
        scanTip: "Tipp: Halten Sie den Barcode nach oben zum Scanner für beste Ergebnisse",
        helpTip: "Brauchen Sie Hilfe? Tippen Sie auf die Hilfe-Schaltfläche unten rechts",
        scanItem: "Artikel scannen",
        searchItem: "Artikel suchen",
        addBag: "Tasche hinzufügen",
        undo: "Letzten Artikel rückgängig",
        cart: "Ihr Warenkorb",
        items: "Artikel",
        emptyCart: "Ihr Warenkorb ist leer",
        emptyCartSub: "Scannen oder suchen Sie Artikel, um sie hinzuzufügen",
        subtotal: "Zwischensumme",
        bagFee: "Taschengebühr",
        coupons: "Gutscheine",
        total: "Gesamt",
        checkout: "Zur Kasse gehen",
        couponsTitle: "Gutscheine & Ersparnisse",
        couponsSubtitle: "Gutscheine einlösen oder zur Zahlung fortfahren",
        skipCoupons: "Gutscheine überspringen",
        continuePayment: "Zur Zahlung fortfahren",
        paymentTitle: "Zahlungsmethode wählen",
        paymentSubtitle: "Wählen Sie, wie Sie bezahlen möchten",
        cardPayment: "Kartenzahlung",
        cardDesc: "Debit / Kredit / EC-Karte",
        cashPayment: "Barzahlung",
        cashDesc: "Mit Bargeld bezahlen",
        giftPayment: "Geschenkkarte",
        giftDesc: "REWE Geschenkkarte verwenden",
        backToCoupons: "Zurück zu Gutscheinen",
        completeTitle: "Zahlung erfolgreich!",
        completeSubtitle: "Vielen Dank für Ihren Einkauf bei REWE",
        transactionId: "Transaktions-ID:",
        paymentMethod: "Zahlungsmethode:",
        totalPaid: "Gesamtbetrag:",
        time: "Zeit:",
        newTransaction: "Neue Transaktion",
        feedback: "Wie war Ihre Selbstbedienungskassen-Erfahrung?",
        searchTitle: "Produkte suchen",
        bagTitle: "Einkaufstasche hinzufügen",
        standardBag: "Standard-Einkaufstasche",
        standardBagDesc: "Wiederverwendbare Plastiktasche (€0,25)",
        ecoBag: "Umweltfreundliche Tasche",
        ecoBagDesc: "Biologisch abbaubare Tasche (€0,35)",
        noBag: "Keine Tasche benötigt",
        noBagDesc: "Ich habe meine eigene Tasche mitgebracht",
        add: "Hinzufügen",
        skip: "Überspringen",
        confirmTitle: "Zahlung bestätigen",
        confirmText: "Transaktion abschließen von",
        confirmDesc: "Diese Aktion verarbeitet Ihre Zahlung und schließt die Transaktion ab.",
        cancel: "Abbrechen",
        confirmPayment: "Zahlung bestätigen",
        helpTitle: "Hilfe & Unterstützung",
        scanningHelp: "Artikel scannen",
        scanningDesc: "Halten Sie den Barcode nach oben zum roten Scannerlicht. Warten Sie auf den Piepton, um zu bestätigen, dass der Artikel gescannt wurde.",
        undoHelp: "Fehler korrigieren",
        undoDesc: "Verwenden Sie die Schaltfläche \"Letzten Artikel rückgängig\", um den zuletzt hinzugefügten Artikel aus Ihrem Warenkorb zu entfernen.",
        bagHelp: "Taschen hinzufügen",
        bagHelpDesc: "Wenn Sie eine Einkaufstasche benötigen, tippen Sie auf \"Tasche hinzufügen\" und wählen Sie die gewünschte Taschenart. Taschengebühren werden zu Ihrem Gesamtbetrag addiert.",
        couponsHelp: "Gutscheine verwenden",
        couponsHelpDesc: "Nach dem Scannen aller Artikel können Sie auf dem Gutschein-Bildschirm Gutscheine einlösen, um Rabatte auf Ihren Einkauf zu erhalten.",
        paymentHelp: "Zahlungsoptionen",
        paymentHelpDesc: "Wir akzeptieren Bargeld, Debit-/Kreditkarten (EC, Visa, Mastercard) und REWE-Geschenkkarten.",
        moreHelp: "Brauchen Sie mehr Hilfe?",
        callAssistance: "Hilfe anrufen",
        categories: {
            fruit: "Obst",
            vegetables: "Gemüse",
            bakery: "Bäckerei",
            "snack-savory": "Herzhafte Snacks",
            "snack-sweet": "Süße Snacks",
            other: "Sonstiges"
        },
        toastAdded: "Hinzugefügt:",
        weight: "kg"
    }
};

// App state
const state = {
    cart: [],
    bagAdded: false,
    currentStep: 1,
    currentLanguage: 'en',
    totalWeight: 0,
    couponDiscount: 0,
    bagFee: 0
};

// DOM Elements
const elements = {
    // Screens
    screens: {
        welcome: document.getElementById('welcome-screen'),
        coupons: document.getElementById('coupons-screen'),
        payment: document.getElementById('payment-screen'),
        complete: document.getElementById('complete-screen')
    },
    
    // Buttons
    scanItemBtn: document.getElementById('scan-item-btn'),
    searchItemBtn: document.getElementById('search-item-btn'),
    addBagBtn: document.getElementById('add-bag-btn'),
    undoBtn: document.getElementById('undo-btn'),
    checkoutBtn: document.getElementById('checkout-btn'),
    skipCouponsBtn: document.getElementById('skip-coupons-btn'),
    continueToPaymentBtn: document.getElementById('continue-to-payment-btn'),
    backToCouponsBtn: document.getElementById('back-to-coupons-btn'),
    newTransactionBtn: document.getElementById('new-transaction-btn'),
    helpBtn: document.getElementById('help-btn'),
    
    // Language
    langToggle: document.getElementById('lang-toggle'),
    langButtons: document.querySelectorAll('.lang-btn'),
    
    // Cart
    cartItems: document.getElementById('cart-items'),
    itemCount: document.getElementById('item-count'),
    subtotal: document.getElementById('subtotal'),
    bagFee: document.getElementById('bag-fee'),
    couponDiscount: document.getElementById('coupon-discount'),
    total: document.getElementById('total'),
    
    // Progress steps
    steps: document.querySelectorAll('.step'),
    
    // Weight
    weightValue: document.getElementById('weight-value'),
    
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.querySelector('.toast-message'),
    
    // Modals
    modals: {
        search: document.getElementById('search-modal'),
        bag: document.getElementById('bag-modal'),
        paymentConfirm: document.getElementById('payment-confirm-modal'),
        help: document.getElementById('help-modal')
    },
    
    // Modal close buttons
    closeSearchModal: document.getElementById('close-search-modal'),
    closeBagModal: document.getElementById('close-bag-modal'),
    closePaymentConfirmModal: document.getElementById('close-payment-confirm-modal'),
    closeHelpModal: document.getElementById('close-help-modal'),
    
    // Category tabs
    categoryTabs: document.querySelectorAll('.category-tab'),
    categoryContents: document.querySelectorAll('.category-content'),
    
    // Payment
    paymentOptions: document.querySelectorAll('.payment-option'),
    confirmTotal: document.getElementById('confirm-total'),
    cancelPaymentBtn: document.getElementById('cancel-payment-btn'),
    confirmPaymentBtn: document.getElementById('confirm-payment-btn'),
    
    // Complete screen
    paymentMethodUsed: document.getElementById('payment-method-used'),
    totalPaid: document.getElementById('total-paid'),
    transactionTime: document.getElementById('transaction-time'),
    
    // Bag options
    bagAddButtons: document.querySelectorAll('.btn-bag-add'),
    bagSkipButton: document.querySelector('.btn-bag-skip')
};

// Initialize the app
function init() {
    // Load product grids
    loadProductGrids();
    
    // Set up event listeners
    setupEventListeners();
    
    // Set initial language
    updateLanguage('en');
    
    // Update cart display
    updateCart();
}

// Load products into search modal
function loadProductGrids() {
    for (const category in products) {
        const container = document.querySelector(`[data-category="${category}"] .product-grid`);
        if (!container) continue;
        
        container.innerHTML = '';
        
        products[category].forEach(product => {
            const productElement = document.createElement('div');
            productElement.className = 'product-item';
            productElement.dataset.id = product.id;
            productElement.dataset.name = product.name;
            productElement.dataset.price = product.price;
            productElement.dataset.weight = product.weight;
            
            // Use a generic icon if the specific one doesn't exist
            const iconClass = product.icon || 'fas fa-shopping-basket';
            
            productElement.innerHTML = `
                <div class="product-icon">
                    <i class="${iconClass}"></i>
                </div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">€${product.price.toFixed(2)}</div>
                <div class="product-weight">${product.weight}</div>
            `;
            
            container.appendChild(productElement);
            
            // Add click event to add product to cart
            productElement.addEventListener('click', () => {
                addToCart(product);
                closeModal('search');
            });
        });
    }
}

// Set up all event listeners
function setupEventListeners() {
    // Main action buttons
    elements.scanItemBtn.addEventListener('click', scanRandomItem);
    elements.searchItemBtn.addEventListener('click', () => openModal('search'));
    elements.addBagBtn.addEventListener('click', () => openModal('bag'));
    elements.undoBtn.addEventListener('click', undoLastItem);
    elements.checkoutBtn.addEventListener('click', goToCoupons);
    
    // Language toggle
    elements.langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            updateLanguage(lang);
        });
    });
    
    // Progress navigation
    elements.skipCouponsBtn.addEventListener('click', goToPayment);
    elements.continueToPaymentBtn.addEventListener('click', goToPayment);
    elements.backToCouponsBtn.addEventListener('click', goToCoupons);
    elements.newTransactionBtn.addEventListener('click', resetTransaction);
    
    // Help button
    elements.helpBtn.addEventListener('click', () => openModal('help'));
    
    // Modal close buttons
    elements.closeSearchModal.addEventListener('click', () => closeModal('search'));
    elements.closeBagModal.addEventListener('click', () => closeModal('bag'));
    elements.closePaymentConfirmModal.addEventListener('click', () => closeModal('paymentConfirm'));
    elements.closeHelpModal.addEventListener('click', () => closeModal('help'));
    
    // Category tabs
    elements.categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            
            // Update active tab
            elements.categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding content
            elements.categoryContents.forEach(content => {
                content.classList.remove('active');
                if (content.dataset.category === category) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Payment options
    elements.paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            const method = option.dataset.method;
            openPaymentConfirmation(method);
        });
    });
    
    // Payment confirmation
    elements.cancelPaymentBtn.addEventListener('click', () => closeModal('paymentConfirm'));
    elements.confirmPaymentBtn.addEventListener('click', completePayment);
    
    // Bag options
    elements.bagAddButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const price = parseFloat(btn.dataset.price);
            addBag(price);
            closeModal('bag');
        });
    });
    
    elements.bagSkipButton.addEventListener('click', () => {
        closeModal('bag');
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                const modalId = overlay.id.replace('-modal', '');
                closeModal(modalId);
            }
        });
    });
}

// Language switching
function updateLanguage(lang) {
    state.currentLanguage = lang;
    
    // Update language buttons
    elements.langButtons.forEach(btn => {
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    const t = texts[lang];
    
    // Update all text elements
    document.querySelectorAll('[data-text]').forEach(element => {
        const key = element.dataset.text;
        if (t[key]) {
            element.textContent = t[key];
        }
    });
    
    // Update specific elements
    document.querySelector('#welcome-screen h1').textContent = t.welcomeTitle;
    document.querySelector('#welcome-screen .screen-subtitle').textContent = t.welcomeSubtitle;
    document.querySelector('.scan-hint p').textContent = t.scanTip;
    document.querySelector('.help-tip p').textContent = t.helpTip;
    document.querySelector('#scan-item-btn').innerHTML = `<i class="fas fa-barcode"></i> ${t.scanItem}`;
    document.querySelector('#search-item-btn').innerHTML = `<i class="fas fa-search"></i> ${t.searchItem}`;
    document.querySelector('#add-bag-btn').innerHTML = `<i class="fas fa-shopping-bag"></i> ${t.addBag}`;
    document.querySelector('#undo-btn').innerHTML = `<i class="fas fa-undo"></i> ${t.undo}`;
    document.querySelector('.cart-header h2').innerHTML = `<i class="fas fa-shopping-cart"></i> ${t.cart}`;
    document.querySelector('.empty-cart p').textContent = t.emptyCart;
    document.querySelector('.empty-cart-sub').textContent = t.emptyCartSub;
    document.querySelector('#checkout-btn').innerHTML = `${t.checkout} <i class="fas fa-lock"></i>`;
    document.querySelector('#coupons-screen h1').textContent = t.couponsTitle;
    document.querySelector('#coupons-screen .screen-subtitle').textContent = t.couponsSubtitle;
    document.querySelector('#skip-coupons-btn').textContent = t.skipCoupons;
    document.querySelector('#continue-to-payment-btn').innerHTML = `${t.continuePayment} <i class="fas fa-arrow-right"></i>`;
    document.querySelector('#payment-screen h1').textContent = t.paymentTitle;
    document.querySelector('#payment-screen .screen-subtitle').textContent = t.paymentSubtitle;
    document.querySelector('#back-to-coupons-btn').innerHTML = `<i class="fas fa-arrow-left"></i> ${t.backToCoupons}`;
    document.querySelector('#complete-screen h1').textContent = t.completeTitle;
    document.querySelector('#complete-screen .screen-subtitle').textContent = t.completeSubtitle;
    document.querySelector('#new-transaction-btn').innerHTML = `<i class="fas fa-receipt"></i> ${t.newTransaction}`;
    document.querySelector('.feedback-prompt p').textContent = t.feedback;
    
    // Update category tabs
    elements.categoryTabs.forEach(tab => {
        const category = tab.dataset.category;
        if (t.categories[category]) {
            tab.textContent = t.categories[category];
        }
    });
    
    // Update weight display
    updateWeightDisplay();
    
    // Update cart items text if any
    updateCart();
}

// Update weight display with current language
function updateWeightDisplay() {
    const t = texts[state.currentLanguage];
    elements.weightValue.textContent = `${state.totalWeight.toFixed(3)} ${t.weight}`;
}

// Cart management
function addToCart(product, quantity = 1) {
    // Check if item already exists in cart
    const existingItemIndex = state.cart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex > -1) {
        // Update quantity
        state.cart[existingItemIndex].quantity += quantity;
    } else {
        // Add new item
        const cartItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            weight: product.weight,
            quantity: quantity
        };
        state.cart.push(cartItem);
    }
    
    // Update weight (simulate with random weight)
    state.totalWeight += (Math.random() * 0.5 + 0.1);
    
    // Show toast notification
    showToast(`${texts[state.currentLanguage].toastAdded} ${product.name}`);
    
    // Update UI
    updateCart();
    updateWeightDisplay();
    
    // Enable checkout button if cart has items
    if (state.cart.length > 0) {
        elements.checkoutBtn.disabled = false;
    }
}

function removeFromCart(itemId) {
    const itemIndex = state.cart.findIndex(item => item.id === itemId);
    
    if (itemIndex > -1) {
        // Remove item from cart
        state.cart.splice(itemIndex, 1);
        
        // Update UI
        updateCart();
        updateWeightDisplay();
        
        // Disable checkout button if cart is empty
        if (state.cart.length === 0) {
            elements.checkoutBtn.disabled = true;
        }
    }
}

function updateCart() {
    const t = texts[state.currentLanguage];
    
    // Update item count
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.itemCount.textContent = `${totalItems} ${t.items}`;
    
    // Clear cart items container
    elements.cartItems.innerHTML = '';
    
    if (state.cart.length === 0) {
        // Show empty cart message
        elements.cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p>${t.emptyCart}</p>
                <p class="empty-cart-sub">${t.emptyCartSub}</p>
            </div>
        `;
    } else {
        // Render cart items
        state.cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.dataset.id = item.id;
            
            const totalPrice = item.price * item.quantity;
            
            itemElement.innerHTML = `
                <div class="item-info">
                    <div class="item-name">${item.name}</div>
                    <div class="item-details">
                        <span>${item.weight}</span>
                        <span>× ${item.quantity}</span>
                    </div>
                </div>
                <div class="item-price">€${totalPrice.toFixed(2)}</div>
                <div class="item-actions">
                    <div class="item-quantity">
                        <button class="quantity-btn decrease">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase">+</button>
                    </div>
                    <button class="item-remove">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            elements.cartItems.appendChild(itemElement);
            
            // Add event listeners for quantity buttons
            const decreaseBtn = itemElement.querySelector('.decrease');
            const increaseBtn = itemElement.querySelector('.increase');
            const removeBtn = itemElement.querySelector('.item-remove');
            
            decreaseBtn.addEventListener('click', () => {
                if (item.quantity > 1) {
                    item.quantity--;
                    updateCart();
                } else {
                    removeFromCart(item.id);
                }
            });
            
            increaseBtn.addEventListener('click', () => {
                item.quantity++;
                updateCart();
            });
            
            removeBtn.addEventListener('click', () => {
                removeFromCart(item.id);
            });
        });
    }
    
    // Update cart summary
    updateCartSummary();
}

function updateCartSummary() {
    const t = texts[state.currentLanguage];
    
    // Calculate subtotal
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update summary elements
    elements.subtotal.textContent = `€${subtotal.toFixed(2)}`;
    elements.bagFee.textContent = `€${state.bagFee.toFixed(2)}`;
    elements.couponDiscount.textContent = `-€${state.couponDiscount.toFixed(2)}`;
    
    // Calculate total
    const total = subtotal + state.bagFee - state.couponDiscount;
    elements.total.textContent = `€${total.toFixed(2)}`;
    
    // Update labels
    document.querySelectorAll('.summary-row:nth-child(1) span:first-child').forEach(el => {
        el.textContent = t.subtotal;
    });
    document.querySelectorAll('.summary-row:nth-child(2) span:first-child').forEach(el => {
        el.textContent = t.bagFee;
    });
    document.querySelectorAll('.summary-row:nth-child(3) span:first-child').forEach(el => {
        el.textContent = t.coupons;
    });
    document.querySelectorAll('.summary-row.total span:first-child').forEach(el => {
        el.textContent = t.total;
    });
}

function undoLastItem() {
    if (state.cart.length > 0) {
        const lastItem = state.cart[state.cart.length - 1];
        removeFromCart(lastItem.id);
        
        // Show toast
        showToast(`Removed: ${lastItem.name}`);
    }
}

// Scanning simulation
function scanRandomItem() {
    // Pick a random category
    const categories = Object.keys(products);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    
    // Pick a random product from that category
    const randomProduct = products[randomCategory][Math.floor(Math.random() * products[randomCategory].length)];
    
    // Add to cart
    addToCart(randomProduct);
}

// Bag handling
function addBag(price) {
    if (!state.bagAdded) {
        state.bagFee = price;
        state.bagAdded = true;
        updateCartSummary();
        showToast(`Added bag: €${price.toFixed(2)}`);
    }
}

// Screen navigation
function goToCoupons() {
    // Update current step
    state.currentStep = 2;
    updateProgressSteps();
    
    // Show coupons screen
    showScreen('coupons');
}

function goToPayment() {
    // Update current step
    state.currentStep = 3;
    updateProgressSteps();
    
    // Show payment screen
    showScreen('payment');
}

function openPaymentConfirmation(method) {
    const total = parseFloat(elements.total.textContent.replace('€', ''));
    elements.confirmTotal.textContent = `€${total.toFixed(2)}`;
    
    // Store payment method for later use
    state.paymentMethod = method;
    
    openModal('paymentConfirm');
}

function completePayment() {
    // Update current step
    state.currentStep = 4;
    updateProgressSteps();
    
    // Show complete screen
    showScreen('complete');
    
    // Update payment details
    const t = texts[state.currentLanguage];
    elements.paymentMethodUsed.textContent = 
        state.paymentMethod === 'card' ? t.cardPayment :
        state.paymentMethod === 'cash' ? t.cashPayment : t.giftPayment;
    
    elements.totalPaid.textContent = elements.total.textContent;
    
    const now = new Date();
    elements.transactionTime.textContent = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Close payment confirmation modal
    closeModal('paymentConfirm');
}

function resetTransaction() {
    // Reset state
    state.cart = [];
    state.bagAdded = false;
    state.currentStep = 1;
    state.totalWeight = 0;
    state.couponDiscount = 0;
    state.bagFee = 0;
    
    // Update UI
    updateCart();
    updateWeightDisplay();
    updateProgressSteps();
    
    // Show welcome screen
    showScreen('welcome');
    
    // Disable checkout button
    elements.checkoutBtn.disabled = true;
}

function showScreen(screenName) {
    // Hide all screens
    Object.values(elements.screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show requested screen
    if (elements.screens[screenName]) {
        elements.screens[screenName].classList.add('active');
    }
}

function updateProgressSteps() {
    elements.steps.forEach(step => {
        const stepNum = parseInt(step.dataset.step);
        
        if (stepNum === state.currentStep) {
            step.classList.add('active');
        } else if (stepNum < state.currentStep) {
            step.classList.remove('active');
            step.classList.add('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
}

// Modal handling
function openModal(modalName) {
    if (elements.modals[modalName]) {
        elements.modals[modalName].classList.add('active');
    }
}

function closeModal(modalName) {
    if (elements.modals[modalName]) {
        elements.modals[modalName].classList.remove('active');
    }
}

// Toast notification
function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
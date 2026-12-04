
// ======================================
// 1. PRODUCT DATA
// ======================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Audio",
        icon: "🎧",
        description: "Premium sound with deep bass."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Wearables",
        icon: "⌚",
        description: "Track your fitness and daily activity."
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: 999,
        category: "Audio",
        icon: "🔊",
        description: "Portable speaker with clear sound."
    },
    {
        id: 4,
        name: "Gaming Mouse",
        price: 799,
        category: "Accessories",
        icon: "🖱️",
        description: "Comfortable mouse for gaming."
    },
    {
        id: 5,
        name: "Mechanical Keyboard",
        price: 1899,
        category: "Accessories",
        icon: "⌨️",
        description: "Smooth and responsive typing."
    },
    {
        id: 6,
        name: "Laptop",
        price: 45999,
        category: "Computers",
        icon: "💻",
        description: "Powerful laptop for work and study."
    },
    {
        id: 7,
        name: "Wireless Earbuds",
        price: 1299,
        category: "Audio",
        icon: "🎵",
        description: "Compact earbuds with clear audio."
    },
    {
        id: 8,
        name: "Fitness Band",
        price: 1599,
        category: "Wearables",
        icon: "📱",
        description: "Monitor your health and activity."
    }
];


// ======================================
// 2. HTML ELEMENTS
// ======================================

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");
const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const grandTotalElement = document.getElementById("grandTotal");

const checkoutBtn = document.getElementById("checkoutBtn");

const checkoutDialog = document.getElementById("checkoutDialog");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");


// ======================================
// 3. CURRENCY FORMATTER
// ======================================

function formatPrice(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });
}


// ======================================
// 4. LOAD CART FROM LOCAL STORAGE
// ======================================

function loadCart() {

    try {

        const savedCart = JSON.parse(
            localStorage.getItem("technovaCart") || "{}"
        );

        const validCart = {};

        for (const [id, quantity] of Object.entries(savedCart)) {

            const product = products.find(
                item => item.id === Number(id)
            );

            if (
                product &&
                Number.isSafeInteger(quantity) &&
                quantity > 0
            ) {
                validCart[id] = quantity;
            }

        }

        return validCart;

    } catch (error) {

        console.error("Could not load saved cart:", error);
        return {};

    }

}

let cart = loadCart();


// ======================================
// 5. SAVE CART
// ======================================

function saveCart() {

    try {

        localStorage.setItem(
            "technovaCart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error("Could not save cart:", error);

    }

}


// ======================================
// 6. DISPLAY PRODUCTS DYNAMICALLY
// ======================================

function displayProducts(category = "All") {

    productList.replaceChildren();

    const filteredProducts = products.filter(product => {

        return category === "All" ||
               product.category === category;

    });

    filteredProducts.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.icon;

        const info = document.createElement("div");
        info.className = "product-info";

        const categoryText = document.createElement("p");
        categoryText.className = "product-category";
        categoryText.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart";

        button.dataset.id = product.id;

        bottom.append(price, button);

        info.append(
            categoryText,
            name,
            description,
            bottom
        );

        card.append(image, info);

        productList.appendChild(card);

    });

}


// ======================================
// 7. ADD PRODUCT TO CART
// ======================================

function addToCart(id) {

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) return;

    cart[id] = (cart[id] || 0) + 1;

    saveCart();

    renderCart();

}


// ======================================
// 8. CHANGE PRODUCT QUANTITY
// ======================================

function changeQuantity(id, delta) {

    if (!cart[id]) return;

    cart[id] += delta;

    if (cart[id] <= 0) {

        delete cart[id];

    }

    saveCart();

    renderCart();

}


// ======================================
// 9. REMOVE PRODUCT FROM CART
// ======================================

function removeItem(id) {

    delete cart[id];

    saveCart();

    renderCart();

}


// ======================================
// 10. CALCULATE TOTALS USING REDUCE
// ======================================

function calculateTotals() {

    const subtotal = Object.keys(cart).reduce(
        (sum, id) => {

            const product = products.find(
                item => item.id === Number(id)
            );

            if (!product) return sum;

            return sum + product.price * cart[id];

        },
        0
    );

    // Delivery fee is ₹40 below ₹500.
    // Delivery is free for orders of ₹500 or more.

    const delivery = subtotal > 0 && subtotal < 500
        ? 40
        : 0;

    const total = subtotal + delivery;

    return {
        subtotal,
        delivery,
        total
    };

}


// ======================================
// 11. DISPLAY SHOPPING CART
// ======================================

function renderCart() {

    cartItems.replaceChildren();

    const cartIds = Object.keys(cart);

    // Empty Cart Message

    if (cartIds.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-cart";

        const icon = document.createElement("div");
        icon.textContent = "🛒";

        const message = document.createElement("h3");
        message.textContent = "Your cart is empty";

        const subMessage = document.createElement("p");
        subMessage.textContent =
            "Add some products to get started!";

        empty.append(icon, message, subMessage);

        cartItems.appendChild(empty);

    }

    // Display Cart Items

    cartIds.forEach(id => {

        const product = products.find(
            item => item.id === Number(id)
        );

        if (!product) return;

        const quantity = cart[id];

        const item = document.createElement("div");
        item.className = "cart-item";

        const icon = document.createElement("div");
        icon.className = "cart-item-icon";
        icon.textContent = product.icon;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(product.price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.dataset.action = "decrease";
        minus.dataset.id = id;
        minus.setAttribute("aria-label", "Decrease quantity");

        const quantityText = document.createElement("span");
        quantityText.className = "quantity";
        quantityText.textContent = quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.dataset.action = "increase";
        plus.dataset.id = id;
        plus.setAttribute("aria-label", "Increase quantity");

        controls.append(minus, quantityText, plus);

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "Remove";
        remove.dataset.id = id;

        info.append(name, price, controls, remove);

        const total = document.createElement("div");
        total.className = "item-total";
        total.textContent = formatPrice(
            product.price * quantity
        );

        item.append(icon, info, total);

        cartItems.appendChild(item);

    });

    // Update Summary

    const totals = calculateTotals();

    subtotalElement.textContent =
        formatPrice(totals.subtotal);

    deliveryElement.textContent =
        formatPrice(totals.delivery);

    grandTotalElement.textContent =
        formatPrice(totals.total);

    // Update Cart Count

    const totalItems = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity,
        0
    );

    cartCount.textContent = totalItems;

    // Disable checkout if cart is empty

    checkoutBtn.disabled = totalItems === 0;

}


// ======================================
// 12. PRODUCT BUTTON EVENTS
// ======================================

productList.addEventListener("click", function(event) {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const id = button.dataset.id;

    addToCart(id);

    const originalText = button.textContent;

    button.textContent = "Added ✓";

    setTimeout(() => {
        button.textContent = originalText;
    }, 700);

});


// ======================================
// 13. CART BUTTON EVENTS
// ======================================

cartItems.addEventListener("click", function(event) {

    const target = event.target;

    const id = target.dataset.id;

    if (!id) return;

    if (target.dataset.action === "increase") {

        changeQuantity(id, 1);

    }

    else if (target.dataset.action === "decrease") {

        changeQuantity(id, -1);

    }

    else if (target.classList.contains("remove-btn")) {

        removeItem(id);

    }

});


// ======================================
// 14. CATEGORY FILTERS
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.category;

        displayProducts(category);

    });

});


// ======================================
// 15. CHECKOUT PREVIEW
// ======================================

function showCheckout() {

    if (Object.keys(cart).length === 0) return;

    checkoutItems.replaceChildren();

    Object.keys(cart).forEach(id => {

        const product = products.find(
            item => item.id === Number(id)
        );

        if (!product) return;

        const quantity = cart[id];

        const line = document.createElement("div");
        line.className = "checkout-line";

        const name = document.createElement("span");
        name.textContent =
            product.name + " × " + quantity;

        const price = document.createElement("strong");
        price.textContent = formatPrice(
            product.price * quantity
        );

        line.append(name, price);

        checkoutItems.appendChild(line);

    });

    const totals = calculateTotals();

    const deliveryLine = document.createElement("div");
    deliveryLine.className = "checkout-line";

    const deliveryLabel = document.createElement("span");
    deliveryLabel.textContent = "Delivery Fee";

    const deliveryAmount = document.createElement("strong");
    deliveryAmount.textContent =
        formatPrice(totals.delivery);

    deliveryLine.append(deliveryLabel, deliveryAmount);

    checkoutItems.appendChild(deliveryLine);

    checkoutTotal.textContent =
        formatPrice(totals.total);

    checkoutDialog.showModal();

}


// ======================================
// 16. CHECKOUT EVENT LISTENERS
// ======================================

checkoutBtn.addEventListener("click", showCheckout);

document.getElementById("closeDialog").addEventListener(
    "click",
    function() {
        checkoutDialog.close();
    }
);

document.getElementById("doneBtn").addEventListener(
    "click",
    function() {
        checkoutDialog.close();
    }
);

// Close dialog when clicking outside it

checkoutDialog.addEventListener("click", function(event) {

    if (event.target === checkoutDialog) {
        checkoutDialog.close();
    }

});


// ======================================
// 17. INITIALIZE WEBSITE
// ======================================

displayProducts();

renderCart();

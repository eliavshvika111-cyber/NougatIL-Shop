// ================== CART DATA ==================
let cart = [];

// ================== CATEGORY SWITCH ==================
function showCategory(id) {
    const categories = document.querySelectorAll('.category');
    categories.forEach(cat => cat.classList.remove('active'));

    const target = document.getElementById(id);
    if (target) target.classList.add('active');
}

// ================== GANG PRICE UPDATE ==================
function updateGangPrice(select) {
    if (!select) return;
    const priceSpan = select.parentElement.querySelector('.price');
    if (!priceSpan) return;
    priceSpan.textContent = select.value + '.00 USD';
}

// ================== ADD TO CART ==================
function addToCart(name, price, giftTo = null) {
    const existing = cart.find(item => item.name === name && item.giftTo === giftTo);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1, giftTo });
    }
    renderCart();
}

function addToCartWithGift(button, name, price) {
    const giftInput = button.parentElement.querySelector('.gift-input');
    const giftTo = giftInput && giftInput.value.trim() ? giftInput.value.trim() : null;
    addToCart(name, price, giftTo);
}

// ================== REMOVE / CLEAR ==================
function removeItem(index) {
    cart[index].qty--;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}

// ================== RENDER CART ==================
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('cart-total');
    const countSpan = document.getElementById('cart-count');

    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;
        cartItems.innerHTML += `
            <div class="cart-item">
                <b>${item.name}</b>
                ${item.giftTo ? `<div>🎁 מתנה ל: ${item.giftTo}</div>` : ''}
                <div>${item.qty} × ${item.price} USD</div>
                <button onclick="removeItem(${index})">−</button>
            </div>
        `;
    });

    totalSpan.textContent = total.toFixed(2) + ' USD';
    countSpan.textContent = count;
}

// ================== CHECKOUT ==================
function goToDiscordCheckout() {
    if (cart.length === 0) {
        alert("❌ העגלה ריקה");
        return;
    }
    document.getElementById("payment-modal").style.display = "flex";
}

// ================== PAYMENT MODALS ==================
function closePayment() {
    document.getElementById("payment-modal").style.display = "none";
}

function payPaypal() {
    window.open("https://paypal.me/Eliavonetap", "_blank");
}

function openBit() {
    closePayment();
    document.getElementById("bitModal").style.display = "flex";
}

function closeBit() {
    document.getElementById("bitModal").style.display = "none";
}

function openTicket(method) {
    alert("לתשלום ב-" + method + " יש לפתוח טיקט בדיסקורד");
    window.open("https://discord.gg/6dww7TT9x7", "_blank");
}
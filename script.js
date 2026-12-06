// FORM VALIDATION & EFFICIENT MAILTO TRIGGER
function validateForm(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields.");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email.");
        return false;
    }

    let subject = encodeURIComponent(`Sugar Crown Inquiry from ${name}`);
    let body = encodeURIComponent(
        `Name: ${name}\r\n` +
        `Customer Email: ${email}\r\n\r\n` +
        `Message:\r\n${message}`
    );

    let mailtoLink = document.createElement("a");
    mailtoLink.href = `mailto:neelabjodas24@gmail.com?subject=${subject}&body=${body}`;
    mailtoLink.style.display = "none";
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    document.body.removeChild(mailtoLink);

    event.target.reset();
    return false;
}

// GALLERY LIGHTBOX FUNCTIONS
function openLightbox(src, caption) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("show");
}

function closeLightbox(event) {
    const lightbox = document.getElementById("lightbox");
    if (event.target === lightbox || event.target.classList.contains("lightbox-close")) {
        lightbox.classList.remove("show");
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        const lightbox = document.getElementById("lightbox");
        if (lightbox) {
            lightbox.classList.remove("show");
        }
    }
});

// MENU QUANTITY & AUTOMATIC BILL CALCULATOR
let cart = {};

function updateQty(itemName, price, change) {
    if (!cart[itemName]) {
        cart[itemName] = { price: price, qty: 0 };
    }

    cart[itemName].qty += change;

    if (cart[itemName].qty <= 0) {
        cart[itemName].qty = 0;
        delete cart[itemName];
    }

    const qtySpan = document.getElementById(`qty-${itemName}`);
    if (qtySpan) {
        qtySpan.textContent = cart[itemName] ? cart[itemName].qty : 0;
    }

    renderOrderSummary();
}

function renderOrderSummary() {
    const listContainer = document.getElementById("order-items-list");
    const totalItemsEl = document.getElementById("total-items");
    const grandTotalEl = document.getElementById("grand-total");

    if (!listContainer) return;

    const items = Object.keys(cart);
    if (items.length === 0) {
        listContainer.innerHTML = `<p class="empty-cart-msg">No items added yet. Click <b>+</b> next to any item above to start your order.</p>`;
        totalItemsEl.textContent = "0";
        grandTotalEl.textContent = "₹0";
        return;
    }

    let html = "";
    let totalItems = 0;
    let grandTotal = 0;

    items.forEach(name => {
        const { price, qty } = cart[name];
        const subtotal = price * qty;
        totalItems += qty;
        grandTotal += subtotal;

        html += `
            <div class="order-line">
                <span>${name} × <strong>${qty}</strong></span>
                <span>₹${subtotal}</span>
            </div>
        `;
    });

    listContainer.innerHTML = html;
    totalItemsEl.textContent = totalItems;
    grandTotalEl.textContent = `₹${grandTotal}`;
}

function clearOrder() {
    Object.keys(cart).forEach(name => {
        const qtySpan = document.getElementById(`qty-${name}`);
        if (qtySpan) qtySpan.textContent = "0";
    });
    cart = {};
    renderOrderSummary();
}

function sendOrderEmail() {
    const items = Object.keys(cart);
    if (items.length === 0) {
        alert("Please add at least one item to your order first.");
        return;
    }

    let grandTotal = 0;
    let orderLines = items.map(name => {
        const { price, qty } = cart[name];
        const subtotal = price * qty;
        grandTotal += subtotal;
        return `- ${name} x ${qty} = Rs. ${subtotal}`;
    }).join("\r\n");

    let subject = encodeURIComponent("New Order Request - Sugar Crown");
    let body = encodeURIComponent(
        `Hello Sugar Crown,\r\n\r\nI would like to place the following order:\r\n\r\n` +
        `${orderLines}\r\n\r\n` +
        `Grand Total: Rs. ${grandTotal}\r\n\r\n` +
        `Name:\r\nPhone Number:\r\nPickup / Delivery Time:`
    );

    let mailtoLink = document.createElement("a");
    mailtoLink.href = `mailto:neelabjodas24@gmail.com?subject=${subject}&body=${body}`;
    mailtoLink.style.display = "none";
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    document.body.removeChild(mailtoLink);
}
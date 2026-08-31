/* =========================================================
   SOLEHUB — script.js
   One shared file used by every page. It figures out which
   page it's on by checking which elements exist, then runs
   only the code that page needs.
   ========================================================= */

/* ---------------------------------------------------------
   1. PRODUCT CATALOGUE
   A single source of truth used by the landing page,
   products page, and cart page (cart only stores product
   IDs + quantity, then looks up details from here).
   --------------------------------------------------------- */
const PRODUCTS = [
  { id: 1,  brand: "Nike",        name: "Nike Air Max 270",      price: 12999, category: "Nike",        sizes: [7, 8, 9, 10, 11], image: "images/nike-air-max-270.jpg", brandUrl: "https://www.nike.com" },
  { id: 2,  brand: "Nike",        name: "Nike Air Force 1",      price: 9999,  category: "Nike",        sizes: [6, 7, 8, 9, 10], image: "images/nike-air-force-1.jpg", brandUrl: "https://www.nike.com" },
  { id: 3,  brand: "Nike",        name: "Nike Dunk Low",         price: 10999, category: "Nike",        sizes: [7, 8, 9, 10], image: "images/nike-dunk-low.jpg", brandUrl: "https://www.nike.com" },
  { id: 4,  brand: "Nike",        name: "Nike Air Jordan 1",     price: 14999, category: "Nike",        sizes: [8, 9, 10, 11], image: "images/nike-air-jordan-1.jpg", brandUrl: "https://www.nike.com" },
  { id: 5,  brand: "Adidas",      name: "Adidas Ultraboost",     price: 13499, category: "Adidas",      sizes: [7, 8, 9, 10, 11], image: "images/adidas-ultraboost.jpg", brandUrl: "https://www.adidas.com" },
  { id: 6,  brand: "Adidas",      name: "Adidas Superstar",      price: 8499,  category: "Adidas",      sizes: [6, 7, 8, 9], image: "images/adidas-superstar.jpg", brandUrl: "https://www.adidas.com" },
  { id: 7,  brand: "Adidas",      name: "Adidas Forum Low",      price: 9499,  category: "Adidas",      sizes: [7, 8, 9, 10], image: "images/adidas-forum-low.jpg", brandUrl: "https://www.adidas.com" },
  { id: 8,  brand: "Adidas",      name: "Adidas Yeezy Boost",    price: 18999, category: "Adidas",      sizes: [8, 9, 10], image: "images/adidas-yeezy-boost.jpg", brandUrl: "https://www.adidas.com" },
  { id: 9,  brand: "Puma",        name: "Puma RS-X",             price: 8999,  category: "Puma",        sizes: [7, 8, 9, 10], image: "images/puma-rs-x.jpg", brandUrl: "https://in.puma.com" },
  { id: 10, brand: "Puma",        name: "Puma Suede Classic",    price: 6999,  category: "Puma",        sizes: [6, 7, 8, 9], image: "images/puma-suede-classic.jpg", brandUrl: "https://in.puma.com" },
  { id: 11, brand: "Puma",        name: "Puma Future Rider",     price: 7999,  category: "Puma",        sizes: [7, 8, 9], image: "images/puma-future-rider.jpg", brandUrl: "https://in.puma.com" },
  { id: 12, brand: "New Balance", name: "New Balance 574",       price: 10499, category: "New Balance", sizes: [7, 8, 9, 10], image: "images/new-balance-574.jpg", brandUrl: "https://www.newbalance.com" },
  { id: 13, brand: "New Balance", name: "New Balance 550",       price: 11999, category: "New Balance", sizes: [8, 9, 10, 11], image: "images/new-balance-550.jpg", brandUrl: "https://www.newbalance.com" },
  { id: 14, brand: "New Balance", name: "New Balance Fresh Foam",price: 12499, category: "New Balance", sizes: [7, 8, 9], image: "images/new-balance-fresh-foam.jpg", brandUrl: "https://www.newbalance.com" },
  { id: 15, brand: "Converse",    name: "Converse Chuck 70",     price: 7499,  category: "Converse",    sizes: [6, 7, 8, 9, 10], image: "images/converse-chuck-70.jpg", brandUrl: "https://www.converse.com" },
  { id: 16, brand: "Converse",    name: "Converse Run Star Hike",price: 8999,  category: "Converse",    sizes: [7, 8, 9], image: "images/converse-run-star-hike.jpg", brandUrl: "https://www.converse.com" },
  { id: 17, brand: "Reebok",      name: "Reebok Club C 85",      price: 6999,  category: "Reebok",      sizes: [6, 7, 8, 9], image: "images/reebok-club-c-85.jpg", brandUrl: "https://www.reebok.com" },
  { id: 18, brand: "Reebok",      name: "Reebok Classic Leather",price: 7499,  category: "Reebok",      sizes: [7, 8, 9, 10], image: "images/reebok-classic-leather.jpg", brandUrl: "https://www.reebok.com" },
  { id: 19, brand: "Vans",        name: "Vans Old Skool",        price: 7999,  category: "Vans",        sizes: [6, 7, 8, 9, 10], image: "images/vans-old-skool.jpg", brandUrl: "https://www.vans.com" },
  { id: 20, brand: "Vans",        name: "Vans Sk8-Hi",           price: 8499,  category: "Vans",        sizes: [7, 8, 9, 10], image: "images/vans-sk8-hi.jpg", brandUrl: "https://www.vans.com" },
];

/* Every product ships with its own local, offline PNG in /images/ —
   no external service, no internet needed to see it. brandUrl is
   used to make the image clickable through to that brand's real
   website in a new tab. */
function productImage(product) {
  return product.image;
}

/* ---------------------------------------------------------
   2. CART HELPERS (localStorage)
   Cart is stored as: [{ id: <productId>, qty: <number> }, ...]
   --------------------------------------------------------- */
const CART_KEY = "solehub_cart";

function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
}

function updateQty(productId, newQty) {
  let cart = getCart();
  if (newQty <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const item = cart.find((i) => i.id === productId);
    if (item) item.qty = newQty;
  }
  saveCart(cart);
}

function cartItemCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

/* Every page has a #cartCount badge in the nav — keep it in sync. */
function updateCartCount() {
  document.querySelectorAll("#cartCount").forEach((el) => {
    const count = cartItemCount();
    el.textContent = count;
    el.style.display = count > 0 ? "inline-flex" : "none";
  });
}

/* ---------------------------------------------------------
   3. FORMAT HELPERS
   --------------------------------------------------------- */
function formatRupees(amount) {
  return "\u20B9" + amount.toLocaleString("en-IN");
}

/* ---------------------------------------------------------
   4. TOAST NOTIFICATION
   --------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------------------------------------------------------
   5. NAV TOGGLE (mobile hamburger) — runs on every page
   --------------------------------------------------------- */
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
}

/* ---------------------------------------------------------
   6. HANG-TAG PRODUCT CARD BUILDER
   Reused by both the landing page's "Featured" strip and the
   full products grid.
   --------------------------------------------------------- */
function buildTagCard(product) {
  const card = document.createElement("article");
  card.className = "tag-card";
  card.innerHTML = `
    <a class="tag-media" href="${product.brandUrl}" target="_blank" rel="noopener noreferrer" title="View ${product.brand} on their official site">
      <img src="${productImage(product)}" alt="${product.name}" loading="lazy" />
    </a>
    <hr class="tag-perforation" />
    <div class="tag-brand">${product.brand}</div>
    <div class="tag-name">${product.name}</div>
    <div class="tag-sizes">${product.sizes.map((s) => `<span>UK ${s}</span>`).join("")}</div>
    <div class="tag-footer">
      <span class="tag-price">${formatRupees(product.price)}</span>
      <button class="tag-add" data-id="${product.id}">Add to Cart</button>
    </div>
  `;
  const addBtn = card.querySelector(".tag-add");
  addBtn.addEventListener("click", () => {
    addToCart(product.id, 1);
    addBtn.textContent = "Added \u2713";
    addBtn.classList.add("added");
    showToast(`${product.name} added to cart`);
    setTimeout(() => {
      addBtn.textContent = "Add to Cart";
      addBtn.classList.remove("added");
    }, 1200);
  });
  return card;
}

/* ---------------------------------------------------------
   7. LANDING PAGE — featured sneakers
   --------------------------------------------------------- */
function initFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const featuredIds = [4, 8, 1, 19]; // Air Jordan, Yeezy, Air Max, Old Skool
  featuredIds.forEach((id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (product) grid.appendChild(buildTagCard(product));
  });
}

/* ---------------------------------------------------------
   8. PRODUCTS PAGE — search, filter, render
   --------------------------------------------------------- */
function initProductsPage() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const searchInput = document.getElementById("searchInput");
  const chips = document.querySelectorAll(".filter-chips button");
  const resultsMeta = document.getElementById("resultsMeta");
  const emptyState = document.getElementById("emptyState");

  let activeCategory = "All";

  function render() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesQuery =
        p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    grid.innerHTML = "";
    filtered.forEach((product) => grid.appendChild(buildTagCard(product)));

    resultsMeta.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} pairs`;
    emptyState.classList.toggle("hidden", filtered.length !== 0);
    grid.classList.toggle("hidden", filtered.length === 0);
  }

  searchInput.addEventListener("input", render);

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.dataset.category;
      render();
    });
  });

  render();
}

/* ---------------------------------------------------------
   9. CART PAGE
   --------------------------------------------------------- */
const DISCOUNT_THRESHOLD = 15000; // spend above this and get a discount
const DISCOUNT_RATE = 0.1;        // 10% off subtotal
const DELIVERY_CHARGE = 199;      // flat fee
const FREE_DELIVERY_THRESHOLD = 10000;

function initCartPage() {
  const list = document.getElementById("cartList");
  if (!list) return;

  const emptyState = document.getElementById("cartEmpty");
  const layout = document.getElementById("cartLayout");
  const subtotalEl = document.getElementById("cartSubtotal");
  const discountEl = document.getElementById("cartDiscount");
  const deliveryEl = document.getElementById("cartDelivery");
  const totalEl = document.getElementById("cartTotal");
  const proceedBtn = document.getElementById("proceedBtn");

  function render() {
    const cart = getCart();
    list.innerHTML = "";

    if (cart.length === 0) {
      layout.classList.add("hidden");
      emptyState.classList.remove("hidden");
      return;
    }
    layout.classList.remove("hidden");
    emptyState.classList.add("hidden");

    let subtotal = 0;

    cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return;
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;

      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <a href="${product.brandUrl}" target="_blank" rel="noopener noreferrer" title="View ${product.brand} on their official site">
          <img src="${productImage(product)}" alt="${product.name}" />
        </a>
        <div>
          <div class="cart-item-brand">${product.brand}</div>
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-size">Size UK ${product.sizes[0]}</div>
        </div>
        <div class="qty-control">
          <button class="qty-minus" aria-label="Decrease quantity">\u2212</button>
          <span>${item.qty}</span>
          <button class="qty-plus" aria-label="Increase quantity">+</button>
        </div>
        <div class="cart-item-subtotal">${formatRupees(lineTotal)}</div>
        <button class="remove-btn">Remove</button>
      `;

      row.querySelector(".qty-minus").addEventListener("click", () => {
        updateQty(product.id, item.qty - 1);
        render();
      });
      row.querySelector(".qty-plus").addEventListener("click", () => {
        updateQty(product.id, item.qty + 1);
        render();
      });
      row.querySelector(".remove-btn").addEventListener("click", () => {
        removeFromCart(product.id);
        showToast(`${product.name} removed`);
        render();
      });

      list.appendChild(row);
    });

    const discount = subtotal > DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_RATE) : 0;
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
    const total = subtotal - discount + delivery;

    subtotalEl.textContent = formatRupees(subtotal);
    discountEl.textContent = discount > 0 ? "\u2212" + formatRupees(discount) : formatRupees(0);
    deliveryEl.textContent = delivery === 0 ? "Free" : formatRupees(delivery);
    totalEl.textContent = formatRupees(total);
  }

  proceedBtn.addEventListener("click", () => {
    window.location.href = "payment.html";
  });

  render();
}

/* ---------------------------------------------------------
   10. PAYMENT PAGE — order summary + validation
   --------------------------------------------------------- */
function initPaymentPage() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  const summaryList = document.getElementById("miniSummaryList");
  const summaryTotal = document.getElementById("miniSummaryTotal");
  const formPanel = document.getElementById("formPanel");
  const successPanel = document.getElementById("successPanel");
  const orderIdEl = document.getElementById("orderId");
  const checkoutColumns = document.getElementById("checkoutLayout");

  // ---- Render a read-only order summary from the cart ----
  function renderSummary() {
    const cart = getCart();
    summaryList.innerHTML = "";

    if (cart.length === 0) {
      summaryList.innerHTML = `<p style="color:var(--ink-soft); font-size:0.85rem;">
        Your cart is empty. <a href="products.html" style="color:var(--rust); text-decoration:underline;">Browse sneakers</a>
      </p>`;
      form.querySelector("button[type='submit']").disabled = true;
      summaryTotal.textContent = formatRupees(0);
      return;
    }

    let subtotal = 0;
    cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return;
      const lineTotal = product.price * item.qty;
      subtotal += lineTotal;
      const row = document.createElement("div");
      row.className = "mini-item";
      row.innerHTML = `<span>${product.name} \u00d7 ${item.qty}</span><span>${formatRupees(lineTotal)}</span>`;
      summaryList.appendChild(row);
    });

    const discount = subtotal > DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_RATE) : 0;
    const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
    const total = subtotal - discount + delivery;
    summaryTotal.textContent = formatRupees(total);
  }

  renderSummary();

  // ---- Validation rules ----
  const validators = {
    fullName: (v) => (v.trim().length >= 3 ? "" : "Enter your full name (min 3 characters)."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address."),
    phone: (v) => (/^[0-9]{10}$/.test(v) ? "" : "Enter a valid 10-digit phone number."),
    address: (v) => (v.trim().length >= 5 ? "" : "Enter your full delivery address."),
    city: (v) => (v.trim().length >= 2 ? "" : "Enter your city."),
    state: (v) => (v.trim().length >= 2 ? "" : "Enter your state."),
    pincode: (v) => (/^[0-9]{6}$/.test(v) ? "" : "Enter a valid 6-digit PIN code."),
    cardNumber: (v) => (/^[0-9]{16}$/.test(v.replace(/\s/g, "")) ? "" : "Enter a valid 16-digit card number."),
    cardHolder: (v) => (v.trim().length >= 3 ? "" : "Enter the name on the card."),
    expiry: (v) => {
      if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(v)) return "Use MM/YY format.";
      const [mm, yy] = v.split("/").map(Number);
      const now = new Date();
      const currentYear = now.getFullYear() % 100;
      const currentMonth = now.getMonth() + 1;
      if (yy < currentYear || (yy === currentYear && mm < currentMonth)) return "Card has expired.";
      return "";
    },
    cvv: (v) => (/^[0-9]{3,4}$/.test(v) ? "" : "Enter a valid CVV."),
  };

  function showFieldError(field, message) {
    const input = form.elements[field];
    const errorEl = document.getElementById(field + "Error");
    if (message) {
      input.classList.add("invalid");
      if (errorEl) errorEl.textContent = message;
    } else {
      input.classList.remove("invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  // Validate on the fly as the user leaves a field
  Object.keys(validators).forEach((field) => {
    const input = form.elements[field];
    if (!input) return;
    input.addEventListener("blur", () => {
      showFieldError(field, validators[field](input.value));
    });
  });

  // Auto-format card number and expiry as the user types
  const cardInput = form.elements["cardNumber"];
  if (cardInput) {
    cardInput.addEventListener("input", () => {
      let digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
      cardInput.value = digits.replace(/(.{4})/g, "$1 ").trim();
    });
  }
  const expiryInput = form.elements["expiry"];
  if (expiryInput) {
    expiryInput.addEventListener("input", () => {
      let digits = expiryInput.value.replace(/\D/g, "").slice(0, 4);
      if (digits.length > 2) digits = digits.slice(0, 2) + "/" + digits.slice(2);
      expiryInput.value = digits;
    });
  }

  // ---- Submit ----
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
      showToast("Your cart is empty");
      return;
    }

    let isValid = true;
    Object.keys(validators).forEach((field) => {
      const input = form.elements[field];
      if (!input) return;
      const message = validators[field](input.value);
      showFieldError(field, message);
      if (message) isValid = false;
    });

    if (!isValid) {
      showToast("Please fix the highlighted fields");
      return;
    }

    // Generate a simple order ID and show the success panel
    const orderId = "SH" + Date.now().toString().slice(-8);
    orderIdEl.textContent = orderId;

    checkoutColumns.classList.add("hidden");
    successPanel.classList.remove("hidden");

    localStorage.removeItem(CART_KEY);
    updateCartCount();
  });
}

/* ---------------------------------------------------------
   11. INIT — runs on every page load
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initNavToggle();
  initFeatured();
  initProductsPage();
  initCartPage();
  initPaymentPage();
});

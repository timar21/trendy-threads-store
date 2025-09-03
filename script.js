/***** PRODUCT DATA (shared across pages) *****/
const PRODUCTS = [
  { id: 1, name: "Classic T-Shirt", price: 15, img: "https://via.placeholder.com/300x220?text=T-Shirt" },
  { id: 2, name: "Cozy Hoodie",    price: 30, img: "https://via.placeholder.com/300x220?text=Hoodie" },
  { id: 3, name: "Blue Jeans",     price: 40, img: "https://via.placeholder.com/300x220?text=Jeans" },
  { id: 4, name: "Summer Dress",   price: 35, img: "https://via.placeholder.com/300x220?text=Dress" },
  { id: 5, name: "Casual Sneakers",price: 50, img: "https://via.placeholder.com/300x220?text=Sneakers" },
  { id: 6, name: "Leather Jacket", price: 80, img: "https://via.placeholder.com/300x220?text=Jacket" },
  { id: 7, name: "Beanie",         price: 12, img: "https://via.placeholder.com/300x220?text=Beanie" },
  { id: 8, name: "Polo Shirt",     price: 25, img: "https://via.placeholder.com/300x220?text=Polo" },
];

/***** CART (localStorage) *****/
const loadCart = () => JSON.parse(localStorage.getItem("cart") || "[]");
const saveCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));
const getCartCount = (cart) => cart.reduce((sum, item) => sum + item.quantity, 0);

/***** UI HELPERS *****/
function updateCartCountBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const cart = loadCart();
  badge.textContent = getCartCount(cart);
}

/***** RENDER PRODUCTS *****/
function productCardHTML(p) {
  return `
    <div class="product">
      <img src="${p.img}" alt="${p.name}"/>
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
    </div>
  `;
}

function renderProducts(containerId, list) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = list.map(productCardHTML).join("");
}

/***** ADD / UPDATE CART *****/
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const cart = loadCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }
  saveCart(cart);
  updateCartCountBadge();
  alert(`${product.name} added to cart!`);
}

/***** CART PAGE RENDER *****
  - Renders list
  - Handles quantity changes and removal
********************************/
function renderCartPage() {
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!list || !totalEl) return; // not on cart page

  const cart = loadCart();
  list.innerHTML = "";

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} — $${item.price}</span>
      <span>
        Qty: <input class="qty-input" type="number" min="1" value="${item.quantity}" data-id="${item.id}"/>
        <button class="remove-btn" data-id="${item.id}">Remove</button>
      </span>
    `;
    list.appendChild(li);
  });

  totalEl.textContent = `Total: $${total}`;
}

/***** CONTACT FORM *****/
function wireContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for your message!");
    form.reset();
  });
}

/***** GLOBAL EVENT DELEGATION *****/
document.addEventListener("click", (e) => {
  // Add to cart (works on any page where products are rendered)
  if (e.target.matches(".add-to-cart")) {
    const id = parseInt(e.target.dataset.id, 10);
    addToCart(id);
  }

  // Remove item (cart page)
  if (e.target.matches(".remove-btn")) {
    const id = parseInt(e.target.dataset.id, 10);
    const cart = loadCart().filter(item => item.id !== id);
    saveCart(cart);
    updateCartCountBadge();
    renderCartPage();
  }
});

// Quantity change (cart page)
document.addEventListener("change", (e) => {
  if (e.target.matches(".qty-input")) {
    const id = parseInt(e.target.dataset.id, 10);
    let qty = parseInt(e.target.value, 10);
    if (isNaN(qty) || qty < 1) qty = 1;
    const cart = loadCart();
    const row = cart.find(i => i.id === id);
    if (row) row.quantity = qty;
    saveCart(cart);
    updateCartCountBadge();
    renderCartPage();
  }
});

/***** CART ACTION BUTTONS (cart page) *****/
document.addEventListener("DOMContentLoaded", () => {
  const clearBtn = document.getElementById("clear-cart");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem("cart");
      updateCartCountBadge();
      renderCartPage();
    });
  }

  const checkoutBtn = document.getElementById("checkout");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      alert("Checkout simulation complete. (In a real site, go to payment here.)");
      localStorage.removeItem("cart");
      updateCartCountBadge();
      renderCartPage();
    });
  }
});

/***** INITIALIZE PAGE CONTENT *****/
document.addEventListener("DOMContentLoaded", () => {
  // Featured on home
  if (document.getElementById("featured-products")) {
    renderProducts("featured-products", PRODUCTS.slice(0, 4));
  }
  // All on shop
  if (document.getElementById("shop-products")) {
    renderProducts("shop-products", PRODUCTS);
  }
  // Cart page content
  renderCartPage();

  // Contact form wiring
  wireContactForm();

  // Cart badge
  updateCartCountBadge();
});

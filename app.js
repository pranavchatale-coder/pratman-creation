
"use strict";
// SUPABASE CONNECTION
const SUPABASE_URL = "https://coxqsrlhdbpvqofebjnr.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1IjzWzJmLVS-RRZ3Ky8RUg_AxWnDScp";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

/* =====================================
   PRATMAN STUDIOS — FRONTEND APP
===================================== */

const products = [
  {
    id: 1,
    name: "Own Your Lane Tee",
    category: "T-Shirts",
    price: 699,
    art: "OWN YOUR<br>LANE",
    badge: "BESTSELLER"
  },
  {
    id: 2,
    name: "No Limits Oversized Tee",
    category: "T-Shirts",
    price: 799,
    art: "NO<br>LIMITS",
    badge: "NEW"
  },
  {
    id: 3,
    name: "Create Your Reality Hoodie",
    category: "Hoodies",
    price: 1299,
    art: "CREATE<br>REALITY",
    badge: "SPECIAL"
  },
  {
    id: 4,
    name: "Street Culture Hoodie",
    category: "Hoodies",
    price: 1399,
    art: "STREET<br>CULTURE",
    badge: ""
  },
  {
    id: 5,
    name: "Identity Cap",
    category: "Accessories",
    price: 399,
    art: "IDENTITY",
    badge: "NEW"
  },
  {
    id: 6,
    name: "Everyday Tote Bag",
    category: "Accessories",
    price: 299,
    art: "EVERYDAY",
    badge: ""
  }
];

let selectedCategory = "All";
let searchTerm = "";
let cart = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-art">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <div class="art-text">
          ${product.art}
          <span>PRATMAN STUDIOS</span>
        </div>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <strong class="product-price">${formatPrice(product.price)}</strong>
        <button class="add-button" data-add="${product.id}">
          ADD TO BAG +
        </button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const grid = $("#product-grid");
  const empty = $("#empty-message");

  if (!grid) return;

  const filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map(productCard).join("");

  if (empty) {
    empty.hidden = filtered.length !== 0;
  }
}

function renderSpecialProducts() {
  const grid = $("#special-grid");
  if (!grid) return;

  const special = products.filter(product =>
    ["BESTSELLER", "SPECIAL", "NEW"].includes(product.badge)
  );

  grid.innerHTML = special.map(productCard).join("");
}

function renderCart() {
  const container = $("#cart-items");
  const totalElement = $("#cart-total");

  if (!container || !totalElement) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="empty-message">Your bag is currently empty.</p>
    `;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)}</p>
        </div>
        <button class="remove-button" data-remove="${item.id}">
          REMOVE
        </button>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalElement.textContent = formatPrice(total);
}

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));

  if (!product) return;

  cart.push(product);
  renderCart();

  const button = $(`[data-add="${id}"]`);

  if (button) {
    button.textContent = "ADDED ✓";

    setTimeout(() => {
      if (button.isConnected) {
        button.textContent = "ADD TO BAG +";
      }
    }, 1000);
  }
}

function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === Number(id));

  if (index !== -1) {
    cart.splice(index, 1);
    renderCart();
  }
}

function showPage(pageName) {
  const validPages = [
    "home",
    "random",
    "special",
    "bag",
    "orders",
    "account"
  ];

  if (!validPages.includes(pageName)) return;

  $$(".page-view").forEach(page => {
    page.classList.toggle(
      "active",
      page.dataset.view === pageName
    );
  });

  $$(".bottom-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.target === pageName
    );
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (pageName === "bag") {
    renderCart();
  }
}

function pickRandomProduct() {
  const product =
    products[Math.floor(Math.random() * products.length)];

  const result = $("#random-result");

  if (!result) return;

  result.innerHTML = productCard(product);
}

function setupNavigation() {
  document.addEventListener("click", event => {
    const navigationButton = event.target.closest("[data-target]");

    if (navigationButton) {
      event.preventDefault();
      showPage(navigationButton.dataset.target);
    }
  });
}

function setupFilters() {
  const filters = $("#category-filters");

  if (!filters) return;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    $$(".category-button").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProducts();
  });
}

function setupSearch() {
  const form = $("#search-form");
  const input = $("#search-input");

  if (!form || !input) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    searchTerm = input.value.trim().toLowerCase();
    renderProducts();

    $("#shop")?.scrollIntoView({
      behavior: "smooth"
    });
  });

  input.addEventListener("input", () => {
    searchTerm = input.value.trim().toLowerCase();
    renderProducts();
  });
}

function setupCart() {
  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const removeButton = event.target.closest("[data-remove]");

    if (addButton) {
      addToCart(addButton.dataset.add);
    }

    if (removeButton) {
      removeFromCart(removeButton.dataset.remove);
    }
  });

  const checkoutButton = $("#checkout-button");

  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      alert("Online checkout is coming soon!");
    });
  }
}

function setupRandom() {
  const button = $("#random-button");

  if (button) {
    button.addEventListener("click", pickRandomProduct);
  }
}

function initializeApp() {
  renderProducts();
  renderSpecialProducts();
  renderCart();

  setupNavigation();
  setupFilters();
  setupSearch();
  setupCart();
  setupRandom();

  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", initializeApp);

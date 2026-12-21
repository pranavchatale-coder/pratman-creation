
"use strict";

/* =========================================
   PRATMAN CREATION — COMPLETE FRONTEND
========================================= */

const API_BASE = "http://localhost:4000";

const demoProducts = [
  {
    id: "demo-1",
    name: "Own Your Lane Tee",
    category: "Men Oversized Tees",
    price: 699,
    description: "Oversized streetwear tee.",
    image: "",
    badge: "BESTSELLER"
  },
  {
    id: "demo-2",
    name: "Create Your Style Tee",
    category: "Men Oversized Tees",
    price: 799,
    description: "Minimal design. Maximum expression.",
    image: "",
    badge: "NEW"
  },
  {
    id: "demo-3",
    name: "Urban Identity Hoodie",
    category: "Hoodies",
    price: 1299,
    description: "Everyday comfort with an urban edge.",
    image: "",
    badge: "FEATURED"
  },
  {
    id: "demo-4",
    name: "Beyond Limits Tee",
    category: "Men Oversized Tees",
    price: 749,
    description: "Made for everyday self-expression.",
    image: "",
    badge: "TRENDING"
  },
  {
    id: "demo-5",
    name: "Everyday Essential Hoodie",
    category: "Hoodies",
    price: 1399,
    description: "Comfort meets urban streetwear.",
    image: "",
    badge: "POPULAR"
  },
  {
    id: "demo-6",
    name: "Identity Cap",
    category: "Accessories",
    price: 399,
    description: "A minimal finishing touch.",
    image: "",
    badge: "NEW"
  }
];

let products = [...demoProducts];
let cart = [];
let currentPage = "home";
let activeFilter = "all";

/* =========================================
   HELPERS
========================================= */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

function formatPrice(price) {
  return "₹" + Number(price || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

/* =========================================
   START APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", initializeWebsite);

function initializeWebsite() {
  updateYear();
  setupNavigation();
  setupMobileMenu();
  setupSearch();
  setupFilters();
  setupCart();
  setupAccount();
  setupRandom();
  setupSpecial();
  renderProducts();
  updateCartCount();
  showPage("home");
  loadProducts();
}

/* =========================================
   YEAR
========================================= */

function updateYear() {
  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

/* =========================================
   PAGE NAVIGATION
========================================= */

function showPage(page) {
  const validPages = [
    "home",
    "random",
    "special",
    "orders",
    "account"
  ];

  if (!validPages.includes(page)) return;

  currentPage = page;

  $$(".page-view").forEach(view => {
    view.classList.toggle(
      "active",
      view.dataset.view === page
    );
  });

  $$("[data-target]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.target === page
    );
  });

  const mainNav = $("#mainNav");

  if (mainNav) {
    mainNav.classList.remove("open");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (page === "random") {
    showRandomProduct();
  }

  if (page === "special") {
    showSpecialProducts();
  }
}

function setupNavigation() {
  $$("[data-target]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      showPage(button.dataset.target);
    });
  });
}

/* =========================================
   MOBILE MENU
========================================= */

function setupMobileMenu() {
  const menuButton =
    $("#menuToggle") ||
    $("#menuButton");

  const mainNav = $("#mainNav");

  if (!menuButton || !mainNav) return;

  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });
}

/* =========================================
   PRODUCT RENDERING
========================================= */

function renderProducts(list = products) {
  const container = $("#productGrid");

  if (!container) return;

  if (!list.length) {
    container.innerHTML =
      '<p class="empty-message">No products found.</p>';
    return;
  }

  container.innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-image">
        ${
          product.image
            ? `<img src="${escapeHTML(product.image)}"
                   alt="${escapeHTML(product.name)}"
                   loading="lazy">`
            : '<div class="image-placeholder">PRATMAN</div>'
        }

        ${
          product.badge
            ? `<span class="product-badge">
                 ${escapeHTML(product.badge)}
               </span>`
            : ""
        }
      </div>

      <div class="product-info">
        <p class="product-category">
          ${escapeHTML(product.category)}
        </p>

        <h3>${escapeHTML(product.name)}</h3>

        <p class="product-description">
          ${escapeHTML(product.description)}
        </p>

        <div class="product-bottom">
          <strong>${formatPrice(product.price)}</strong>

          <button
            class="button button-outline add-cart"
            data-product-id="${escapeHTML(product.id)}">
            ADD TO BAG
          </button>
        </div>
      </div>
    </article>
  `).join("");

  $$(".add-cart", container).forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.productId);
    });
  });
}

/* =========================================
   CART
========================================= */

function addToCart(productId) {
  const product = products.find(
    item => String(item.id) === String(productId)
  );

  if (!product) return;

  const existing = cart.find(
    item => String(item.id) === String(productId)
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCartCount();

  alert(product.name + " added to your bag.");
}

function updateCartCount() {
  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  $$("#cartCount").forEach(element => {
    element.textContent = count;
  });
}

function setupCart() {
  const cartButton = $("#cartButton");

  if (!cartButton) return;

  cartButton.addEventListener("click", () => {
    const count = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

    if (!count) {
      alert("Your bag is currently empty.");
      return;
    }

    const details = cart.map(item =>
      `${item.name} x ${item.quantity} — ${formatPrice(
        item.price * item.quantity
      )}`
    );

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    alert(
      "YOUR BAG\n\n" +
      details.join("\n") +
      "\n\nTOTAL: " + formatPrice(total) +
      "\n\nCheckout is coming soon."
    );
  });
}

/* =========================================
   CATEGORY FILTERS
   Supports data-filter and data-category
========================================= */

function setupFilters() {
  const filterButtons = $$(
    "[data-filter], [data-category]"
  );

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter =
        button.dataset.filter ||
        button.dataset.category ||
        "all";

      applyFilters();

      filterButtons.forEach(item => {
        item.classList.toggle(
          "active",
          item === button
        );
      });
    });
  });
}

function applyFilters() {
  const searchInput = $("#searchInput");

  const query = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  let filtered = [...products];

  if (
    activeFilter &&
    activeFilter !== "all"
  ) {
    filtered = filtered.filter(product =>
      product.category.toLowerCase().includes(
        activeFilter.toLowerCase()
      )
    );
  }

  if (query) {
    filtered = filtered.filter(product =>
      [
        product.name,
        product.category,
        product.description
      ].join(" ").toLowerCase().includes(query)
    );
  }

  renderProducts(filtered);
}

/* =========================================
   SEARCH
========================================= */

function setupSearch() {
  const searchInput = $("#searchInput");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    if (currentPage !== "home") {
      showPage("home");
    }

    applyFilters();
  });
}

/* =========================================
   RANDOM PRODUCT
========================================= */

function showRandomProduct() {
  const result = $("#randomResult");

  if (!result) return;

  if (!products.length) {
    result.textContent = "No products available.";
    return;
  }

  const product =
    products[Math.floor(Math.random() * products.length)];

  result.innerHTML = `
    <div class="random-product">
      <p class="eyebrow">YOUR RANDOM PICK</p>
      <h2>${escapeHTML(product.name)}</h2>
      <p>${escapeHTML(product.description)}</p>
      <strong>${formatPrice(product.price)}</strong>

      <br><br>

      <button
        class="button button-primary"
        id="randomAddButton">
        ADD TO BAG
      </button>

      <button
        class="button button-outline"
        id="randomAgainButton">
        TRY ANOTHER
      </button>
    </div>
  `;

  $("#randomAddButton")?.addEventListener("click", () => {
    addToCart(product.id);
  });

  $("#randomAgainButton")?.addEventListener("click", () => {
    showRandomProduct();
  });
}

function setupRandom() {
  $("#randomButton")?.addEventListener(
    "click",
    showRandomProduct
  );
}

/* =========================================
   SPECIAL PRODUCTS
========================================= */

function setupSpecial() {
  const button = $("#specialButton");

  button?.addEventListener("click", () => {
    showPage("special");
  });
}

function showSpecialProducts() {
  const container = $("#specialGrid");

  if (!container) return;

  const specialProducts = products.filter(product =>
    Boolean(product.badge)
  );

  const list = specialProducts.length
    ? specialProducts
    : products;

  container.innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-image">
        ${
          product.image
            ? `<img src="${escapeHTML(product.image)}"
                   alt="${escapeHTML(product.name)}"
                   loading="lazy">`
            : '<div class="image-placeholder">PRATMAN</div>'
        }
      </div>

      <div class="product-info">
        <p class="product-category">
          ${escapeHTML(product.category)}
        </p>

        <h3>${escapeHTML(product.name)}</h3>

        <p>${formatPrice(product.price)}</p>

        <button
          class="button button-outline"
          data-special-add="${escapeHTML(product.id)}">
          ADD TO BAG
        </button>
      </div>
    </article>
  `).join("");

  $$("[data-special-add]", container).forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.specialAdd);
    });
  });
}

/* =========================================
   ACCOUNT
========================================= */

function setupAccount() {
  $("#accountInfo")?.addEventListener("click", () => {
    alert(
      "Customer accounts are coming soon."
    );
  });
}

/* =========================================
   BACKEND PRODUCT LOADING
========================================= */

async function loadProducts() {
  try {
    const response = await fetch(
      `${API_BASE}/api/products`
    );

    if (!response.ok) {
      throw new Error("Backend unavailable");
    }

    const data = await response.json();

    if (Array.isArray(data) && data.length) {
      products = data;
    }

  } catch (error) {
    console.warn(
      "Using demo products:",
      error.message
    );

    products = [...demoProducts];
  }

  renderProducts();

  if (currentPage === "random") {
    showRandomProduct();
  }

  if (currentPage === "special") {
    showSpecialProducts();
  }
}

/* =========================================
   APPLICATION READY
========================================= */

console.log(
  "PRATMAN CREATION — Application loaded successfully."
);

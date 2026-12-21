
"use strict";

/* =========================================
   PRATMAN CREATION — FRONTEND APP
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
  }
];

let products = [...demoProducts];
let cart = [];
let currentPage = "home";

/* =========================================
   HELPERS
========================================= */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const formatPrice = price =>
  "₹" + Number(price || 0).toLocaleString("en-IN");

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
   INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  initializeWebsite();
});

function initializeWebsite() {
  showPage("home");
  updateYear();
  setupNavigation();
  setupMobileMenu();
  setupSearch();
  setupFilters();
  setupAccount();
  setupRandom();
  setupCart();
  renderProducts();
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
}

function setupNavigation() {
  $$(
    ".bottom-nav [data-target], #mainNav [data-target]"
  ).forEach(button => {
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
  const menuButton = $("#menuButton");
  const mainNav = $("#mainNav");

  if (!menuButton || !mainNav) return;

  menuButton.addEventListener("click", () => {
    mainNav.classList.toggle("open");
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

  if (cartButton) {
    cartButton.addEventListener("click", () => {
      const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
      );

      alert(
        count
          ? `You have ${count} item(s) in your bag.`
          : "Your bag is currently empty."
      );
    });
  }
}

/* =========================================
   CATEGORY FILTERS
========================================= */

function setupFilters() {
  $$("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;

      const filtered = category === "all"
        ? products
        : products.filter(product =>
            product.category.toLowerCase().includes(
              category.toLowerCase()
            )
          );

      renderProducts(filtered);

      $$("[data-category]").forEach(item => {
        item.classList.toggle(
          "active",
          item === button
        );
      });
    });
  });
}

/* =========================================
   SEARCH
========================================= */

function setupSearch() {
  const searchInput = $("#searchInput");

  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value
      .trim()
      .toLowerCase();

    const filtered = products.filter(product =>
      [
        product.name,
        product.category,
        product.description
      ].join(" ").toLowerCase().includes(query)
    );

    renderProducts(filtered);

    if (query && currentPage !== "home") {
      showPage("home");
      renderProducts(filtered);
    }
  });
}

/* =========================================
   RANDOM PRODUCT
========================================= */

function showRandomProduct() {
  const result = $("#randomResult");

  if (!result || !products.length) return;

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
    </div>
  `;

  $("#randomAddButton")?.addEventListener("click", () => {
    addToCart(product.id);
  });
}

function setupRandom() {
  $("#randomButton")?.addEventListener(
    "click",
    showRandomProduct
  );
}

/* =========================================
   ACCOUNT PLACEHOLDER
========================================= */

function setupAccount() {
  $("#accountInfo")?.addEventListener("click", () => {
    alert(
      "Customer accounts are coming soon."
    );
  });
}

/* =========================================
   LOAD PRODUCTS FROM BACKEND
========================================= */

async function loadProducts() {
  try {
    const response = await fetch(
      `${API_BASE}/api/products`
    );

    if (!response.ok) {
      throw new Error("Could not load products");
    }

    const data = await response.json();

    if (Array.isArray(data) && data.length) {
      products = data;
      renderProducts();
    }
  } catch (error) {
    console.warn(
      "Backend unavailable. Showing demo products.",
      error.message
    );

    products = [...demoProducts];
    renderProducts();
  }
}

/* =========================================
   STARTUP
========================================= */

console.log("PRATMAN CREATION loaded successfully.");

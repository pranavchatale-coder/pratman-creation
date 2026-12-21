
"use strict";

// PRATMAN CREATION - Main frontend JavaScript
const API_BASE = "http://localhost:4000";

// Demo products
const demoProducts = [
  {
    id: "demo-1",
    name: "Own Your Lane Tee",
    category: "Men Oversized Tees",
    price: 699,
    description: "Oversized streetwear tee."
  },
  {
    id: "demo-2",
    name: "Less Noise Tee",
    category: "Women Tees",
    price: 649,
    description: "Relaxed everyday tee."
  },
  {
    id: "demo-3",
    name: "Make It Yours Tee",
    category: "Men Oversized Tees",
    price: 749,
    description: "Charcoal graphic tee."
  }
];

let products = [...demoProducts];
let cart = [];

// Short element selector
const $ = id => document.getElementById(id);

// Initialize website
document.addEventListener("DOMContentLoaded", () => {
  initializeWebsite();
});

function initializeWebsite() {
  updateYear();
  setupNavigation();
  setupMobileMenu();
  setupSearch();
  setupFilters();
  setupAccount();
  setupRandom();
  renderProducts(products);
  loadProducts();
}

// Footer year
function updateYear() {
  if ($("year")) {
    $("year").textContent = new Date().getFullYear();
  }
}

// PAGE NAVIGATION
function showPage(page) {
  const target = page === "shop" ? "home" : page;

  const pages = document.querySelectorAll(".page-view");

  pages.forEach(view => {
    const isActive = view.dataset.view === target;
    view.classList.toggle("active", isActive);
  });

  document.querySelectorAll(".bottom-nav [data-target]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.target === target
    );
  });

  document.querySelectorAll("#mainNav [data-target]").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.target === target
    );
  });

  const navigation = $("mainNav");

  if (navigation) {
    navigation.classList.remove("open");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (target === "home" && page === "shop") {
    setTimeout(() => {
      $("shop")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  }
}

// Navigation event listeners
function setupNavigation() {
  const navigationButtons = document.querySelectorAll(
    ".bottom-nav [data-target], #mainNav [data-target]"
  );

  navigationButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();

      const destination = button.dataset.target;

      if (destination) {
        showPage(destination);
      }
    });
  });
}

// MOBILE MENU
function setupMobileMenu() {
  const menuButton = $("menuToggle");
  const navigation = $("mainNav");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });
}

// SAFE HTML
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

// PRODUCT DISPLAY
function renderProducts(items) {
  const grid = $("productGrid");

  if (!grid) return;

  if (!items.length) {
    grid.innerHTML =
      '<p class="small-note">No matching products found.</p>';
    return;
  }

  grid.innerHTML = items.map((product, index) => {
    const artwork = ["art-one", "art-two", "art-three"][index % 3];

    return `
      <article class="product-card">

        <div class="product-art ${artwork}">
          <span>PRATMAN / ${String(index + 1).padStart(3, "0")}</span>
          <strong>${escapeHtml(product.name).toUpperCase()}</strong>
        </div>

        <div class="product-info">
          <div>
            <h3>${escapeHtml(product.name)}</h3>
            <p>${escapeHtml(product.category || "Streetwear")}</p>
          </div>

          <b>₹${Number(product.price).toLocaleString("en-IN")}</b>
        </div>

        <button class="chip add-button" data-id="${escapeHtml(product.id)}">
          ADD TO BAG
        </button>

      </article>
    `;
  }).join("");

  grid.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.id);
    });
  });
}

// ADD TO BAG
function addToCart(id) {
  const product = products.find(item => {
    return String(item.id) === String(id);
  });

  if (!product) return;

  cart.push(product);

  if ($("cartCount")) {
    $("cartCount").textContent = cart.length;
  }

  if ($("cartMessage")) {
    $("cartMessage").textContent =
      `${cart.length} item(s) in your bag: ` +
      cart.map(item => item.name).join(", ");
  }
}

// PRODUCT FILTERS
function setupFilters() {
  document.querySelectorAll(".chip[data-filter]").forEach(button => {
    button.addEventListener("click", () => {

      document.querySelectorAll(".chip[data-filter]").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter.toLowerCase();

      const filteredProducts = filter === "all"
        ? products
        : products.filter(product => {
            const searchable =
              `${product.name} ${product.category}`.toLowerCase();

            return searchable.includes(filter);
          });

      renderProducts(filteredProducts);
    });
  });
}

// SEARCH
function setupSearch() {
  const form = $("searchForm");

  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    const query = $("searchInput")?.value.trim().toLowerCase() || "";

    const results = products.filter(product => {
      const content =
        `${product.name} ${product.category} ${product.description}`.toLowerCase();

      return content.includes(query);
    });

    renderProducts(query ? results : products);

    if ($("searchMessage")) {
      $("searchMessage").textContent = query
        ? `${results.length} result(s) for "${query}".`
        : "Showing all products.";
    }

    showPage("home");

    setTimeout(() => {
      $("shop")?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  });
}

// ACCOUNT
function setupAccount() {
  $("accountInfo")?.addEventListener("click", () => {
    alert(
      "Customer accounts will be available after the secure backend is connected."
    );
  });
}

// RANDOM PRODUCT
function setupRandom() {
  $("randomButton")?.addEventListener("click", () => {

    if (!products.length) return;

    const index = Math.floor(Math.random() * products.length);
    const selected = products[index];

    const result = $("randomResult");

    if (result) {
      result.textContent =
        `${selected.name} — ₹${selected.price}`;
    }
  });
}

// LOAD PRODUCTS FROM BACKEND
async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE}/api/products`, {
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Backend unavailable");
    }

    const data = await response.json();

    if (Array.isArray(data.products) && data.products.length > 0) {
      products = data.products;

      renderProducts(products);

      if ($("productStatus")) {
        $("productStatus").textContent =
          "Live products loaded from your store.";
      }
    }

  } catch (error) {
    renderProducts(products);

    if ($("productStatus")) {
      $("productStatus").textContent =
        "Showing demo products.";
    }
  }
}

// DEFAULT PAGE
function initializeDefaultPage() {
  showPage("home");
}

// Start on Home
initializeDefaultPage();

/*
 * GEETA JAYANTI BOOK DISTRIBUTION
 * Shared shopping-cart logic and catalogue rendering.
 * Loaded after books.js on every page.
 */
(function () {
  "use strict";

  var config = window.GJBD || {};
  var books = config.books || [];
  var STORAGE_KEY = "gjbd_cart_v1";
  var MAX_QTY = 99;

  /* ---------- Safe helpers ---------- */

  function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(amount) {
    try {
      return "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(Number(amount) || 0);
    } catch (e) {
      return "₹" + (Number(amount) || 0);
    }
  }

  function findBook(id) {
    for (var i = 0; i < books.length; i += 1) {
      if (String(books[i].id) === String(id) && books[i].available !== false) {
        return books[i];
      }
    }
    return null;
  }

  /* ---------- Cart storage (only book ids and quantities) ---------- */

  function loadCart() {
    var raw;
    var parsed;
    var clean = [];
    var i;
    var entry;

    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
      parsed = raw ? JSON.parse(raw) : [];
    } catch (e) {
      parsed = [];
    }

    if (!Array.isArray(parsed)) {
      parsed = [];
    }

    for (i = 0; i < parsed.length; i += 1) {
      entry = parsed[i];
      if (!entry) { continue; }
      var id = entry.id;
      var qty = parseInt(entry.qty, 10);
      if (findBook(id) && isFinite(qty) && qty > 0) {
        clean.push({ id: String(id), qty: Math.min(qty, MAX_QTY) });
      }
    }
    return clean;
  }

  function saveCart(cart) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      /* Browsers with storage disabled still get a working in-page cart. */
    }
    updateCartCount();
  }

  function getCart() {
    return loadCart();
  }

  function setQty(id, qty) {
    var cart = loadCart();
    var n = parseInt(qty, 10);
    var found = false;

    if (!isFinite(n) || n <= 0) {
      return removeItem(id);
    }
    n = Math.min(n, MAX_QTY);

    for (var i = 0; i < cart.length; i += 1) {
      if (String(cart[i].id) === String(id)) {
        cart[i].qty = n;
        found = true;
        break;
      }
    }
    if (!found && findBook(id)) {
      cart.push({ id: String(id), qty: n });
    }
    saveCart(cart);
    return true;
  }

  function addItem(id, qty) {
    var cart = loadCart();
    var n = parseInt(qty, 10);
    var i;

    if (!findBook(id)) { return false; }
    if (!isFinite(n) || n < 1) { n = 1; }
    n = Math.min(n, MAX_QTY);

    for (i = 0; i < cart.length; i += 1) {
      if (String(cart[i].id) === String(id)) {
        cart[i].qty = Math.min(cart[i].qty + n, MAX_QTY);
        saveCart(cart);
        return true;
      }
    }
    cart.push({ id: String(id), qty: n });
    saveCart(cart);
    return true;
  }

  function removeItem(id) {
    var cart = loadCart();
    var next = cart.filter(function (item) { return String(item.id) !== String(id); });
    saveCart(next);
    return true;
  }

  function clearCart() {
    saveCart([]);
    return true;
  }

  /* ---------- Derived cart information ---------- */

  function getCartDetails() {
    var cart = loadCart();
    var items = [];
    var totalQty = 0;
    var subtotal = 0;
    var i;
    var book;
    var qty;
    var lineTotal;

    for (i = 0; i < cart.length; i += 1) {
      book = findBook(cart[i].id);
      if (!book) { continue; }
      qty = cart[i].qty;
      lineTotal = Number(book.price) * qty;
      items.push({
        id: book.id,
        title: book.title,
        image: book.image,
        price: Number(book.price),
        qty: qty,
        subtotal: lineTotal
      });
      totalQty += qty;
      subtotal += lineTotal;
    }

    var charge = config.deliveryCharge;
    var hasCharge = typeof charge === "number" && isFinite(charge) && charge >= 0;
    var grandTotal = hasCharge ? subtotal + charge : subtotal;

    return {
      items: items,
      totalTitles: items.length,
      totalQty: totalQty,
      subtotal: subtotal,
      deliveryCharge: hasCharge ? charge : null,
      hasDeliveryCharge: hasCharge,
      grandTotal: grandTotal
    };
  }

  /* ---------- Rendering ---------- */

  function qtyOptions(selected) {
    var html = "";
    for (var i = 1; i <= 10; i += 1) {
      html += '<option value="' + i + '"' + (i === selected ? " selected" : "") + ">" + i + "</option>";
    }
    return html;
  }

  function renderCatalogue(container, filter) {
    if (!container) { return; }
    var term = String(filter || "").trim().toLowerCase();
    var visible = books.filter(function (book) {
      return book.available !== false && book.title.toLowerCase().indexOf(term) !== -1;
    });

    var countNode = document.getElementById("catalogue-count");
    if (countNode) {
      countNode.textContent = visible.length + " of " + books.length + " books shown";
    }

    if (!visible.length) {
      container.innerHTML =
        '<div class="empty-state catalogue-empty">' +
        '<p class="empty-title">No books found</p>' +
        '<p>Try a different search term, or browse the full collection.</p>' +
        '<button type="button" class="btn btn-outline" id="reset-search">Show all books</button>' +
        "</div>";
      var reset = document.getElementById("reset-search");
      if (reset) {
        reset.addEventListener("click", function () {
          var input = document.getElementById("book-search");
          if (input) { input.value = ""; }
          renderCatalogue(container, "");
        });
      }
      return;
    }

    var html = visible.map(function (book) {
      return "" +
        '<article class="book-card">' +
          '<div class="book-cover">' +
            '<img src="' + escapeHTML(book.image) + '" alt="Cover placeholder for ' + escapeHTML(book.title) + '" loading="lazy" decoding="async">' +
          "</div>" +
          '<div class="book-card-body">' +
            '<h3 class="book-title">' + escapeHTML(book.title) + "</h3>" +
            '<p class="book-description">' + escapeHTML(book.description) + "</p>" +
            '<p class="book-price"><span>Price</span> ' + formatINR(book.price) + "</p>" +
            '<div class="card-actions">' +
              '<label class="qty-label" for="qty-' + escapeHTML(book.id) + '">Qty</label>' +
              '<select class="qty-select" id="qty-' + escapeHTML(book.id) + '" data-book-qty="' + escapeHTML(book.id) + '">' + qtyOptions(1) + "</select>" +
              '<button type="button" class="btn btn-primary btn-add" data-add-book="' + escapeHTML(book.id) + '">Add to Cart</button>' +
            "</div>" +
          "</div>" +
        "</article>";
    }).join("");

    container.innerHTML = html;
  }

  function renderCart(container) {
    if (!container) { return; }
    var data = getCartDetails();

    if (!data.items.length) {
      container.innerHTML = "" +
        '<div class="empty-state">' +
          '<div class="empty-icon" aria-hidden="true">🪷</div>' +
          '<p class="empty-title">Your cart is empty</p>' +
          '<p>Explore the collection and add a few books to begin your order.</p>' +
          '<a class="btn btn-primary" href="books.html#catalogue">Explore Books</a>' +
        "</div>";
      return;
    }

    var rows = data.items.map(function (item) {
      return "" +
        '<li class="cart-item" data-cart-item="' + escapeHTML(item.id) + '">' +
          '<img class="cart-item-cover" src="' + escapeHTML(item.image) + '" alt="" loading="lazy" decoding="async">' +
          '<div class="cart-item-info">' +
            '<h3>' + escapeHTML(item.title) + "</h3>" +
            '<p class="cart-unit">' + formatINR(item.price) + " per book</p>" +
            '<div class="qty-stepper" aria-label="Quantity controls for ' + escapeHTML(item.title) + '">' +
              '<button type="button" class="step-btn" data-action="decrease" data-id="' + escapeHTML(item.id) + '" aria-label="Decrease quantity of ' + escapeHTML(item.title) + '">−</button>' +
              '<span class="step-value" aria-live="polite">' + item.qty + "</span>" +
              '<button type="button" class="step-btn" data-action="increase" data-id="' + escapeHTML(item.id) + '" aria-label="Increase quantity of ' + escapeHTML(item.title) + '">+</button>' +
            "</div>" +
          "</div>" +
          '<div class="cart-item-right">' +
            '<strong class="cart-line-total">' + formatINR(item.subtotal) + "</strong>" +
            '<button type="button" class="link-btn" data-action="remove" data-id="' + escapeHTML(item.id) + '">Remove</button>' +
          "</div>" +
        "</li>";
    }).join("");

    container.innerHTML = "" +
      '<ul class="cart-list">' + rows + "</ul>" +
      '<div class="cart-summary">' +
        '<div class="summary-row"><span>Different Titles</span><strong>' + data.totalTitles + "</strong></div>" +
        '<div class="summary-row"><span>Total Book Quantity</span><strong>' + data.totalQty + "</strong></div>" +
        '<div class="summary-row"><span>Books Subtotal</span><strong>' + formatINR(data.subtotal) + "</strong></div>" +
        '<div class="summary-row"><span>Delivery Charges</span><strong>' + (data.hasDeliveryCharge ? formatINR(data.deliveryCharge) : "To be confirmed") + "</strong></div>" +
        '<div class="summary-row summary-total"><span>Grand Total</span><strong>' + formatINR(data.grandTotal) + "</strong></div>" +
      "</div>" +
      '<div class="cart-actions">' +
        '<button type="button" class="btn btn-outline" data-action="clear">Clear Cart</button>' +
        '<a class="btn btn-primary" href="checkout.html">Proceed to Checkout</a>' +
      "</div>" +
      '<p class="cart-note">Delivery charges are confirmed before your order is accepted.</p>';
  }

  function updateCartCount() {
    var count = getCartDetails().totalQty;
    var nodes = document.querySelectorAll("[data-cart-count]");
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].textContent = String(count);
      nodes[i].setAttribute("aria-label", count + " books in cart");
    }
  }

  function showToast(message) {
    var toast = document.getElementById("site-toast");
    if (!toast) { return; }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function refreshViews(message) {
    updateCartCount();
    renderCart(document.getElementById("cart-items"));
    if (message) { showToast(message); }
  }

  /* ---------- Event wiring ---------- */

  function bindCatalogue() {
    var grid = document.getElementById("book-grid");
    var search = document.getElementById("book-search");

    if (search && grid) {
      search.addEventListener("input", function () {
        renderCatalogue(grid, search.value);
      });
      search.addEventListener("search", function () {
        renderCatalogue(grid, search.value);
      });
    }

    if (grid) {
      grid.addEventListener("click", function (event) {
        var button = event.target.closest("[data-add-book]");
        if (!button) { return; }
        var id = button.getAttribute("data-add-book");
        var select = document.getElementById("qty-" + id);
        var qty = select ? select.value : 1;
        if (addItem(id, qty)) {
          refreshViews("Added to your cart.");
        }
      });
    }
  }

  function bindCart() {
    var container = document.getElementById("cart-items");
    if (!container) { return; }

    container.addEventListener("click", function (event) {
      var button = event.target.closest("[data-action]");
      if (!button) { return; }
      var action = button.getAttribute("data-action");
      var id = button.getAttribute("data-id");

      if (action === "increase" || action === "decrease") {
        var current = null;
        var cart = loadCart();
        for (var i = 0; i < cart.length; i += 1) {
          if (String(cart[i].id) === String(id)) { current = cart[i].qty; break; }
        }
        if (current !== null) {
          setQty(id, current + (action === "increase" ? 1 : -1));
          refreshViews();
        }
      } else if (action === "remove") {
        removeItem(id);
        refreshViews("Book removed from cart.");
      } else if (action === "clear") {
        if (window.confirm("Remove all books from your cart?")) {
          clearCart();
          refreshViews("Cart cleared.");
        }
      }
    });
  }

  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    updateCartCount();
    renderCatalogue(document.getElementById("book-grid"), "");
    bindCatalogue();
    bindCart();
    renderCart(document.getElementById("cart-items"));
  });

  /* ---------- Public API ---------- */

  window.GJBD.cart = {
    addItem: addItem,
    removeItem: removeItem,
    clearCart: clearCart,
    setQty: setQty,
    getCart: getCart,
    getDetails: getCartDetails,
    renderCart: renderCart,
    refreshViews: refreshViews,
    formatINR: formatINR,
    escapeHTML: escapeHTML
  };
})();

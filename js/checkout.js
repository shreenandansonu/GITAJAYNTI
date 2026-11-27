/*
 * GEETA JAYANTI BOOK DISTRIBUTION
 * Checkout validation, order summary and WhatsApp message generation.
 * Loaded on checkout.html only, after books.js and cart.js.
 */
(function () {
  "use strict";

  var config = window.GJBD || {};
  var cartAPI = config.cart || {};
  var money = cartAPI.formatINR || function (n) { return "₹" + n; };

  var REQUIRED_FIELDS = ["full-name", "mobile", "email", "house", "street", "city", "state", "pin"];
  var ALL_FIELDS = REQUIRED_FIELDS.slice();

  function byId(id) { return document.getElementById(id); }

  function valueOf(id) {
    var el = byId(id);
    return el ? el.value.trim() : "";
  }

  /* WhatsApp renders *text* as bold and _text_ as italic. */
  function bold(text) { return "*" + text + "*"; }
  function italic(text) { return "_" + text + "_"; }

  function setFieldError(id, message) {
    var input = byId(id);
    var error = byId("err-" + id);
    if (input) {
      if (message) { input.setAttribute("aria-invalid", "true"); }
      else { input.removeAttribute("aria-invalid"); }
    }
    if (error) { error.textContent = message || ""; }
  }

  function normaliseMobile(raw) {
    var v = String(raw || "").replace(/[\s\-()]/g, "");
    if (v.indexOf("+91") === 0) { v = v.slice(3); }
    else if (v.indexOf("91") === 0 && v.length === 12) { v = v.slice(2); }
    return v;
  }

  function validIndianMobile(raw) {
    return /^[6-9]\d{9}$/.test(normaliseMobile(raw));
  }

  function validate() {
    var errors = {};
    var i;
    var id;
    var val;

    for (i = 0; i < REQUIRED_FIELDS.length; i += 1) {
      id = REQUIRED_FIELDS[i];
      val = valueOf(id);
      if (!val) { errors[id] = "This field is required."; }
      else if (id !== "pin" && val.length < 2) { errors[id] = "Please enter a valid value."; }
    }

    if (!errors.mobile && valueOf("mobile") && !validIndianMobile(valueOf("mobile"))) {
      errors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!errors.pin && valueOf("pin") && !/^[1-9]\d{5}$/.test(valueOf("pin"))) {
      errors.pin = "Enter a valid 6-digit PIN code.";
    }

    if (!errors.email && valueOf("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valueOf("email"))) {
      errors.email = "Enter a valid email address.";
    }

    for (i = 0; i < ALL_FIELDS.length; i += 1) {
      setFieldError(ALL_FIELDS[i], errors[ALL_FIELDS[i]] || "");
    }

    var first = REQUIRED_FIELDS.filter(function (key) { return !!errors[key]; })[0];

    if (first) {
      var el = byId(first);
      if (el && typeof el.focus === "function") { el.focus(); }
    }

    return Object.keys(errors).length === 0;
  }

  function buildOrderSummary() {
    var details = cartAPI.getDetails ? cartAPI.getDetails() : { items: [], totalQty: 0, subtotal: 0 };
    var itemsHost = byId("summary-items");
    var totalsHost = byId("summary-totals");

    if (!details.items.length) {
      byId("empty-cart-checkout").hidden = false;
      byId("checkout-form").hidden = true;
      byId("summary-card").hidden = true;
      return;
    }

    byId("empty-cart-checkout").hidden = true;
    byId("checkout-form").hidden = false;
    byId("summary-card").hidden = false;

    if (itemsHost) {
      itemsHost.innerHTML = details.items.map(function (item) {
        return "" +
          '<div class="summary-book">' +
            '<img src="' + cartAPI.escapeHTML(item.image) + '" alt="" loading="lazy" decoding="async">' +
            "<div>" +
              "<h4>" + cartAPI.escapeHTML(item.title) + "</h4>" +
              "<p>Qty: " + item.qty + " &nbsp;·&nbsp; " + money(item.price) + " each</p>" +
            "</div>" +
            '<span class="line-price">' + money(item.subtotal) + "</span>" +
          "</div>";
      }).join("");
    }

    if (totalsHost) {
      totalsHost.innerHTML = "" +
        '<div class="summary-row"><span>Different Books</span><strong>' + details.totalTitles + "</strong></div>" +
        '<div class="summary-row"><span>Total Number of Books</span><strong>' + details.totalQty + "</strong></div>" +
        '<div class="summary-row"><span>Books Subtotal</span><strong>' + money(details.subtotal) + "</strong></div>" +
        '<div class="summary-row"><span>Delivery Charge</span><strong>' + (details.hasDeliveryCharge ? money(details.deliveryCharge) : "To be confirmed") + "</strong></div>" +
        '<div class="summary-row summary-total"><span>' + (details.hasDeliveryCharge ? "Final Total" : "Books Subtotal") + "</span><strong>" + money(details.grandTotal) + "</strong></div>";
    }
  }

  function buildMessage(details) {
    var lines = [];
    var i;
    var item;

    lines.push("GEETA JAYANTI BOOK DISTRIBUTION");
    lines.push("-----NEW BOOK ORDER-----");
    lines.push("━━━━━━━━━━━━━━━━━━━━");
    lines.push("");
    lines.push("CUSTOMER DETAILS");
    lines.push("━━━━━━━━━━━━━━━━━━━━");
    lines.push("");
    lines.push("Name: " + italic(valueOf("full-name")));
    lines.push("Mobile: " + italic(normaliseMobile(valueOf("mobile"))));
    lines.push("Email: " + italic(valueOf("email")));
    lines.push("");
    lines.push("DELIVERY ADDRESS");
    lines.push("━━━━━━━━━━━━━━━━━━━━");
    lines.push("");
    lines.push("House / Flat: " + italic(valueOf("house")));
    lines.push("Street / Locality: " + italic(valueOf("street")));
    lines.push("City: " + italic(valueOf("city")));
    lines.push("State: " + italic(valueOf("state")));
    lines.push("PIN Code: " + italic(valueOf("pin")));
    lines.push("");
    lines.push("BOOKS ORDERED");
    lines.push("━━━━━━━━━━━━━━━━━━━━");
    lines.push("");

    for (i = 0; i < details.items.length; i += 1) {
      item = details.items[i];
      lines.push((i + 1) + ". " + bold(item.title));
      lines.push("");
      lines.push("   Quantity: " + italic(item.qty));
      lines.push("   Unit Price: " + italic(money(item.price)));
      lines.push("   Subtotal: " + italic(money(item.subtotal)));
      lines.push("");
    }

    lines.push("━━━━━━━━━━━━━━━━━━━━");
    lines.push("");
    lines.push("ORDER SUMMARY");
    lines.push("");
    lines.push("Different Books: " + italic(details.totalTitles));
    lines.push("Total Book Quantity: " + italic(details.totalQty));
    lines.push("");
    lines.push("Books Subtotal: " + italic(money(details.subtotal)));
    lines.push("Delivery Charges: " + italic(details.hasDeliveryCharge ? money(details.deliveryCharge) : "To be confirmed"));
    lines.push("");
    lines.push("TOTAL BOOK VALUE: " + italic(money(details.subtotal)));
    if (details.hasDeliveryCharge) {
      lines.push("TOTAL PAYABLE: " + italic(money(details.grandTotal)));
    }
    lines.push("");
    lines.push("Thank you for supporting");
    lines.push("GEETA JAYANTI BOOK DISTRIBUTION.");
    lines.push("");
    lines.push("━━━━━━━━━━━━━━━━━━━━");

    return lines.join("\n");
  }

  function openWhatsApp(message) {
    var number = String(config.whatsappNumber || "918762727831").replace(/[^0-9]/g, "");
    var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
    var link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  onReady(function () {
    buildOrderSummary();

    var form = byId("checkout-form");
    if (!form) { return; }

    /* Clear individual errors as the visitor corrects each field. */
    ALL_FIELDS.forEach(function (id) {
      var el = byId(id);
      if (!el) { return; }
      el.addEventListener("input", function () { setFieldError(id, ""); });
      el.addEventListener("change", function () { setFieldError(id, ""); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = byId("form-status");

      if (!validate()) {
        if (status) { status.textContent = "Please check the highlighted fields."; }
        return;
      }

      var details = cartAPI.getDetails ? cartAPI.getDetails() : null;
      if (!details || !details.items.length) {
        if (status) { status.textContent = "Your cart is empty. Please add books before ordering."; }
        buildOrderSummary();
        return;
      }

      openWhatsApp(buildMessage(details));
      if (status) {
        status.textContent = "WhatsApp has opened with your order. Please press Send there to submit it.";
      }
      /* The cart is intentionally kept until the distributor confirms the order. */
    });
  });
})();

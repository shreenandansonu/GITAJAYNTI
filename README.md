# Geeta Jayanti Book Distribution

A lightweight, responsive, static website for browsing spiritual books and sending a complete order on WhatsApp.

Built with **HTML5, CSS3 and vanilla JavaScript only**. No frameworks, build tools, packages or backend are required.

---

## Getting started

1. Upload this whole folder to any static host (or simply open `index.html` in a browser).
2. Add your promotional video and cover images (see below).
3. Review the sample prices in `js/books.js`.
4. Share the site link.

### Pages

| File | Purpose |
| --- | --- |
| `index.html` | Homepage: promotional video, calls to action and about section |
| `books.html` | Searchable catalogue of 21 books + shopping cart |
| `checkout.html` | Customer/delivery details, order summary and WhatsApp order button |

### Styles and scripts

| File | Purpose |
| --- | --- |
| `css/style.css` | All styling, colours, textures and responsive rules |
| `js/books.js` | **Central configuration**: book data, prices, images, WhatsApp number, delivery charge |
| `js/cart.js` | Cart storage, add/remove/quantity controls, totals and catalogue rendering |
| `js/main.js` | Mobile navigation and active navigation state |
| `js/checkout.js` | Form validation, order summary and WhatsApp message generation |

---

## Updating the website

### Change a price, cover or description

Edit `js/books.js`. Every price and image path lives in that one file:

```js
{
  id: 1,
  title: "Bhagavad Gita (Hardbound)",
  price: 250,
  image: "assets/images/books/placeholder.svg",
  description: "Explore the timeless teachings of the Bhagavad Gita.",
  available: true
}
```

* **Price** — change the `price` number. Prices are displayed in Indian Rupees automatically.
* **Cover** — put your image in `assets/images/books/` and update the `image` path.
* **Add a book** — copy one object and use a new unique `id`.
* **Remove a book** — delete its object, or set `available: false`.
* **Descriptions** — edit the `description` text.

Book cover placeholders are included. Replace them with your own authorised images; do not use official cover artwork unless you have permission.

### Replace the promotional video

1. Save your MP4 as `assets/videos/promotion.mp4`.
2. Replace `assets/images/hero-poster.svg` with a still image from your video (a JPG named `hero-poster.jpg` also works — update the `poster` path in `index.html`).

The video element in `index.html` is standard HTML5, with controls, a poster, no autoplay and a responsive 16:9 frame. The poster is shown until the video file is added.

### Change the WhatsApp number

Edit `whatsappNumber` in `js/books.js`. Use the international format without `+`, spaces or dashes — for example `917848938270` for `+91 78489 38270`. The default is already set to `917848938270`.

### Set a delivery charge

`deliveryCharge` in `js/books.js` is `null`, so the site shows **"To be confirmed"**. Once a charge is decided, set a number, for example:

```js
window.GJBD.deliveryCharge = 40;
```

It will then appear in the cart, order summary and WhatsApp message, and be added to the final total.

---

## How ordering works

1. A visitor watches the video and opens the catalogue.
2. Books are added to a cart stored in `localStorage`.
3. The cart shows quantities, item subtotals, title count, total quantity and grand total.
4. Checkout collects only: name, mobile, email, house/flat number, street/locality, city, state and PIN code.
5. Clicking **Send Order on WhatsApp** opens `https://wa.me/917848938270?text=...` with a neatly formatted, dynamically generated message.
6. The visitor presses **Send** inside WhatsApp. The site never sends a message by itself and never clears the cart when WhatsApp opens.

Personal details are never saved in `localStorage` — only book IDs and quantities.

---

## Testing checklist

* Homepage loads and the video plays (after adding `promotion.mp4`).
* All 21 books appear; search filters them by name.
* Add to cart, increase/decrease quantity, remove and clear all work.
* Cart totals are correct and survive a page refresh.
* Checkout rejects empty required fields, invalid mobile numbers and invalid PIN codes.
* The order summary matches the cart.
* The WhatsApp message contains every book, quantity, unit price and subtotal, plus the eight customer/delivery fields.
* WhatsApp opens with number `917848938270`.

---

## Design notes

* Times New Roman is used consistently across the whole site.
* Warm Indian-inspired colours, handmade-paper textures, lotus motifs and traditional borders are used throughout.
* Responsive layouts cover phones, tablets and desktops, with a hamburger menu on smaller screens.
* Images use `loading="lazy"`, the video uses `preload="metadata"`, and there are no external dependencies.

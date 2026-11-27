/*
 * GEETA JAYANTI BOOK DISTRIBUTION
 * ------------------------------------------------------------
 * CENTRAL CATALOGUE / CONFIGURATION FILE
 *
 * This is the ONLY place where book prices, titles, descriptions and
 * cover image paths are defined. To update the catalogue:
 *   - change a price: edit the "price" value below
 *   - add a book: copy one object and give it a new unique id
 *   - remove a book: delete its object (or set "available: false")
 *   - change a cover: edit the "image" path
 *
 * Prices below are SAMPLE prices and should be reviewed before use.
 * Do not use official cover artwork unless you have permission to do so.
 * Replace "assets/images/books/placeholder.svg" with your own cover files.
 */

(function () {
  "use strict";

  var catalogue = [
    {
      id: 1,
      title: "Bhagavad Gita (Hardbound)",
      price: 250,
      image: "assets/images/books/placeholder.svg",
      description: "The timeless dialogue on duty, devotion and self-realization, in a durable hardbound edition.",
      available: true
    },
    {
      id: 2,
      title: "Bhagavad Gita Pocket Gita",
      price: 120,
      image: "assets/images/books/placeholder.svg",
      description: "A compact edition of the Gita, easy to carry and read during travel or daily practice.",
      available: true
    },
    {
      id: 3,
      title: "Krsna",
      price: 320,
      image: "assets/images/books/placeholder.svg",
      description: "A delightful and illustrated account of the life and pastimes of Lord Krsna.",
      available: true
    },
    {
      id: 4,
      title: "Srimad Bhagavatam Canto 1",
      price: 280,
      image: "assets/images/books/placeholder.svg",
      description: "The first canto of the great Purana, with commentary on the path of devotion.",
      available: true
    },
    {
      id: 5,
      title: "Science of Self Realization",
      price: 150,
      image: "assets/images/books/placeholder.svg",
      description: "A clear introduction to meditation, consciousness and spiritual practice.",
      available: true
    },
    {
      id: 6,
      title: "Prabhupada – Messenger of Godhead",
      price: 180,
      image: "assets/images/books/placeholder.svg",
      description: "An inspiring account of a teacher's mission and his journey across the world.",
      available: true
    },
    {
      id: 7,
      title: "Introduction to Bhagavad Gita",
      price: 110,
      image: "assets/images/books/placeholder.svg",
      description: "A gentle starting point for readers discovering the Bhagavad Gita for the first time.",
      available: true
    },
    {
      id: 8,
      title: "On the Way to Krsna",
      price: 130,
      image: "assets/images/books/placeholder.svg",
      description: "Reflections and practical guidance for walking the path of Krsna consciousness.",
      available: true
    },
    {
      id: 9,
      title: "Elevation to Krsna Consciousness",
      price: 120,
      image: "assets/images/books/placeholder.svg",
      description: "Short, thoughtful essays on raising one's awareness through devotion and service.",
      available: true
    },
    {
      id: 10,
      title: "Transcendental Teachings of Prahlad Maharaj",
      price: 140,
      image: "assets/images/books/placeholder.svg",
      description: "The humble wisdom of Prahlad Maharaj and his unwavering faith in the Supreme.",
      available: true
    },
    {
      id: 11,
      title: "Beyond Birth & Death",
      price: 100,
      image: "assets/images/books/placeholder.svg",
      description: "An exploration of the soul, rebirth and the purpose of human life.",
      available: true
    },
    {
      id: 12,
      title: "Perfect Questions Perfect Answers",
      price: 110,
      image: "assets/images/books/placeholder.svg",
      description: "A simple question-and-answer approach to life's deepest spiritual questions.",
      available: true
    },
    {
      id: 13,
      title: "Raja Vidya",
      price: 120,
      image: "assets/images/books/placeholder.svg",
      description: "A concise look at the 'king of knowledge' described in the Bhagavad Gita.",
      available: true
    },
    {
      id: 14,
      title: "Message of Godhead",
      price: 130,
      image: "assets/images/books/placeholder.svg",
      description: "An outline of the essential message of devotion, duty and surrender.",
      available: true
    },
    {
      id: 15,
      title: "Coming Back",
      price: 150,
      image: "assets/images/books/placeholder.svg",
      description: "A thoughtful book on reincarnation, memory and the continuing journey of the soul.",
      available: true
    },
    {
      id: 16,
      title: "Krsna: The Reservoir of Pleasure",
      price: 120,
      image: "assets/images/books/placeholder.svg",
      description: "An introduction to the source of lasting happiness in devotional life.",
      available: true
    },
    {
      id: 17,
      title: "Chant & Be Happy",
      price: 90,
      image: "assets/images/books/placeholder.svg",
      description: "A short and friendly guide to the practice of chanting and inner joy.",
      available: true
    },
    {
      id: 18,
      title: "Topmost Yoga System",
      price: 110,
      image: "assets/images/books/placeholder.svg",
      description: "An explanation of bhakti-yoga as the highest path of spiritual practice.",
      available: true
    },
    {
      id: 19,
      title: "Easy Journey to Other Planets",
      price: 100,
      image: "assets/images/books/placeholder.svg",
      description: "A spiritual perspective on travel beyond the material world.",
      available: true
    },
    {
      id: 20,
      title: "Civilization & Transcendence",
      price: 160,
      image: "assets/images/books/placeholder.svg",
      description: "Essays on culture, society and the transcendent goal of human civilization.",
      available: true
    },
    {
      id: 21,
      title: "Spiritual Yoga",
      price: 140,
      image: "assets/images/books/placeholder.svg",
      description: "A practical introduction to yoga as a path of inner discipline and devotion.",
      available: true
    }
  ];

  window.GJBD = window.GJBD || {};

  window.GJBD.books = catalogue;

  /* Delivery charge:
   * Leave as null to display "To be confirmed".
   * Set a number (for example 40) once a charge has been decided. */
  window.GJBD.deliveryCharge = null;

  /* WhatsApp number in international format, without + or spaces. */
  window.GJBD.whatsappNumber = "918762727831";
})();

const WHATSAPP_NUMBER = "919689547455";
const STORE_NAME = "Kadambari Paithani and Textiles";
const PICKUP_LOCATION = "Kadambari Paithani's, Kedrai Road, Wadali Bhoi, Maharashtra";

const SECTIONS = [
  {
    id: "sec-sarees",
    key: "sarees",
    title: "Sarees (Bestseller Collection)",
    note: "Best-selling daily & festive sarees (₹799 – ₹999) · Store Pickup Only"
  },
  {
    id: "sec-paithanis",
    key: "paithanis",
    title: "Paithanis & Nauvaris",
    note: "Signature traditional Paithanis & Nauvari drapes (₹2,000 – ₹5,000) · Store Pickup Only"
  },
  {
    id: "sec-jeans-trousers",
    key: "jeans-trousers",
    title: "Jeans & Trousers",
    note: "Everyday & formal fits for youth and family · Store Pickup Only"
  },
  {
    id: "sec-kurtas",
    key: "kurtas",
    title: "Kurtas",
    note: "Comfortable cotton, festive & everyday kurtas · Store Pickup Only"
  },
  {
    id: "sec-tops-hoodies",
    key: "tops-hoodies",
    title: "Tops & Hoodies",
    note: "Trendy tops, casual tees & cozy hoodies · Store Pickup Only"
  },
  {
    id: "sec-essentials",
    key: "essentials",
    title: "Essentials & Extras",
    note: "Blouses, petticoats, scarves, dupattas, hankies & socks · Store Pickup Only"
  }
];

const PRODUCTS = [
  // 1. Sarees (5 items, ₹799 - ₹999 range, bestseller)
  {
    id: "sr-1",
    category: "sarees",
    name: "Classic Zari Border Saree",
    price: 799,
    color: "Purple",
    trending: 98,
    purchased: 145,
    bestseller: true,
    image: "saree-1.jpg"
  },
  {
    id: "sr-2",
    category: "sarees",
    name: "Festive Silk Blend Saree",
    price: 849,
    color: "Red & Maroon",
    trending: 95,
    purchased: 132,
    bestseller: true,
    image: "saree-2.jpg"
  },
  {
    id: "sr-3",
    category: "sarees",
    name: "Temple Border Everyday Saree",
    price: 899,
    color: "Gold & Yellow",
    trending: 92,
    purchased: 120,
    bestseller: true,
    image: "saree-3.jpg"
  },
  {
    id: "sr-4",
    category: "sarees",
    name: "Peacock Pallu Art Saree",
    price: 949,
    color: "Green & Peacock",
    trending: 90,
    purchased: 112,
    bestseller: true,
    image: "saree-4.jpg"
  },
  {
    id: "sr-5",
    category: "sarees",
    name: "Royal Woven Festive Saree",
    price: 999,
    color: "Blue & Indigo",
    trending: 94,
    purchased: 128,
    bestseller: true,
    image: "saree-5.jpg"
  },

  // 2. Paithanis & Nauvaris (6 items, ₹2,000 - ₹5,000 range)
  {
    id: "pt-1",
    category: "paithanis",
    name: "Kadambari Heritage Paithani",
    price: 2199,
    color: "Purple",
    trending: 99,
    purchased: 88,
    bestseller: true,
    image: "paithani-1.jpg"
  },
  {
    id: "pt-2",
    category: "paithanis",
    name: "Muniya Border Silk Paithani",
    price: 2699,
    color: "Green & Peacock",
    trending: 93,
    purchased: 74,
    bestseller: false,
    image: "paithani-2.jpg"
  },
  {
    id: "pt-3",
    category: "paithanis",
    name: "Crimson Zari Paithani",
    price: 3299,
    color: "Red & Maroon",
    trending: 91,
    purchased: 66,
    bestseller: false,
    image: "paithani-3.jpg"
  },
  {
    id: "pt-4",
    category: "paithanis",
    name: "Golden Pallu Bridal Paithani",
    price: 3899,
    color: "Gold & Yellow",
    trending: 89,
    purchased: 52,
    bestseller: false,
    image: "paithani-4.jpg"
  },
  {
    id: "pt-5",
    category: "paithanis",
    name: "Grand Peacock Brocade Paithani",
    price: 4499,
    color: "Purple",
    trending: 87,
    purchased: 44,
    bestseller: false,
    image: "paithani-5.jpg"
  },
  {
    id: "pt-6",
    category: "paithanis",
    name: "Traditional Maharashtrian Nauvari",
    price: 4999,
    color: "Red & Maroon",
    trending: 96,
    purchased: 79,
    bestseller: false,
    image: "nauvari-1.jpg"
  },

  // 3. Jeans & Trousers (5 items)
  {
    id: "jt-1",
    category: "jeans-trousers",
    name: "Classic Tapered Trousers",
    price: 799,
    color: "Black & Charcoal",
    trending: 82,
    purchased: 95,
    bestseller: false,
    image: "trouser-1.jpg"
  },
  {
    id: "jt-2",
    category: "jeans-trousers",
    name: "High-Rise Denim Jeans",
    price: 899,
    color: "Blue & Indigo",
    trending: 88,
    purchased: 108,
    bestseller: false,
    image: "jeans-1.jpg"
  },
  {
    id: "jt-3",
    category: "jeans-trousers",
    name: "Relaxed Fit Straight Trousers",
    price: 949,
    color: "Cream & White",
    trending: 79,
    purchased: 71,
    bestseller: false,
    image: "trouser-2.jpg"
  },
  {
    id: "jt-4",
    category: "jeans-trousers",
    name: "Wide-Leg Everyday Jeans",
    price: 1099,
    color: "Blue & Indigo",
    trending: 85,
    purchased: 83,
    bestseller: false,
    image: "jeans-2.jpg"
  },
  {
    id: "jt-5",
    category: "jeans-trousers",
    name: "Dark Wash Stretch Jeans",
    price: 1199,
    color: "Black & Charcoal",
    trending: 84,
    purchased: 77,
    bestseller: false,
    image: "jeans-3.jpg"
  },

  // 4. Kurtas (5 items)
  {
    id: "kr-1",
    category: "kurtas",
    name: "Daily Cotton Straight Kurta",
    price: 699,
    color: "Cream & White",
    trending: 86,
    purchased: 104,
    bestseller: false,
    image: "kurta-1.jpg"
  },
  {
    id: "kr-2",
    category: "kurtas",
    name: "Printed Comfort Kurta",
    price: 749,
    color: "Blue & Indigo",
    trending: 81,
    purchased: 89,
    bestseller: false,
    image: "kurta-4.jpg"
  },
  {
    id: "kr-3",
    category: "kurtas",
    name: "Festive Block-Print Kurta",
    price: 849,
    color: "Red & Maroon",
    trending: 89,
    purchased: 96,
    bestseller: false,
    image: "kurta-2.jpg"
  },
  {
    id: "kr-4",
    category: "kurtas",
    name: "Embroidered Festive Kurta",
    price: 999,
    color: "Purple",
    trending: 87,
    purchased: 68,
    bestseller: false,
    image: "kurta-3.jpg"
  },
  {
    id: "kr-5",
    category: "kurtas",
    name: "Celebration Silk-Blend Kurta",
    price: 1149,
    color: "Gold & Yellow",
    trending: 83,
    purchased: 59,
    bestseller: false,
    image: "kurta-5.jpg"
  },

  // 5. Tops & Hoodies (5 items)
  {
    id: "th-1",
    category: "tops-hoodies",
    name: "Everyday Cropped / Casual Top",
    price: 499,
    color: "Cream & White",
    trending: 85,
    purchased: 110,
    bestseller: false,
    image: "top-1.jpg"
  },
  {
    id: "th-2",
    category: "tops-hoodies",
    name: "Stylish Ribbed Top",
    price: 599,
    color: "Red & Maroon",
    trending: 80,
    purchased: 82,
    bestseller: false,
    image: "top-2.jpg"
  },
  {
    id: "th-3",
    category: "tops-hoodies",
    name: "Printed Casual Top",
    price: 649,
    color: "Blue & Indigo",
    trending: 77,
    purchased: 64,
    bestseller: false,
    image: "top-3.jpg"
  },
  {
    id: "th-4",
    category: "tops-hoodies",
    name: "Winter Fleece Hoodie",
    price: 899,
    color: "Black & Charcoal",
    trending: 91,
    purchased: 92,
    bestseller: false,
    image: "hoodie-2.jpg"
  },
  {
    id: "th-5",
    category: "tops-hoodies",
    name: "Oversized Street Hoodie",
    price: 999,
    color: "Purple",
    trending: 88,
    purchased: 75,
    bestseller: false,
    image: "hoodie-1.jpg"
  },

  // 6. Essentials & Extras (6 items)
  {
    id: "ex-1",
    category: "essentials",
    name: "Cotton Socks Pack",
    price: 129,
    color: "Black & Charcoal",
    trending: 76,
    purchased: 140,
    bestseller: false,
    image: "extra-socks.jpg"
  },
  {
    id: "ex-2",
    category: "essentials",
    name: "Soft Cotton Hankies",
    price: 149,
    color: "Cream & White",
    trending: 74,
    purchased: 155,
    bestseller: false,
    image: "extra-hankies.jpg"
  },
  {
    id: "ex-3",
    category: "essentials",
    name: "Printed Scarf / Stole",
    price: 249,
    color: "Green & Peacock",
    trending: 78,
    purchased: 86,
    bestseller: false,
    image: "extra-scarf.jpg"
  },
  {
    id: "ex-4",
    category: "essentials",
    name: "Saree Petticoat / Inner Skirt",
    price: 299,
    color: "Red & Maroon",
    trending: 82,
    purchased: 118,
    bestseller: false,
    image: "extra-petticoat.jpg"
  },
  {
    id: "ex-5",
    category: "essentials",
    name: "Readymade / Blouse Piece",
    price: 349,
    color: "Gold & Yellow",
    trending: 84,
    purchased: 124,
    bestseller: false,
    image: "extra-blouse.jpg"
  },
  {
    id: "ex-6",
    category: "essentials",
    name: "Festive Dupatta",
    price: 399,
    color: "Purple",
    trending: 80,
    purchased: 91,
    bestseller: false,
    image: "extra-dupatta.jpg"
  }
];

const likedIds = new Set();

const sectionsContainer = document.getElementById("sectionsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");
const sortSelect = document.getElementById("sortSelect");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const resultsCount = document.getElementById("resultsCount");
const wishlistCount = document.getElementById("wishlistCount");
const wishlistDrawerCount = document.getElementById("wishlistDrawerCount");
const wishlistItemsList = document.getElementById("wishlistItemsList");
const whatsappLikedBtn = document.getElementById("whatsappLikedBtn");
const pickupForm = document.getElementById("pickupInquiryForm");
const formFeedback = document.getElementById("formFeedback");

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getSortedAndFiltered() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const cat = categoryFilter ? categoryFilter.value : "all";
  const col = colorFilter ? colorFilter.value : "all";
  const sort = sortSelect ? sortSelect.value : "trending-desc";

  const filtered = PRODUCTS.filter((item) => {
    const matchesCat = cat === "all" || item.category === cat;
    const matchesCol = col === "all" || item.color === col;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.color.toLowerCase().includes(query);
    return matchesCat && matchesCol && matchesSearch;
  });

  filtered.sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "trending-desc") return b.trending - a.trending;
    if (sort === "purchased-desc") return b.purchased - a.purchased;
    return 0;
  });

  return filtered;
}

function renderCatalog() {
  if (!sectionsContainer) return;

  const items = getSortedAndFiltered();
  if (resultsCount) {
    resultsCount.textContent = `Showing ${items.length} of ${PRODUCTS.length} items (Store Pickup Only)`;
  }
  sectionsContainer.innerHTML = "";

  const activeCategory = categoryFilter ? categoryFilter.value : "all";
  const visibleSections =
    activeCategory === "all"
      ? SECTIONS
      : SECTIONS.filter((sec) => sec.key === activeCategory);

  let renderedAnySection = false;

  visibleSections.forEach((sec) => {
    const secItems = items.filter((p) => p.category === sec.key);
    if (secItems.length === 0) return;

    renderedAnySection = true;

    const block = document.createElement("div");
    block.className = "category-block";
    block.id = sec.id;

    const head = document.createElement("div");
    head.className = "category-head";
    head.innerHTML = `<h3>${sec.title}</h3><span class="category-note">${sec.note}</span>`;

    const grid = document.createElement("div");
    grid.className = "products-grid";

    secItems.forEach((item) => {
      const isLiked = likedIds.has(item.id);
      const waMsg = `Namaste ${STORE_NAME}, I would like to inquire about "${item.name}" (₹${item.price}, ${item.color}) for store pickup at ${PICKUP_LOCATION}.`;

      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <button
            type="button"
            class="like-btn ${isLiked ? "liked" : ""}"
            aria-label="Like ${item.name}"
            data-id="${item.id}"
          >${isLiked ? "♥" : "♡"}</button>
          ${item.bestseller ? `<span class="bestseller-badge">Bestseller</span>` : ""}
        </div>
        <div class="product-body">
          <h4 class="product-title">${item.name}</h4>
          <p class="product-meta">Color: ${item.color} · Trending ${item.trending}/100</p>
          <div class="product-price-row">
            <span class="product-price">₹${item.price.toLocaleString("en-IN")}</span>
            <span class="pickup-tag">Store Pickup Only</span>
          </div>
          <a
            href="${buildWhatsAppUrl(waMsg)}"
            target="_blank"
            rel="noopener noreferrer"
            class="wa-item-btn"
          >
            Inquire on WhatsApp
          </a>
        </div>
      `;
      grid.appendChild(card);
    });

    block.appendChild(head);
    block.appendChild(grid);
    sectionsContainer.appendChild(block);
  });

  if (!renderedAnySection) {
    sectionsContainer.innerHTML = `<p style="padding:24px 0;">No matching items found. Click Reset to view all items.</p>`;
  }

  sectionsContainer.querySelectorAll(".like-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (!id) return;
      if (likedIds.has(id)) {
        likedIds.delete(id);
      } else {
        likedIds.add(id);
      }
      renderCatalog();
      renderWishlist();
    });
  });
}

function renderWishlist() {
  const likedProducts = PRODUCTS.filter((p) => likedIds.has(p.id));
  if (wishlistCount) wishlistCount.textContent = String(likedProducts.length);
  if (wishlistDrawerCount) wishlistDrawerCount.textContent = String(likedProducts.length);
  if (!wishlistItemsList) return;

  if (likedProducts.length === 0) {
    wishlistItemsList.innerHTML = `<p class="empty-wishlist">No items liked yet. Tap the heart icon on any item above.</p>`;
    return;
  }

  wishlistItemsList.innerHTML = likedProducts
    .map((p) => `<span class="liked-chip">${p.name} (₹${p.price})</span>`)
    .join("");
}

if (whatsappLikedBtn) {
  whatsappLikedBtn.addEventListener("click", () => {
    const likedProducts = PRODUCTS.filter((p) => likedIds.has(p.id));
    if (likedProducts.length === 0) {
      window.open(
        buildWhatsAppUrl(
          `Namaste ${STORE_NAME}, I would like to inquire about items for store pickup at ${PICKUP_LOCATION}.`
        ),
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    const listText = likedProducts.map((p) => `- ${p.name} (₹${p.price})`).join("\n");
    const msg = `Namaste ${STORE_NAME}, I liked these items for store pickup at ${PICKUP_LOCATION}:\n${listText}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  });
}

if (pickupForm) {
  pickupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("customerName");
    const phoneEl = document.getElementById("customerPhone");
    const interestEl = document.getElementById("itemInterest");

    const name = nameEl ? nameEl.value.trim() : "";
    const phone = phoneEl ? phoneEl.value.trim() : "";
    const interest = interestEl ? interestEl.value.trim() : "";

    const msg = `Namaste ${STORE_NAME},\nName: ${name}\nPhone: ${phone}\nPickup Request: ${interest}\nPickup Location: ${PICKUP_LOCATION} (No online delivery).`;
    if (formFeedback) {
      formFeedback.textContent = "Opening WhatsApp with your pickup request...";
    }
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  });
}

[searchInput, categoryFilter, colorFilter, sortSelect].forEach((el) => {
  if (!el) return;
  el.addEventListener("input", renderCatalog);
  el.addEventListener("change", renderCatalog);
});

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "all";
    if (colorFilter) colorFilter.value = "all";
    if (sortSelect) sortSelect.value = "trending-desc";
    renderCatalog();
  });
}

renderCatalog();
renderWishlist();


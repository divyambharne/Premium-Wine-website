/* =============================================
   VELOUR CELLAR — Main Script
   ============================================= */

// ---- WINE DATA with type-matched imagery ----
const wines = [
  {
    id: 1,
    name: "Château Margaux",
    vintage: "2016",
    region: "Margaux, Bordeaux",
    type: "red",
    price: 32500,
    score: "99 pts",
    notes: "Violets, black currant, cedar, tobacco leaf. Silky tannins with extraordinary length.",
    img: "https://img.freepik.com/premium-photo/bottle-cabernet-sauvignon-with-filled-glass-white-glossy-background_1264082-127400.jpg",
    imgFallback: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=400&q=80&fit=crop",
  },
  {
    id: 2,
    name: "Puligny-Montrachet 1er Cru",
    vintage: "2020",
    region: "Côte de Beaune, Burgundy",
    type: "white",
    price: 11800,
    score: "96 pts",
    notes: "Hazelnut, white peach, lemon curd, brioche. Tension between richness and freshness.",
    img:"https://img.freepik.com/premium-photo/bottle-riesling-with-glass-wine-white-glossy-background_1264082-128187.jpg",
    imgFallback: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=400&q=80&fit=crop",
  },
  {
    id: 3,
    name: "Sassicaia DOC",
    vintage: "2019",
    region: "Bolgheri, Tuscany",
    type: "red",
    price: 18400,
    score: "98 pts",
    notes: "Dark fruit, graphite, bay leaf, tobacco. The archetype of Super-Tuscan elegance.",
    img: "https://shop.halleckvineyard.com/cdn/shop/files/Halleck_Look3_HS_1000_NoVintage_HS_stands_for_Hillside_Pinot_Noir.jpg?v=1760202118",
    imgFallback: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop",
  },
  {
    id: 4,
    name: "Billecart-Salmon Blanc de Blancs",
    vintage: "NV",
    region: "Champagne",
    type: "sparkling",
    price: 7200,
    score: "94 pts",
    notes: "Green apple, chalk, lemon zest, croissant. Ultra-fine mousse, impeccably balanced.",
    img: "https://allthatiscool.com/wp-content/uploads/2025/06/penfolds-bin2-shiraz-mataro-2018-review-1024x696.jpg",
    imgFallback: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop",
  },
  {
    id: 5,
    name: "Domaine Tempier Bandol Rosé",
    vintage: "2022",
    region: "Bandol, Provence",
    type: "rose",
    price: 4800,
    score: "93 pts",
    notes: "Dried herbs, wild strawberry, garrigue. The benchmark Provençal rosé; structured and long.",
    img: "https://alpasion.com/wp-content/uploads/2024/09/Alpasion-Grand-Malbec-2021-Scores-92-Points-in-the-Guia-Descorchados-Wine-Guide.jpg",
    imgFallback: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop",
  },
  {
    id: 6,
    name: "Opus One",
    vintage: "2018",
    region: "Napa Valley, California",
    type: "red",
    price: 24900,
    score: "97 pts",
    notes: "Cassis, dark plum, mocha, violets. Ripe but focused; Napa power with Bordeaux precision.",
    img: "https://www.vinoclock.com.au/cdn/shop/files/coriole-sangiovese.png?v=1741313502 ",
    imgFallback: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop",
  },
  {
    id: 7,
    name: "Grüner Veltliner Smaragd",
    vintage: "2021",
    region: "Wachau, Austria",
    type: "white",
    price: 5200,
    score: "95 pts",
    notes: "White pepper, grapefruit, apricot, mineral. Energetic and food-friendly; a cellar essential.",
    img: " https://www.abelwine.com/cdn/shop/files/AbelChardSINGLEBOTTLENoVintage-nobackground.jpg?v=1764618203&width=1800",
    imgFallback: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop",
  },
  {
    id: 8,
    name: "Perrier-Jouët Belle Époque",
    vintage: "2014",
    region: "Épernay, Champagne",
    type: "sparkling",
    price: 12800,
    score: "96 pts",
    notes: "Jasmine, brioche, peach, chalk. Art Nouveau flacon; a special-occasion bottle without peer.",
    img: "https://www.pngplay.com/wp-content/uploads/14/Cattier-Brut-Antique-1er-Cru-PNG-Free-File-Download.png ",
    imgFallback: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop",
  },
];

// ---- TYPE → gradient map for card backgrounds ----
const typeGradient = {
  red:      "linear-gradient(160deg, #1a0810 0%, #2d0c16 40%, #1a0810 100%)",
  white:    "linear-gradient(160deg, #0f110a 0%, #1a1d0f 40%, #0f110a 100%)",
  rose:     "linear-gradient(160deg, #1a0812 0%, #2a0d1a 40%, #1a0812 100%)",
  sparkling:"linear-gradient(160deg, #090e1a 0%, #0f1528 40%, #090e1a 100%)",
};
const typeGlow = {
  red:      "rgba(120,20,40,0.45)",
  white:    "rgba(200,185,80,0.30)",
  rose:     "rgba(190,60,110,0.35)",
  sparkling:"rgba(80,120,220,0.35)",
};

// ---- STATE ----
let cart = [];
let cartCount = 0;
let activeFilter = "all";

// ---- DOM REFS ----
const wineGrid    = document.getElementById("wineGrid");
const cartCountEl = document.querySelector(".cart-count");
const cartToast   = document.getElementById("cartToast");

// ---- RENDER WINES ----
function renderWines(filter = "all") {
  const filtered = filter === "all" ? wines : wines.filter(w => w.type === filter);
  wineGrid.innerHTML = "";

  filtered.forEach((wine, i) => {
    const card = document.createElement("div");
    card.className = "wine-card";
    card.style.animationDelay = `${i * 0.07}s`;
    const bg = typeGradient[wine.type] || typeGradient.red;
    const glow = typeGlow[wine.type] || typeGlow.red;

    card.innerHTML = `
      <div class="wine-card-img-wrap" style="background:${bg}">
        <div class="wine-card-img-glow" style="background:radial-gradient(ellipse at 50% 90%, ${glow} 0%, transparent 65%)"></div>
        <span class="wine-type-badge badge-${wine.type}">${wine.type}</span>
        <img
          class="wine-card-img"
          src="${wine.img}"
          alt="${wine.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${wine.imgFallback}'"
        />
      </div>
      <div class="wine-card-body">
        <p class="wine-card-region">${wine.region}</p>
        <h3 class="wine-card-name">${wine.name}</h3>
        <p class="wine-card-vintage">${wine.vintage}</p>
        <p class="wine-card-notes">${wine.notes}</p>
        <div class="wine-card-footer">
          <div>
            <div class="wine-card-price">₹${wine.price.toLocaleString("en-IN")}</div>
            <div class="wine-card-score">${wine.score}</div>
          </div>
          <button class="wine-card-add" onclick="addToCart('${wine.name}', ${wine.price})" aria-label="Add ${wine.name} to cart">+</button>
        </div>
      </div>
    `;
    wineGrid.appendChild(card);
  });

  requestAnimationFrame(setupReveal);
}

// ---- FILTER ----
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    renderWines(activeFilter);
  });
});

// ---- ADD TO CART ----
function addToCart(name, price) {
  cartCount++;
  cartCountEl.textContent = cartCount;
  cart.push({ name, price });
  showToast(`Added: ${name}`);
  const cartBtn = document.querySelector(".nav-cart");
  cartBtn.style.transform = "scale(1.3)";
  setTimeout(() => { cartBtn.style.transform = ""; }, 200);
}

// ---- TOAST ----
let toastTimer;
function showToast(message) {
  cartToast.textContent = message;
  cartToast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    cartToast.classList.remove("show");
  }, 2800);
}

// ---- NAV SCROLL ----
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 60);
}, { passive: true });

// ---- HAMBURGER (mobile) ----
const hamburger = document.getElementById("hamburger");
hamburger.addEventListener("click", () => {
  const links = document.querySelector(".nav-links");
  const isOpen = links.style.display === "flex";
  links.style.display = isOpen ? "none" : "flex";
  links.style.position = "fixed";
  links.style.top = "64px";
  links.style.left = "0";
  links.style.right = "0";
  links.style.flexDirection = "column";
  links.style.background = "rgba(10,3,5,0.98)";
  links.style.padding = "2rem 5%";
  links.style.gap = "1.5rem";
  links.style.zIndex = "99";
  links.style.borderBottom = "1px solid rgba(201,150,42,0.15)";
});

// ---- NEWSLETTER ----
function subscribeNewsletter() {
  const emailInput = document.getElementById("emailInput");
  const msg = document.getElementById("subscribeMsg");
  const val = emailInput.value.trim();
  if (!val || !val.includes("@")) {
    msg.style.color = "#ff6b7a";
    msg.textContent = "Please enter a valid email.";
    return;
  }
  msg.style.color = "var(--gold)";
  msg.textContent = "You're on the list. Watch your inbox.";
  emailInput.value = "";
}

// ---- SCROLL REVEAL ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

function setupReveal() {
  document.querySelectorAll(".wine-card, .stat, .story-img, .featured-text").forEach(el => {
    if (el.style.opacity === "1") return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  renderWines();
  requestAnimationFrame(setupReveal);
});
/* =========================================================================
   STORE.JS — shared logic used across all pages
   ========================================================================= */

const STORAGE_KEY_PRODUCTS = "lume_admin_products";   // admin panel additions/edits live here
const STORAGE_KEY_DELETED  = "lume_deleted_ids";      // ids of default products the admin deleted

const CATEGORY_COLORS = {
  "Watches":   "#c9a24b",
  "Bags":      "#8f7a5c",
  "Fragrance": "#b98b6b",
  "Footwear":  "#6b7b8f",
};
function categoryColor(cat){ return CATEGORY_COLORS[cat] || "#c9a24b"; }

function formatPrice(n){
  return "Rs " + Number(n).toLocaleString("en-PK");
}

/* Merge default products (products.js) with anything the admin panel added/edited,
   and remove anything the admin explicitly deleted. */
function getAllProducts(){
  let adminProducts = [];
  let deletedIds = [];
  try{ adminProducts = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODUCTS)) || []; }catch(e){}
  try{ deletedIds = JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED)) || []; }catch(e){}

  const base = DEFAULT_PRODUCTS.filter(p => !deletedIds.includes(p.id));
  const merged = [...base];

  adminProducts.forEach(ap=>{
    const idx = merged.findIndex(p=>p.id===ap.id);
    if(idx>=0) merged[idx] = ap;      // edited an existing product
    else merged.push(ap);            // brand new product
  });
  return merged;
}

function getProductById(id){
  return getAllProducts().find(p => String(p.id) === String(id));
}

/* Builds either an <img> or a stylish gradient monogram placeholder */
function productMediaHTML(p){
  if(p.image){
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.parentElement.innerHTML=window.__placeholderFor(${JSON.stringify(p.name)},${JSON.stringify(p.category)})">`;
  }
  return placeholderMarkup(p.name, p.category);
}
function placeholderMarkup(name, category){
  const letter = (name||"?").trim().charAt(0).toUpperCase();
  const color = categoryColor(category);
  return `<div class="ph-media" style="--ph-color:${color}">
      <span class="ph-letter">${letter}</span>
      <span class="ph-cat">${category||""}</span>
    </div>`;
}
window.__placeholderFor = placeholderMarkup;

function starsHTML(rating){
  const full = Math.round(rating);
  let s = "";
  for(let i=1;i<=5;i++) s += i<=full ? "★" : "☆";
  return `<span class="stars" aria-label="${rating} out of 5">${s}</span>`;
}

function badgeHTML(badge){
  if(!badge) return "";
  return `<span class="badge badge-${badge.toLowerCase()}">${badge}</span>`;
}

/* ---- product card (used on home + shop grids) ---- */
function productCardHTML(p){
  return `
  <article class="product-card reveal" data-id="${p.id}">
    <a class="card-media" href="product.html?id=${p.id}">
      ${badgeHTML(p.badge)}
      ${productMediaHTML(p)}
    </a>
    <div class="card-body">
      <p class="card-cat">${p.category}</p>
      <a class="card-name" href="product.html?id=${p.id}">${p.name}</a>
      <div class="card-row">
        ${starsHTML(p.rating)}
        <span class="card-price">${formatPrice(p.price)}</span>
      </div>
      <button class="btn btn-outline btn-sm add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
    </div>
  </article>`;
}

function renderProductGrid(container, products){
  container.innerHTML = products.map(productCardHTML).join("");
  wireAddToCartButtons(container);
  observeReveals(container);
}

function wireAddToCartButtons(scope){
  (scope||document).querySelectorAll(".add-to-cart-btn").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.preventDefault();
      const id = btn.getAttribute("data-id");
      addToCart(id, 1);
      pulseButton(btn);
      showToast("Added to cart");
    });
  });
}

function pulseButton(btn){
  btn.classList.remove("pulse");
  void btn.offsetWidth; // restart animation
  btn.classList.add("pulse");
}

/* ---- toast ---- */
function showToast(msg){
  let toast = document.getElementById("lume-toast");
  if(!toast){
    toast = document.createElement("div");
    toast.id = "lume-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(()=> toast.classList.remove("show"), 2200);
}

/* ---- scroll reveal animation ---- */
function observeReveals(scope){
  const els = (scope||document).querySelectorAll(".reveal:not(.revealed)");
  if(!("IntersectionObserver" in window)){
    els.forEach(el=>el.classList.add("revealed"));
    return;
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("revealed");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el=>io.observe(el));
}

document.addEventListener("DOMContentLoaded", ()=>{
  observeReveals(document);
  updateCartCountBadge();
  document.body.classList.add("page-ready");
});

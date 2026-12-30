// ---------- PRODUCT CATALOG DATA (16 Realistic Products in ₹) ----------
const products = [
  {
    id: 1,
    name: "Slim Fit Oxford Cotton Shirt",
    category: "Men",
    price: 1299,
    mrp: 1999,
    rating: 4.6,
    reviews: 214,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#1e293b", "#ffffff", "#3b82f6"],
    description: "Breathable 100% combed cotton Oxford shirt tailored for a crisp, modern silhouette from boardroom to weekend."
  },
  {
    id: 2,
    name: "Urban Utility Bomber Jacket",
    category: "Men",
    price: 2899,
    mrp: 4499,
    rating: 4.8,
    reviews: 168,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["#111827", "#4d5d53", "#78350f"],
    description: "Structured water-resistant bomber jacket with ribbed cuffs, metallic zip pockets, and lightweight insulated lining."
  },
  {
    id: 3,
    name: "Tailored Charcoal Formal Blazer",
    category: "Men",
    price: 3999,
    mrp: 6499,
    rating: 4.7,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#334155", "#0f172a"],
    description: "Sharp single-breasted blazer crafted from a wrinkle-resistant wool blend for effortless evening and office styling."
  },
  {
    id: 4,
    name: "Essential Oversized Graphic Tee",
    category: "Men",
    price: 799,
    mrp: 1299,
    rating: 4.5,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#ffffff", "#0f172a", "#d97706"],
    description: "Heavyweight 240 GSM organic cotton jersey with a relaxed drop-shoulder fit for elevated everyday streetwear."
  },
  {
    id: 5,
    name: "Floral Satin Wrap Midi Dress",
    category: "Women",
    price: 2199,
    mrp: 3499,
    rating: 4.8,
    reviews: 278,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#be123c", "#f59e0b", "#0f172a"],
    description: "Fluid satin wrap dress featuring a flattering V-neckline, waist tie-belt, and soft sheen for brunches or soirées."
  },
  {
    id: 6,
    name: "Indo-Western Embroidered Kurta Set",
    category: "Women",
    price: 2499,
    mrp: 3999,
    rating: 4.9,
    reviews: 420,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#9f1239", "#d97706", "#065f46"],
    description: "Graceful festive-ready kurta paired with tapered trousers, accented with delicate zari embroidery."
  },
  {
    id: 7,
    name: "Ivory Structured Tweed Blazer",
    category: "Women",
    price: 3299,
    mrp: 4999,
    rating: 4.7,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L"],
    colors: ["#f5f5f4", "#0f172a"],
    description: "Chic double-breasted power blazer with gold-tone buttons, crafted to elevate both denim and tailored pants."
  },
  {
    id: 8,
    name: "Ribbed Knit Co-Ord Lounge Set",
    category: "Women",
    price: 1799,
    mrp: 2699,
    rating: 4.6,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#d6d3d1", "#78350f", "#1e293b"],
    description: "Soft stretch-knit top and wide-leg trouser set engineered for effortless comfort and modern minimalism."
  },
  {
    id: 9,
    name: "AeroStride Crimson Sneakers",
    category: "Footwear",
    price: 2799,
    mrp: 4299,
    rating: 4.8,
    reviews: 356,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["#dc2626", "#0f172a", "#ffffff"],
    description: "Lightweight mesh running sneakers with responsive cloud-foam cushioning and high-traction rubber outsoles."
  },
  {
    id: 10,
    name: "Classic White Leather Court Shoes",
    category: "Footwear",
    price: 2299,
    mrp: 3299,
    rating: 4.7,
    reviews: 287,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["#ffffff", "#e2e8f0"],
    description: "Minimalist low-top court sneakers in supple vegan leather that pair seamlessly with jeans, chinos, or dresses."
  },
  {
    id: 11,
    name: "Handcrafted Tan Chelsea Boots",
    category: "Footwear",
    price: 3699,
    mrp: 5499,
    rating: 4.9,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=700&q=80",
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["#92400e", "#1c1917"],
    description: "Timeless ankle boots featuring elastic side gussets, cushioned leather insoles, and durable stacked heels."
  },
  {
    id: 12,
    name: "Strappy Champagne Block Heels",
    category: "Footwear",
    price: 1999,
    mrp: 2999,
    rating: 4.5,
    reviews: 118,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80",
    sizes: ["UK 5", "UK 6", "UK 7", "UK 8"],
    colors: ["#d97706", "#0f172a"],
    description: "Elegant metallic block heels designed with padded footbeds for all-night celebration comfort."
  },
  {
    id: 13,
    name: "ChronoLux Steel Analog Watch",
    category: "Accessories",
    price: 3499,
    mrp: 5999,
    rating: 4.9,
    reviews: 263,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
    sizes: ["Free Size"],
    colors: ["#0f172a", "#d97706", "#64748b"],
    description: "Precision Japanese quartz movement housed in a brushed stainless steel case with scratch-resistant sapphire glass."
  },
  {
    id: 14,
    name: "Polarized Aviator Sunglasses",
    category: "Accessories",
    price: 1199,
    mrp: 1999,
    rating: 4.6,
    reviews: 194,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",
    sizes: ["Free Size"],
    colors: ["#d97706", "#0f172a"],
    description: "UV400 polarized lenses framed in ultra-light titanium alloy for crisp glare-free vision under the Indian sun."
  },
  {
    id: 15,
    name: "Structured Leather Tote Bag",
    category: "Accessories",
    price: 2599,
    mrp: 3999,
    rating: 4.8,
    reviews: 175,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
    sizes: ["Free Size"],
    colors: ["#78350f", "#0f172a", "#be123c"],
    description: "Spacious everyday tote crafted from pebbled faux leather with dedicated laptop sleeve and gold hardware."
  },
  {
    id: 16,
    name: "Minimalist Leather Strap Watch",
    category: "Accessories",
    price: 1899,
    mrp: 2999,
    rating: 4.7,
    reviews: 149,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80",
    sizes: ["Free Size"],
    colors: ["#78350f", "#0f172a"],
    description: "Sleek minimalist dial paired with a soft Italian-style leather strap — understated luxury for daily wear."
  }
];

// ---------- STATE & LOCAL STORAGE ----------
let cart = JSON.parse(localStorage.getItem('trendora_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('trendora_wishlist')) || [];
let activeCategory = 'All';
let searchQuery = '';
let sortBy = 'featured';
let appliedCoupon = null; // { code, type: 'percent' | 'flat', value }
let currentSlide = 0;
let slideInterval;

// Quick view selection state
let qvSelectedSize = '';
let qvSelectedColor = '';
let qvQuantity = 1;

// Format INR currency
const formatINR = (num) => '₹' + Math.round(num).toLocaleString('en-IN');

// Save state
function saveState() {
  localStorage.setItem('trendora_cart', JSON.stringify(cart));
  localStorage.setItem('trendora_wishlist', JSON.stringify(wishlist));
}

// ---------- HERO CAROUSEL ----------
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
  dots.forEach((d, i) => {
    if (i === currentSlide) {
      d.classList.remove('w-2.5', 'bg-white/50');
      d.classList.add('w-8', 'bg-amber-400');
    } else {
      d.classList.add('w-2.5', 'bg-white/50');
      d.classList.remove('w-8', 'bg-amber-400');
    }
  });
}

function nextSlide() { showSlide(currentSlide + 1); resetSlideTimer(); }
function prevSlide() { showSlide(currentSlide - 1); resetSlideTimer(); }
function goToSlide(i) { showSlide(i); resetSlideTimer(); }

function resetSlideTimer() {
  clearInterval(slideInterval);
  slideInterval = setInterval(() => showSlide(currentSlide + 1), 5500);
}

// ---------- RENDER PRODUCTS ----------
function renderProducts() {
  const grid = document.getElementById('product-grid');
  const empty = document.getElementById('empty-state');
  const countEl = document.getElementById('product-count');

  let filtered = products.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  countEl.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = filtered.map(p => {
    const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
    const isWished = wishlist.includes(p.id);
    return `
      <div class="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition duration-300 flex flex-col">
        <div class="relative aspect-[4/5] bg-slate-100 overflow-hidden cursor-pointer" onclick="openQuickView(${p.id})">
          <img
            src="${p.image}"
            onerror="this.onerror=null;this.src='https://placehold.co/600x750/e2e8f0/0f172a?text=${encodeURIComponent(p.name)}';"
            alt="${p.name}"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <!-- Discount Badge -->
          <span class="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            ${discount}% OFF
          </span>
          <!-- Wishlist Button -->
          <button
            onclick="event.stopPropagation(); toggleWishlist(${p.id})"
            aria-label="Toggle Wishlist"
            class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition cursor-pointer ${isWished ? 'text-rose-500' : 'text-slate-600 hover:text-rose-500'}"
          >
            <i class="fa-${isWished ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <!-- Quick View Overlay -->
          <div class="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300">
            <button onclick="event.stopPropagation(); openQuickView(${p.id})" class="w-full py-2.5 rounded-xl bg-white/95 backdrop-blur-xs text-brand-dark font-semibold text-xs shadow-lg hover:bg-brand-dark hover:text-white transition cursor-pointer">
              <i class="fa-regular fa-eye mr-1.5"></i>Quick View
            </button>
          </div>
        </div>

        <div class="p-4 flex flex-col flex-1">
          <div class="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span class="font-medium uppercase tracking-wider text-amber-600">${p.category}</span>
            <span class="flex items-center gap-1 font-semibold text-slate-700">
              <i class="fa-solid fa-star text-amber-400 text-[11px]"></i> ${p.rating}
            </span>
          </div>
          <h3 onclick="openQuickView(${p.id})" class="font-semibold text-slate-900 text-sm sm:text-base line-clamp-1 cursor-pointer hover:text-amber-600 transition">${p.name}</h3>

          <!-- Color Swatches -->
          <div class="flex items-center gap-1.5 mt-2">
            ${p.colors.map(c => `<span class="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-inner" style="background-color:${c}"></span>`).join('')}
            <span class="text-[11px] text-slate-400 ml-1">${p.sizes.length > 1 ? p.sizes[0] + '–' + p.sizes[p.sizes.length - 1] : p.sizes[0]}</span>
          </div>

          <div class="mt-auto pt-3 flex items-center justify-between gap-2">
            <div>
              <span class="font-bold text-base sm:text-lg text-brand-dark">${formatINR(p.price)}</span>
              <span class="text-xs text-slate-400 line-through ml-1.5">${formatINR(p.mrp)}</span>
            </div>
            <button
              onclick="addToCart(${p.id}, '${p.sizes[0]}', '${p.colors[0]}', 1)"
              aria-label="Add to Cart"
              class="px-3.5 py-2 rounded-xl bg-brand-dark hover:bg-amber-600 text-white text-xs font-semibold transition cursor-pointer shrink-0"
            >
              <i class="fa-solid fa-plus mr-1"></i>Add
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ---------- CATEGORY & SEARCH ----------
function filterAndScroll(cat) {
  activeCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(btn => {
    const isActive = btn.dataset.cat === cat;
    btn.classList.toggle('bg-brand-dark', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('font-semibold', isActive);
    btn.classList.toggle('bg-slate-100', !isActive);
    btn.classList.toggle('text-slate-700', !isActive);
  });
  renderProducts();
  document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetFilters() {
  searchQuery = '';
  sortBy = 'featured';
  document.getElementById('desktop-search').value = '';
  document.getElementById('mobile-search').value = '';
  document.getElementById('sort-select').value = 'featured';
  filterAndScroll('All');
}

document.querySelectorAll('.cat-tab').forEach(btn => {
  btn.addEventListener('click', () => filterAndScroll(btn.dataset.cat));
});

document.getElementById('sort-select').addEventListener('change', (e) => {
  sortBy = e.target.value;
  renderProducts();
});

const handleSearch = (val) => {
  searchQuery = val.trim();
  document.getElementById('desktop-search').value = val;
  document.getElementById('mobile-search').value = val;
  renderProducts();
};
document.getElementById('desktop-search').addEventListener('input', (e) => handleSearch(e.target.value));
document.getElementById('mobile-search').addEventListener('input', (e) => handleSearch(e.target.value));

// ---------- QUICK VIEW MODAL ----------
function openQuickView(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  qvSelectedSize = p.sizes[0];
  qvSelectedColor = p.colors[0];
  qvQuantity = 1;
  const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const isWished = wishlist.includes(p.id);

  document.getElementById('quickview-content').innerHTML = `
    <div class="bg-slate-100 aspect-[4/5] md:aspect-auto md:h-full overflow-hidden">
      <img src="${p.image}" onerror="this.onerror=null;this.src='https://placehold.co/600x750/e2e8f0/0f172a?text=${encodeURIComponent(p.name)}';" alt="${p.name}" class="w-full h-full object-cover" />
    </div>
    <div class="p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 mb-2">
          <span>${p.category}</span>
          <span class="text-slate-300">•</span>
          <span class="text-slate-600 flex items-center gap-1"><i class="fa-solid fa-star text-amber-400"></i> ${p.rating} (${p.reviews} reviews)</span>
        </div>
        <h3 class="font-serif text-2xl sm:text-3xl font-bold text-brand-dark">${p.name}</h3>

        <div class="flex items-baseline gap-3 mt-3">
          <span class="text-2xl font-bold text-brand-dark">${formatINR(p.price)}</span>
          <span class="text-sm text-slate-400 line-through">${formatINR(p.mrp)}</span>
          <span class="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">${discount}% OFF</span>
        </div>
        <p class="text-xs text-emerald-600 font-medium mt-1">Inclusive of all taxes • Ready to ship</p>

        <p class="text-sm text-slate-600 leading-relaxed mt-4">${p.description}</p>

        <!-- Size Selector -->
        <div class="mt-5">
          <p class="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Select Size</p>
          <div class="flex flex-wrap gap-2">
            ${p.sizes.map((s, idx) => `
              <button onclick="selectQvSize(this, '${s}')" class="qv-size-btn px-4 py-2 rounded-xl text-sm font-semibold border transition cursor-pointer ${idx === 0 ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-slate-700 border-slate-200 hover:border-brand-dark'}">
                ${s}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Color Selector -->
        <div class="mt-5">
          <p class="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Select Color</p>
          <div class="flex items-center gap-2.5">
            ${p.colors.map((c, idx) => `
              <button onclick="selectQvColor(this, '${c}')" class="qv-color-btn w-8 h-8 rounded-full border-2 transition cursor-pointer ${idx === 0 ? 'border-amber-500 scale-110' : 'border-slate-200'}" style="background-color:${c}"></button>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Qty & Action Buttons -->
      <div class="mt-7 pt-5 border-t border-slate-100 space-y-3">
        <div class="flex items-center gap-3">
          <div class="flex items-center border border-slate-200 rounded-full overflow-hidden">
            <button onclick="changeQvQty(-1)" class="w-10 h-10 hover:bg-slate-100 text-slate-700 font-bold cursor-pointer">-</button>
            <span id="qv-qty" class="w-8 text-center text-sm font-bold">1</span>
            <button onclick="changeQvQty(1)" class="w-10 h-10 hover:bg-slate-100 text-slate-700 font-bold cursor-pointer">+</button>
          </div>
          <button onclick="addToCart(${p.id}, qvSelectedSize, qvSelectedColor, qvQuantity); closeQuickView();" class="flex-1 py-3 rounded-full bg-brand-dark hover:bg-amber-600 text-white font-semibold text-sm shadow-md transition cursor-pointer">
            <i class="fa-solid fa-bag-shopping mr-2"></i>Add to Cart
          </button>
        </div>
        <button onclick="toggleWishlist(${p.id}); openQuickView(${p.id});" class="w-full py-2.5 rounded-full border border-slate-200 hover:border-rose-400 text-sm font-semibold transition cursor-pointer ${isWished ? 'text-rose-600 bg-rose-50 border-rose-200' : 'text-slate-700'}">
          <i class="fa-${isWished ? 'solid' : 'regular'} fa-heart mr-1.5"></i>${isWished ? 'Saved in Wishlist' : 'Add to Wishlist'}
        </button>
      </div>
    </div>
  `;

  const modal = document.getElementById('quickview-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function selectQvSize(btn, size) {
  qvSelectedSize = size;
  document.querySelectorAll('.qv-size-btn').forEach(b => {
    b.classList.remove('bg-brand-dark', 'text-white', 'border-brand-dark');
    b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
  });
  btn.classList.add('bg-brand-dark', 'text-white', 'border-brand-dark');
  btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
}

function selectQvColor(btn, color) {
  qvSelectedColor = color;
  document.querySelectorAll('.qv-color-btn').forEach(b => {
    b.classList.remove('border-amber-500', 'scale-110');
    b.classList.add('border-slate-200');
  });
  btn.classList.add('border-amber-500', 'scale-110');
  btn.classList.remove('border-slate-200');
}

function changeQvQty(delta) {
  qvQuantity = Math.max(1, qvQuantity + delta);
  document.getElementById('qv-qty').textContent = qvQuantity;
}

// ---------- WISHLIST ----------
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  const p = products.find(x => x.id === id);
  if (idx === -1) {
    wishlist.push(id);
    showToast(`Saved "${p.name}" to Wishlist`, 'rose');
  } else {
    wishlist.splice(idx, 1);
    showToast(`Removed from Wishlist`, 'slate');
  }
  saveState();
  updateBadges();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const container = document.getElementById('wishlist-items');
  document.getElementById('wishlist-drawer-count').textContent = wishlist.length;
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 text-slate-400">
        <i class="fa-regular fa-heart text-4xl mb-3"></i>
        <p class="font-semibold text-slate-700">Your wishlist is empty</p>
        <p class="text-xs mt-1">Tap the heart icon on any product to save it here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = wishlist.map(id => {
    const p = products.find(x => x.id === id);
    if (!p) return '';
    return `
      <div class="flex gap-3 p-3 rounded-2xl border border-slate-200/80 bg-white">
        <img src="${p.image}" alt="${p.name}" class="w-20 h-24 object-cover rounded-xl bg-slate-100 shrink-0" />
        <div class="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <h4 class="font-semibold text-sm text-slate-900 truncate">${p.name}</h4>
            <p class="text-xs text-slate-500">${p.category}</p>
            <p class="font-bold text-sm text-brand-dark mt-1">${formatINR(p.price)} <span class="text-xs text-slate-400 line-through font-normal">${formatINR(p.mrp)}</span></p>
          </div>
          <div class="flex items-center gap-2 mt-2">
            <button onclick="addToCart(${p.id}, '${p.sizes[0]}', '${p.colors[0]}', 1); toggleWishlist(${p.id});" class="flex-1 py-1.5 rounded-lg bg-brand-dark hover:bg-amber-600 text-white text-xs font-semibold transition cursor-pointer">
              Move to Cart
            </button>
            <button onclick="toggleWishlist(${p.id})" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition cursor-pointer" aria-label="Remove">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openWishlist() {
  renderWishlist();
  document.getElementById('wishlist-overlay').classList.remove('hidden');
  document.getElementById('wishlist-drawer').classList.remove('translate-x-full');
}
function closeWishlist() {
  document.getElementById('wishlist-overlay').classList.add('hidden');
  document.getElementById('wishlist-drawer').classList.add('translate-x-full');
}

// ---------- SHOPPING CART ----------
function addToCart(id, size, color, qty = 1) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(item => item.id === id && item.size === size && item.color === color);
  if (existing) existing.qty += qty;
  else cart.push({ id, size, color, qty });
  saveState();
  updateBadges();
  renderCart();
  showToast(`Added "${p.name}" to bag`, 'success');
}

function updateCartQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveState();
  updateBadges();
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveState();
  updateBadges();
  renderCart();
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const p = products.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percent') discount = (subtotal * appliedCoupon.value) / 100;
    else discount = Math.min(appliedCoupon.value, subtotal);
  }
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= 1499 ? 0 : 99);
  const total = afterDiscount + shipping;
  return { subtotal, discount, shipping, total };
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  const progressBox = document.getElementById('shipping-progress-box');
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-drawer-count').textContent = totalItems;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 text-slate-400">
        <i class="fa-solid fa-bag-shopping text-4xl mb-3"></i>
        <p class="font-semibold text-slate-700">Your shopping bag is empty</p>
        <p class="text-xs mt-1 mb-5">Looks like you haven't added anything yet.</p>
        <button onclick="closeCart(); filterAndScroll('All');" class="px-6 py-2.5 rounded-full bg-brand-dark text-white text-xs font-semibold hover:bg-amber-600 transition cursor-pointer">
          Start Shopping
        </button>
      </div>
    `;
    footer.classList.add('hidden');
    progressBox.classList.add('hidden');
    return;
  }

  footer.classList.remove('hidden');
  progressBox.classList.remove('hidden');

  container.innerHTML = cart.map((item, idx) => {
    const p = products.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="flex gap-3 p-3 rounded-2xl border border-slate-200/80 bg-white">
        <img src="${p.image}" alt="${p.name}" class="w-20 h-24 object-cover rounded-xl bg-slate-100 shrink-0" />
        <div class="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h4 class="font-semibold text-sm text-slate-900 truncate">${p.name}</h4>
              <button onclick="removeFromCart(${idx})" class="text-slate-400 hover:text-rose-500 cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span>Size: ${item.size}</span>
              <span>•</span>
              <span class="inline-block w-3 h-3 rounded-full border border-slate-300" style="background-color:${item.color}"></span>
            </div>
          </div>
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center border border-slate-200 rounded-lg overflow-hidden">
              <button onclick="updateCartQty(${idx}, -1)" class="w-7 h-7 hover:bg-slate-100 font-bold text-xs cursor-pointer">-</button>
              <span class="w-7 text-center text-xs font-bold">${item.qty}</span>
              <button onclick="updateCartQty(${idx}, 1)" class="w-7 h-7 hover:bg-slate-100 font-bold text-xs cursor-pointer">+</button>
            </div>
            <span class="font-bold text-sm text-brand-dark">${formatINR(p.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const { subtotal, discount, shipping, total } = calculateTotals();
  document.getElementById('cart-subtotal').textContent = formatINR(subtotal);
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : formatINR(shipping);
  document.getElementById('cart-total').textContent = formatINR(total);

  const discountRow = document.getElementById('cart-discount-row');
  if (discount > 0 && appliedCoupon) {
    discountRow.classList.remove('hidden');
    document.getElementById('applied-coupon-label').textContent = `(${appliedCoupon.code})`;
    document.getElementById('cart-discount').textContent = '-' + formatINR(discount);
  } else {
    discountRow.classList.add('hidden');
  }

  // Free shipping bar
  const pct = Math.min(100, ((subtotal - discount) / 1499) * 100);
  document.getElementById('shipping-progress-bar').style.width = pct + '%';
  document.getElementById('shipping-progress-text').innerHTML = shipping === 0
    ? `<i class="fa-solid fa-circle-check text-emerald-600 mr-1"></i> Yay! You unlocked <strong>FREE Express Shipping</strong>`
    : `Add <strong>${formatINR(1499 - (subtotal - discount))}</strong> more for <strong>FREE Shipping</strong>`;
}

function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const fb = document.getElementById('coupon-feedback');
  fb.classList.remove('hidden', 'text-emerald-600', 'text-rose-600');

  if (code === 'SAVE10') {
    appliedCoupon = { code: 'SAVE10', type: 'percent', value: 10 };
    fb.textContent = 'Coupon SAVE10 applied! You saved 10%.';
    fb.classList.add('text-emerald-600');
    showToast('10% discount applied!', 'success');
  } else if (code === 'WELCOME200') {
    appliedCoupon = { code: 'WELCOME200', type: 'flat', value: 200 };
    fb.textContent = 'Coupon WELCOME200 applied! Flat ₹200 off.';
    fb.classList.add('text-emerald-600');
    showToast('₹200 discount applied!', 'success');
  } else {
    appliedCoupon = null;
    fb.textContent = 'Invalid code. Try SAVE10 or WELCOME200.';
    fb.classList.add('text-rose-600');
  }
  renderCart();
}

function copyCoupon(code) {
  const temp = document.createElement('textarea');
  temp.value = code;
  document.body.appendChild(temp);
  temp.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(temp);
  showToast(`Coupon "${code}" copied! Apply it in your cart.`, 'success');
}

function openCart() {
  renderCart();
  document.getElementById('cart-overlay').classList.remove('hidden');
  document.getElementById('cart-drawer').classList.remove('translate-x-full');
}
function closeCart() {
  document.getElementById('cart-overlay').classList.add('hidden');
  document.getElementById('cart-drawer').classList.add('translate-x-full');
}

// ---------- CHECKOUT ----------
function openCheckout() {
  if (cart.length === 0) return;
  closeCart();
  const { total } = calculateTotals();
  document.getElementById('checkout-total').textContent = formatINR(total);
  document.getElementById('checkout-form').classList.remove('hidden');
  document.getElementById('order-confirmation').classList.add('hidden');
  const modal = document.getElementById('checkout-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCheckout() {
  const modal = document.getElementById('checkout-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function submitOrder(e) {
  e.preventDefault();
  const { total } = calculateTotals();
  const name = document.getElementById('cust-name').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const orderId = 'TRD-' + Math.floor(100000 + Math.random() * 900000);

  const eta = new Date();
  eta.setDate(eta.getDate() + 4);
  const etaStr = eta.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

  document.getElementById('confirm-order-id').textContent = orderId;
  document.getElementById('confirm-name').textContent = name;
  document.getElementById('confirm-payment').textContent = payment;
  document.getElementById('confirm-delivery').textContent = etaStr;
  document.getElementById('confirm-total').textContent = formatINR(total);

  document.getElementById('checkout-form').classList.add('hidden');
  document.getElementById('order-confirmation').classList.remove('hidden');

  cart = [];
  appliedCoupon = null;
  saveState();
  updateBadges();
  renderCart();
  showToast('Order placed successfully! 🎉', 'success');
}

function finishOrder() {
  document.getElementById('checkout-form').reset();
  closeCheckout();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- MOBILE MENU ----------
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-menu-overlay').classList.remove('hidden');
  document.getElementById('mobile-menu-drawer').classList.remove('-translate-x-full');
});
function closeMobileMenu() {
  document.getElementById('mobile-menu-overlay').classList.add('hidden');
  document.getElementById('mobile-menu-drawer').classList.add('-translate-x-full');
}

// ---------- BADGES & TOASTS ----------
function updateBadges() {
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-badge').textContent = cartCount;

  const wishBadge = document.getElementById('wishlist-badge');
  wishBadge.textContent = wishlist.length;
  wishBadge.classList.toggle('hidden', wishlist.length === 0);
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const colors = {
    success: 'bg-brand-dark text-white border-amber-500',
    rose: 'bg-rose-600 text-white border-rose-400',
    slate: 'bg-slate-800 text-white border-slate-600'
  };
  const icon = type === 'rose' ? 'fa-heart' : (type === 'slate' ? 'fa-circle-info' : 'fa-circle-check text-amber-400');
  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border-l-4 shadow-xl text-sm font-medium transform translate-y-4 opacity-0 transition-all duration-300 ${colors[type]}`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });
  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

function handleNewsletter(e) {
  e.preventDefault();
  document.getElementById('newsletter-email').value = '';
  showToast('Subscribed! Welcome to TRENDORA.', 'success');
}

// ---------- INIT ----------
window.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  renderProducts();
  resetSlideTimer();
});

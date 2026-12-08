const PRODUCTS = [
  {
    id: 'vit-d3',
    name: 'Aurelia Vitamin D3 + K2',
    fullName: 'Aurelia Vitamin D3 (2000 IU) + K2 MK-7',
    subtitle: 'Bottle of 60 Softgels • Bone & Immunity',
    catalogSub: '60 Softgels • Delivery in 30 mins',
    category: 'Vitamins & Immunity',
    rxRequired: false,
    badgeLeft: 'OTC • No Rx',
    badgeRight: '15% OFF',
    price: 499,
    mrp: 589,
    image: 'assets/images/prod-vitamin-d3.jpg',
    packs: [
      { label: '60 Softgels (₹499)', price: 499, mrp: 589 },
      { label: '120 Softgels (₹899)', price: 899, mrp: 1099 }
    ],
    uses: 'Take 1 softgel daily with a meal containing healthy fats for optimal absorption. Vitamin K2 (MK-7) directs calcium into bones rather than soft tissues.',
    dosage: '1 softgel once daily after breakfast or lunch, or as directed by your physician.',
    safety: 'Consult a licensed Aurelia pharmacist or your physician if taking blood thinners such as warfarin. Store in a cool, dry place.'
  },
  {
    id: 'bp-monitor',
    name: 'Smart BP Monitor Pro',
    fullName: 'Smart BP Monitor Pro — Upper-Arm Digital',
    subtitle: 'Upper-Arm Cuff • 120-Reading Memory',
    catalogSub: 'Upper-Arm Digital • 2 Yr Warranty',
    category: 'Medical Devices',
    rxRequired: false,
    badgeLeft: 'Medical Device',
    badgeRight: '2 Yr Warranty',
    price: 1899,
    mrp: 2299,
    image: 'assets/images/prod-bp-monitor.jpg',
    packs: [
      { label: 'Standard Cuff (₹1,899)', price: 1899, mrp: 2299 },
      { label: 'Wide-Range Cuff (₹2,199)', price: 2199, mrp: 2599 }
    ],
    uses: 'Clinically validated oscillometric blood pressure monitor with irregular heartbeat detection and dual-user 120-reading memory.',
    dosage: 'Rest 5 minutes before measuring. Wrap cuff snugly 2 cm above the elbow crease at heart level.',
    safety: 'Do not use on an injured arm or during IV infusion. Includes 2-year manufacturer warranty.'
  },
  {
    id: 'glucocheck',
    name: 'GlucoCheck Rapid Kit',
    fullName: 'GlucoCheck Rapid Blood Glucose Monitoring Kit',
    subtitle: '5-Sec Result • Lancet & Carry Case',
    catalogSub: 'Meter + 25 Test Strips',
    category: 'Diabetes & Cardiac',
    rxRequired: false,
    badgeLeft: 'Diabetes Care',
    badgeRight: '25 Strips Incl.',
    price: 1149,
    mrp: 1399,
    image: 'assets/images/prod-glucocheck.jpg',
    packs: [
      { label: 'Meter + 25 Strips (₹1,149)', price: 1149, mrp: 1399 },
      { label: 'Meter + 50 Strips (₹1,499)', price: 1499, mrp: 1799 }
    ],
    uses: 'Fast, accurate blood glucose testing in 5 seconds with a tiny 0.5 µL blood sample. Ideal for daily diabetes management.',
    dosage: 'Wash hands with warm water, insert test strip, prick side of fingertip, and apply blood drop.',
    safety: 'For single-patient use only. Never reuse lancets. Keep test strips tightly capped.'
  },
  {
    id: 'first-aid',
    name: 'Home First-Aid Essentials',
    fullName: 'Complete Home First-Aid Essentials Box',
    subtitle: 'Sterile Gauze, Antiseptic & Thermometer',
    catalogSub: '48-Piece Sterile Medical Box',
    category: 'First Aid & Wound Care',
    rxRequired: false,
    badgeLeft: 'OTC • No Rx',
    badgeRight: '48-Piece Set',
    price: 799,
    mrp: 950,
    image: 'assets/images/prod-first-aid.jpg',
    packs: [
      { label: '48-Piece Home Box (₹799)', price: 799, mrp: 950 },
      { label: '96-Piece Family Kit (₹1,399)', price: 1399, mrp: 1650 }
    ],
    uses: 'Comprehensive 48-piece sterile first-aid kit for cuts, scrapes, minor burns, and home emergency care.',
    dosage: 'Clean wound with antiseptic spray before applying sterile gauze or adhesive bandage.',
    safety: 'For external use only. Seek medical attention for deep wounds or severe burns.'
  },
  {
    id: 'metformin',
    name: 'Metformin XR 500mg',
    fullName: 'Metformin Hydrochloride Extended-Release 500mg',
    subtitle: 'Strip of 30 Extended-Release Tablets',
    catalogSub: 'Strip of 30 Extended-Release Tablets',
    category: 'Diabetes & Cardiac',
    rxRequired: true,
    badgeLeft: 'Rx Required',
    badgeRight: 'In Stock',
    price: 185,
    mrp: 210,
    image: 'assets/images/prod-metformin.png',
    packs: [
      { label: 'Strip of 30 Tablets (₹185)', price: 185, mrp: 210 },
      { label: 'Pack of 60 Tablets (₹350)', price: 350, mrp: 400 }
    ],
    uses: 'First-line oral medication used to control high blood sugar in patients with type 2 diabetes mellitus.',
    dosage: 'Swallow whole with evening meal. Do not crush or chew extended-release tablets.',
    safety: 'Valid doctor prescription (Rx) required. Inform your doctor if you have kidney or liver conditions.'
  },
  {
    id: 'electrolyte',
    name: 'Electrolyte Hydration Plus',
    fullName: 'Electrolyte Hydration Plus — WHO-ORS Formula',
    subtitle: 'Box of 10 ORS Recovery Sachets',
    catalogSub: 'Box of 10 ORS Recovery Sachets',
    category: 'Vitamins & Immunity',
    rxRequired: false,
    badgeLeft: 'OTC • In Stock',
    badgeRight: '10 Sachets',
    price: 240,
    mrp: 280,
    image: 'assets/images/prod-electrolyte.jpg',
    packs: [
      { label: 'Box of 10 Sachets (₹240)', price: 240, mrp: 280 },
      { label: 'Box of 20 Sachets (₹450)', price: 450, mrp: 540 }
    ],
    uses: 'Rapidly restores fluids and essential electrolytes lost due to dehydration, heat, or recovery.',
    dosage: 'Dissolve 1 sachet in 200 ml of clean drinking water. Consume within 24 hours.',
    safety: 'Safe for adults and children. Do not boil the solution after mixing.'
  }
];

const CATEGORIES = [
  { name: 'Rx Medicines', filterRx: 'rx', img: 'assets/images/cat-rx.png', isRed: false },
  { name: 'Vitamins', filterCat: 'Vitamins & Immunity', img: 'assets/images/cat-vitamins.png', isRed: false },
  { name: 'Diabetes Care', filterCat: 'Diabetes & Cardiac', img: 'assets/images/cat-diabetes.png', isRed: false },
  { name: 'Health Devices', filterCat: 'Medical Devices', img: 'assets/images/cat-devices.png', isRed: false },
  { name: 'First Aid', filterCat: 'First Aid & Wound Care', img: 'assets/images/cat-firstaid.png', isRed: true },
  { name: 'Baby & Mom', filterCat: 'Vitamins & Immunity', img: 'assets/images/cat-baby.png', isRed: false }
];

const HERO_SLIDES = [
  {
    image: 'assets/images/hero-pharmacy.jpg',
    title: '30-Minute Express Medicine Delivery',
    desc: 'Instant pharmacist verification & cold-chain dispatch.'
  },
  {
    image: 'assets/images/prod-bp-monitor.jpg',
    title: 'Clinical Home Diagnostics • Up to 20% Off',
    desc: 'Smart BP Monitors & GlucoCheck kits with 2-year warranty.'
  },
  {
    image: 'assets/images/prod-vitamin-d3.jpg',
    title: 'Daily Immunity & Wellness Essentials',
    desc: 'Doctor-recommended Vitamin D3 + K2 starting at ₹499.'
  }
];

const state = {
  page: 'home',
  heroSlideIdx: 0,
  selectedProductId: 'vit-d3',
  selectedPackIdx: 0,
  activeDetailTab: 'uses',
  searchQuery: '',
  sortBy: 'popular',
  filterRx: { otc: true, rx: true },
  filterCategories: [],
  cart: [
    { productId: 'vit-d3', qty: 1 },
    { productId: 'metformin', qty: 1 }
  ],
  rxUploadedName: '',
  refills: [
    { id: 'metformin', name: 'Metformin XR 500mg', schedule: '30 Tablets • Every 30 days', nextDate: 'Jan 6, 2027', image: 'assets/images/prod-metformin.png' },
    { id: 'vit-d3', name: 'Aurelia Vitamin D3 + K2', schedule: '60 Softgels • Every 60 days', nextDate: 'Feb 5, 2027', image: 'assets/images/prod-vitamin-d3.jpg' }
  ]
};

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function updateCartBadge() {
  const total = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('header-cart-count');
  if (badge) badge.textContent = total;
}

function addToCart(productId) {
  const existing = state.cart.find((c) => c.productId === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, qty: 1 });
  }
  updateCartBadge();
  const prod = PRODUCTS.find((p) => p.id === productId);
  showToast(`${prod ? prod.name : 'Item'} added to cart`);
}

function navigateTo(page, opts = {}) {
  state.page = page;
  if (opts.productId) {
    state.selectedProductId = opts.productId;
    state.selectedPackIdx = 0;
    state.activeDetailTab = 'uses';
  }
  if (opts.filterCat) {
    state.filterCategories = [opts.filterCat];
  }
  if (opts.search !== undefined) {
    state.searchQuery = opts.search;
  }
  updateNavActiveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavActiveState() {
  document.querySelectorAll('.main-nav .nav-link').forEach((el) => {
    const target = el.getAttribute('data-nav');
    el.classList.toggle('active', target === state.page && !el.getAttribute('data-filter-cat'));
  });
  document.querySelectorAll('.mobile-bottom-nav .mobile-nav-btn').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-nav') === state.page);
  });
}

function renderHome() {
  const trending = PRODUCTS.slice(0, 4);
  return `
    <section class="hero-section">
      <div class="container hero-grid">
        <div>
          <span class="badge-mint">
            <img src="assets/images/ui-check.png" alt="Verified" class="ui-img-xs" />
            Licensed Pharmacy • Cold-Chain Verified
          </span>
          <h1 class="hero-title">Your trusted medical store, delivered in 30 mins.</h1>
          <p class="hero-subtitle">
            Order authentic prescription medicines, daily health essentials, and clinical devices with instant pharmacist verification and transparent pricing.
          </p>

          <form class="hero-search-box" id="hero-search-form">
            <img src="assets/images/ui-search.png" alt="Search" class="ui-img-sm" />
            <input type="text" id="hero-search-input" placeholder="Search medicines, health supplements, or devices..." value="${state.searchQuery}" />
            <button type="submit" class="btn-primary-dark">Search Medicines</button>
          </form>

          <div class="hero-rx-card">
            <div class="hero-rx-left">
              <div class="rx-icon-box">
                <img src="assets/images/ui-rx.png" alt="Rx" class="ui-img-md" />
              </div>
              <div>
                <div class="hero-rx-title">Have a doctor's prescription?</div>
                <div class="hero-rx-sub">Upload Rx and our pharmacist will prepare your cart in 5 mins.</div>
              </div>
            </div>
            <button type="button" class="btn-teal" data-nav="cart">Upload Rx</button>
          </div>
        </div>

        <div class="hero-image-wrap" id="hero-slider">
          <div class="hero-slider-track" id="hero-slider-track" style="transform: translateX(-${state.heroSlideIdx * 100}%);">
            ${HERO_SLIDES.map((s) => `
              <div class="hero-slide">
                <img src="${s.image}" alt="${s.title}" />
                <div class="hero-slide-caption">
                  <h4>${s.title}</h4>
                  <p>${s.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
          <button type="button" class="slider-btn prev" id="slider-prev" aria-label="Previous slide">&lsaquo;</button>
          <button type="button" class="slider-btn next" id="slider-next" aria-label="Next slide">&rsaquo;</button>
          <div class="slider-dots">
            ${HERO_SLIDES.map((_, idx) => `
              <button type="button" class="slider-dot ${idx === state.heroSlideIdx ? 'active' : ''}" data-slide-dot="${idx}" aria-label="Slide ${idx + 1}"></button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Shop by Health Category</h2>
            <p class="section-sub">Curated essentials across prescription care, chronic management, and home diagnostics.</p>
          </div>
          <a href="#catalog" class="section-link" data-nav="catalog">Browse all categories</a>
        </div>

        <div class="category-grid">
          ${CATEGORIES.map((cat) => `
            <button type="button" class="category-card" data-cat="${cat.filterCat || ''}" data-rx="${cat.filterRx || ''}">
              <div class="category-img-circle ${cat.isRed ? 'red' : ''}">
                <img src="${cat.img}" alt="${cat.name}" class="ui-img-lg" />
              </div>
              <span class="category-name">${cat.name}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 8px;">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Trending Medicines &amp; Devices</h2>
            <p class="section-sub">Doctor-recommended essentials ready for 30-minute express dispatch.</p>
          </div>
          <a href="#catalog" class="section-link" data-nav="catalog">View full catalog &rarr;</a>
        </div>

        <div class="product-grid-4">
          ${trending.map((p) => renderProductCard(p, true)).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderProductCard(p, showFullBtn = false) {
  return `
    <article class="product-card">
      <div>
        <div class="product-thumb" data-open-product="${p.id}">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="product-meta-row">
          <span class="${p.rxRequired ? 'badge-rx' : 'badge-mint'}">${p.badgeLeft}</span>
          <span class="product-tag-right">${p.badgeRight}</span>
        </div>
        <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
        <p class="product-desc">${showFullBtn ? p.subtitle : p.catalogSub}</p>
      </div>
      <div class="product-footer">
        <span class="product-price">${formatINR(p.price)}</span>
        <button type="button" class="btn-primary-dark" data-add-cart="${p.id}">
          ${showFullBtn ? 'Add to Cart' : 'Add'}
        </button>
      </div>
    </article>
  `;
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const q = state.searchQuery.trim().toLowerCase();
    const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchesRx = (p.rxRequired && state.filterRx.rx) || (!p.rxRequired && state.filterRx.otc);
    const matchesCat = state.filterCategories.length === 0 || state.filterCategories.includes(p.category);
    return matchesSearch && matchesRx && matchesCat;
  });

  if (state.sortBy === 'price-low') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-high') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderCatalog() {
  const items = getFilteredProducts();
  const allCats = ['Vitamins & Immunity', 'Diabetes & Cardiac', 'Medical Devices', 'First Aid & Wound Care'];

  return `
    <div class="page-header-bar">
      <div class="container">
        <h1 class="page-title">Medicines &amp; Healthcare Catalog</h1>
        <div class="catalog-controls">
          <div class="catalog-search">
            <img src="assets/images/ui-search.png" alt="Search" class="ui-img-sm" />
            <input type="text" id="catalog-search-input" placeholder="Filter by medicine name, salt composition, or brand..." value="${state.searchQuery}" />
          </div>
          <select class="catalog-sort" id="catalog-sort-select">
            <option value="popular" ${state.sortBy === 'popular' ? 'selected' : ''}>Sort: Most Popular</option>
            <option value="price-low" ${state.sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price-high" ${state.sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>

    <div class="container catalog-layout">
      <aside class="filter-card">
        <div class="filter-header">
          <h3>Filters</h3>
          <button type="button" class="filter-clear" id="clear-filters-btn">Clear All</button>
        </div>

        <div>
          <div class="filter-group-title">Prescription Type</div>
          <label class="filter-option">
            <input type="checkbox" id="filter-otc" ${state.filterRx.otc ? 'checked' : ''} />
            OTC (No Prescription)
          </label>
          <label class="filter-option">
            <input type="checkbox" id="filter-rx" ${state.filterRx.rx ? 'checked' : ''} />
            Rx Required
          </label>
        </div>

        <div class="filter-group">
          <div class="filter-group-title">Category</div>
          ${allCats.map((cat) => `
            <label class="filter-option">
              <input type="checkbox" class="filter-cat-cb" value="${cat}" ${state.filterCategories.includes(cat) ? 'checked' : ''} />
              ${cat}
            </label>
          `).join('')}
        </div>
      </aside>

      <div>
        ${items.length === 0
          ? `<div class="card-box"><p>No medicines match your current filters. Try clearing filters.</p></div>`
          : `<div class="product-grid-3">${items.map((p) => renderProductCard(p, false)).join('')}</div>`
        }
      </div>
    </div>
  `;
}

function renderDetail() {
  const p = PRODUCTS.find((item) => item.id === state.selectedProductId) || PRODUCTS[0];
  const pack = p.packs[state.selectedPackIdx] || p.packs[0];

  return `
    <div class="container" style="padding-top: 24px;">
      <div class="breadcrumbs">
        <a href="#home" data-nav="home">Home</a> / <a href="#catalog" data-nav="catalog">${p.category}</a> / <span>${p.name}</span>
      </div>

      <div class="detail-grid">
        <div class="detail-image-card">
          <img src="${p.image}" alt="${p.name}" class="detail-main-img" />
          <div class="trust-row">
            <div class="trust-item">
              <img src="assets/images/ui-shield.png" alt="Authentic" class="ui-img-md" />
              <span>100% Authentic</span>
            </div>
            <div class="trust-item">
              <img src="assets/images/ui-temp.png" alt="Temp Controlled" class="ui-img-md" />
              <span>Temp Controlled</span>
            </div>
            <div class="trust-item">
              <img src="assets/images/ui-cal.png" alt="Expiry" class="ui-img-md" />
              <span>Exp: 11/2028</span>
            </div>
          </div>
        </div>

        <div class="detail-info-card">
          <span class="${p.rxRequired ? 'badge-rx' : 'badge-mint'}">
            ${p.rxRequired ? 'Rx Required • Pharmacist Verified' : 'OTC • No Prescription Needed'}
          </span>
          <span style="font-size: 12px; color: var(--teal); font-weight: 600; margin-left: 10px;">In Stock for 30-Min Delivery</span>

          <h1 class="detail-title">${p.fullName}</h1>
          <p class="detail-sub">Formulated by Aurelia Clinical Labs • ${p.subtitle}</p>

          <div class="pack-label">Select Pack Size</div>
          <div class="pack-options">
            ${p.packs.map((pk, idx) => `
              <button type="button" class="pack-btn ${idx === state.selectedPackIdx ? 'active' : ''}" data-pack-idx="${idx}">
                ${pk.label}
              </button>
            `).join('')}
          </div>

          <div class="detail-price-box">
            <div>
              <div class="detail-price-label">Total Price (incl. taxes)</div>
              <div>
                <span class="detail-price-val">${formatINR(pack.price)}</span>
                <span class="detail-price-mrp">${formatINR(pack.mrp)}</span>
              </div>
            </div>
            <button type="button" class="btn-primary-dark" data-add-cart="${p.id}">
              <img src="assets/images/ui-cart.png" alt="Cart" class="ui-img-sm" />
              <span>Add to Cart</span>
            </button>
          </div>

          <div class="detail-tabs">
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'uses' ? 'active' : ''}" data-tab="uses">Uses &amp; Benefits</button>
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'dosage' ? 'active' : ''}" data-tab="dosage">Dosage</button>
            <button type="button" class="detail-tab-btn ${state.activeDetailTab === 'safety' ? 'active' : ''}" data-tab="safety">Safety Info</button>
          </div>

          <div class="detail-tab-content">
            ${state.activeDetailTab === 'uses' ? p.uses : state.activeDetailTab === 'dosage' ? p.dosage : p.safety}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCart() {
  const cartRows = state.cart.map((c) => {
    const p = PRODUCTS.find((item) => item.id === c.productId);
    if (!p) return null;
    return { ...p, qty: c.qty, lineTotal: p.price * c.qty };
  }).filter(Boolean);

  const total = cartRows.reduce((s, r) => s + r.lineTotal, 0);

  return `
    <div class="container" style="padding-top: 28px;">
      <h1 class="page-title">Your Pharmacy Cart &amp; Rx Verification</h1>

      <div class="cart-layout">
        <div>
          <div class="card-box">
            <div class="card-box-header">
              <h2 class="card-box-title">${cartRows.length} Items in Cart</h2>
            </div>

            ${cartRows.length === 0 ? `<p style="color: var(--text-muted); font-size: 14px;">Your cart is empty.</p>` : cartRows.map((item) => `
              <div class="cart-item-row">
                <div class="cart-item-left">
                  <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
                  <div>
                    <div style="font-weight: 700; font-size: 14px;">
                      ${item.name}
                      ${item.rxRequired ? `<span class="badge-rx" style="margin-left: 6px;">Rx Required</span>` : ''}
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted);">${item.subtitle}</div>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 14px;">
                  <div class="qty-control">
                    <button type="button" data-qty-dec="${item.id}">-</button>
                    <span>Qty: ${item.qty}</span>
                    <button type="button" data-qty-inc="${item.id}">+</button>
                  </div>
                  <strong style="min-width: 70px; text-align: right;">${formatINR(item.lineTotal)}</strong>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="card-box">
            <div class="card-box-header">
              <h2 class="card-box-title">Upload Doctor's Prescription (Rx)</h2>
              <span style="font-size: 12px; font-weight: 600; color: var(--teal);">Verified by Licensed Pharmacist</span>
            </div>
            <label class="rx-dropzone" for="rx-file-input" style="display: block;">
              <img src="assets/images/ui-upload.png" alt="Upload Rx" class="ui-img-lg" />
              <div style="font-weight: 700; font-size: 14px; margin-bottom: 4px;">
                ${state.rxUploadedName ? `Uploaded: ${state.rxUploadedName}` : 'Click to upload prescription photo or PDF'}
              </div>
              <div style="font-size: 12px; color: var(--text-muted);">Supports JPG, PNG, PDF • Max 10 MB</div>
              <input type="file" id="rx-file-input" accept=".jpg,.jpeg,.png,.pdf" style="display: none;" />
            </label>
          </div>

          <div class="card-box">
            <div class="card-box-header">
              <h2 class="card-box-title">Delivery Address</h2>
            </div>
            <div class="form-grid-2">
              <div class="form-field">
                <label>Recipient name</label>
                <input type="text" value="Arjun Mehta" />
              </div>
              <div class="form-field">
                <label>Phone number</label>
                <input type="text" value="+91 98765 43210" />
              </div>
            </div>
            <div class="form-field">
              <label>Street address &amp; apartment</label>
              <input type="text" value="42 Indiranagar 100 Feet Road, Apt 4B, Bengaluru" />
            </div>
          </div>
        </div>

        <aside>
          <div class="card-box">
            <h2 class="card-box-title" style="margin-bottom: 16px;">Order Summary</h2>
            <div class="summary-row">
              <span>Items Total</span>
              <span>${formatINR(total)}</span>
            </div>
            <div class="summary-row">
              <span>30-Min Express Delivery</span>
              <span style="color: var(--teal); font-weight: 700;">Free</span>
            </div>
            <div class="summary-total">
              <span>Total Payable</span>
              <span>${formatINR(total)}</span>
            </div>
            <button type="button" class="btn-primary-dark" id="place-order-btn" style="width: 100%; padding: 12px;">
              <img src="assets/images/ui-check.png" alt="Place Order" class="ui-img-sm" />
              <span>Place Medicine Order</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderOrders() {
  return `
    <div class="container" style="padding-top: 28px; padding-bottom: 48px;">
      <div class="section-header">
        <div>
          <h1 class="page-title" style="margin-bottom: 4px;">Live Order Tracking</h1>
          <p class="section-sub">Order #AM-88241 • Arriving in <strong style="color: var(--teal);">18 mins</strong></p>
        </div>
        <span class="badge-mint">Out for Express Delivery</span>
      </div>

      <div class="card-box">
        <div class="tracker-steps">
          <div class="tracker-step">
            <div class="step-circle"><img src="assets/images/ui-check.png" alt="Done" class="ui-img-md" /></div>
            <div>
              <div class="step-title">Order Placed</div>
              <div class="step-sub">10:02 AM</div>
            </div>
          </div>
          <div class="tracker-step">
            <div class="step-circle"><img src="assets/images/ui-check.png" alt="Done" class="ui-img-md" /></div>
            <div>
              <div class="step-title">Rx Verified</div>
              <div class="step-sub">Dr. R. Sharma, RPh</div>
            </div>
          </div>
          <div class="tracker-step">
            <div class="step-circle"><img src="assets/images/ui-check.png" alt="Done" class="ui-img-md" /></div>
            <div>
              <div class="step-title">Cold-Chain Packed</div>
              <div class="step-sub">10:09 AM</div>
            </div>
          </div>
          <div class="tracker-step">
            <div class="step-circle active"><img src="assets/images/ui-truck.png" alt="Delivery" class="ui-img-md" /></div>
            <div>
              <div class="step-title">Out for Delivery</div>
              <div class="step-sub" style="color: var(--teal);">Courier: Vikram S. • 1.2 km away</div>
            </div>
          </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div style="font-size: 13px; color: var(--text-muted);">
            Delivering to: <strong style="color: var(--text-main);">42 Indiranagar 100 Feet Road, Apt 4B</strong>
          </div>
          <button type="button" class="btn-outline" id="call-pharmacist-btn">
            <img src="assets/images/ui-phone.png" alt="Call" class="ui-img-sm" />
            <span>Call Pharmacist</span>
          </button>
        </div>
      </div>

      <div class="section-header" style="margin-top: 32px;">
        <div>
          <h2 class="section-title">Monthly Medicine Refills</h2>
          <p class="section-sub">Save 10% on automatic monthly deliveries with valid prescription tracking.</p>
        </div>
        <button type="button" class="btn-teal" id="add-refill-btn">Add New Refill</button>
      </div>

      <div class="refill-grid">
        ${state.refills.map((r) => `
          <div class="refill-card">
            <div class="refill-top">
              <div style="display: flex; align-items: center; gap: 12px;">
                <img src="${r.image}" alt="${r.name}" class="cart-item-img" />
                <div>
                  <div style="font-weight: 700; font-size: 15px;">${r.name}</div>
                  <div style="font-size: 12px; color: var(--text-muted);">${r.schedule}</div>
                </div>
              </div>
              <span class="badge-mint">Active</span>
            </div>
            <div class="refill-bottom">
              <span style="font-size: 12px; color: var(--text-muted);">Next dispatch: ${r.nextDate}</span>
              <button type="button" class="btn-primary-dark" data-refill-now="${r.id}">Refill Now</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function render() {
  const main = document.getElementById('app-main');
  if (state.page === 'home') main.innerHTML = renderHome();
  else if (state.page === 'catalog') main.innerHTML = renderCatalog();
  else if (state.page === 'detail') main.innerHTML = renderDetail();
  else if (state.page === 'cart') main.innerHTML = renderCart();
  else if (state.page === 'orders') main.innerHTML = renderOrders();
  bindPageEvents();
}

function bindPageEvents() {
  clearInterval(window._heroSliderTimer);
  const sliderTrack = document.getElementById('hero-slider-track');
  if (sliderTrack) {
    const updateSlider = (nextIdx) => {
      state.heroSlideIdx = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
      sliderTrack.style.transform = `translateX(-${state.heroSlideIdx * 100}%)`;
      document.querySelectorAll('[data-slide-dot]').forEach((dot, i) => {
        dot.classList.toggle('active', i === state.heroSlideIdx);
      });
    };

    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    if (prevBtn) prevBtn.addEventListener('click', () => updateSlider(state.heroSlideIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => updateSlider(state.heroSlideIdx + 1));

    document.querySelectorAll('[data-slide-dot]').forEach((dot) => {
      dot.addEventListener('click', () => updateSlider(Number(dot.getAttribute('data-slide-dot'))));
    });

    window._heroSliderTimer = setInterval(() => updateSlider(state.heroSlideIdx + 1), 4500);
  }

  const heroForm = document.getElementById('hero-search-form');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('hero-search-input').value;
      navigateTo('catalog', { search: val });
    });
  }

  document.querySelectorAll('.category-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      const rx = btn.getAttribute('data-rx');
      if (rx === 'rx') {
        state.filterRx = { otc: false, rx: true };
        state.filterCategories = [];
      } else if (cat) {
        state.filterRx = { otc: true, rx: true };
        state.filterCategories = [cat];
      }
      navigateTo('catalog');
    });
  });

  document.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', () => navigateTo('detail', { productId: el.getAttribute('data-open-product') }));
  });

  document.querySelectorAll('[data-add-cart]').forEach((el) => {
    el.addEventListener('click', () => addToCart(el.getAttribute('data-add-cart')));
  });

  const catSearch = document.getElementById('catalog-search-input');
  if (catSearch) {
    catSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      render();
      const input = document.getElementById('catalog-search-input');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
  }

  const sortSelect = document.getElementById('catalog-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      render();
    });
  }

  const otcCb = document.getElementById('filter-otc');
  const rxCb = document.getElementById('filter-rx');
  if (otcCb) otcCb.addEventListener('change', (e) => { state.filterRx.otc = e.target.checked; render(); });
  if (rxCb) rxCb.addEventListener('change', (e) => { state.filterRx.rx = e.target.checked; render(); });

  document.querySelectorAll('.filter-cat-cb').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      const val = e.target.value;
      if (e.target.checked) {
        if (!state.filterCategories.includes(val)) state.filterCategories.push(val);
      } else {
        state.filterCategories = state.filterCategories.filter((c) => c !== val);
      }
      render();
    });
  });

  const clearBtn = document.getElementById('clear-filters-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.filterRx = { otc: true, rx: true };
      state.filterCategories = [];
      render();
    });
  }

  document.querySelectorAll('[data-pack-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedPackIdx = Number(btn.getAttribute('data-pack-idx'));
      render();
    });
  });

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeDetailTab = btn.getAttribute('data-tab');
      render();
    });
  });

  document.querySelectorAll('[data-qty-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = state.cart.find((c) => c.productId === btn.getAttribute('data-qty-inc'));
      if (item) item.qty += 1;
      updateCartBadge();
      render();
    });
  });

  document.querySelectorAll('[data-qty-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qty-dec');
      const item = state.cart.find((c) => c.productId === id);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter((c) => c.productId !== id);
      }
      updateCartBadge();
      render();
    });
  });

  const rxInput = document.getElementById('rx-file-input');
  if (rxInput) {
    rxInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        state.rxUploadedName = file.name;
        showToast('Prescription uploaded for pharmacist review');
        render();
      }
    });
  }

  const placeOrderBtn = document.getElementById('place-order-btn');
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', () => {
      showToast('Order #AM-88241 placed! Redirecting to live tracking...');
      setTimeout(() => navigateTo('orders'), 800);
    });
  }

  const callBtn = document.getElementById('call-pharmacist-btn');
  if (callBtn) {
    callBtn.addEventListener('click', () => showToast('Connecting to 24/7 Pharmacist Desk (+91 1800 555 0199)...'));
  }

  document.querySelectorAll('[data-refill-now]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart(btn.getAttribute('data-refill-now'));
      navigateTo('cart');
    });
  });

  const addRefillBtn = document.getElementById('add-refill-btn');
  if (addRefillBtn) {
    addRefillBtn.addEventListener('click', () => navigateTo('catalog'));
  }
}

document.addEventListener('click', (e) => {
  const navEl = e.target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    const target = navEl.getAttribute('data-nav');
    const filterCat = navEl.getAttribute('data-filter-cat');
    if (filterCat) {
      state.filterRx = { otc: true, rx: true };
      navigateTo(target, { filterCat });
    } else {
      navigateTo(target);
    }
  }
});

updateCartBadge();
render();

const CART_KEY = 'coffeeTrip_catalog_v2_cart';
const WISHLIST_KEY = 'coffeeTrip_catalog_v2_wishlist';
const RECENTLY_VIEWED_KEY = 'coffeeTrip_catalog_v2_recentlyViewed';
const ACCOUNT_DEMO_KEY = 'coffeeTrip_accountDemo';
const NEWSLETTER_KEY = 'coffeeTrip_newsletter';

const state = {
  cart: loadStorage(CART_KEY, []),
  wishlist: loadStorage(WISHLIST_KEY, []),
  recent: loadStorage(RECENTLY_VIEWED_KEY, []),
  account: loadStorage(ACCOUNT_DEMO_KEY, {
    signedIn: false,
    name: 'Coffee Trip Guest'
  }),
  newsletter: loadStorage(NEWSLETTER_KEY, [])
};

state.cart = reconcileCart(state.cart);
state.wishlist = state.wishlist.filter((id) =>
  window.COFFEE_TRIP_PRODUCTS.some((product) => product.id === Number(id))
);

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatPrice(value) {
  return window.CoffeeTripCatalog
    ? window.CoffeeTripCatalog.formatPrice(value)
    : `${Number(value).toLocaleString('ro-RO')} RON`;
}

function getPriceLabel(product) {
  return window.CoffeeTripCatalog
    ? window.CoffeeTripCatalog.getPriceLabel(product)
    : (product?.priceLabel || (product ? formatPrice(product.price) : ''));
}

function getEstimatedPriceNote(product) {
  return '';
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showToast(title, message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }

  const cartAdd = /adăugat în coș/i.test(title);
  if (cartAdd) {
    toast.className = 'toast cart-toast';
    toast.innerHTML = `
      <button type="button" class="cart-toast-close" aria-label="Închide">×</button>
      <div class="cart-toast-icon" aria-hidden="true">✓</div>
      <div class="cart-toast-copy">
        <strong>Produs adăugat în coș</strong>
        <p>${escapeHTML(message)}</p>
        <a href="cart.html">Vezi coșul</a>
      </div>
      <div class="cart-toast-progress"></div>`;
    toast.querySelector('.cart-toast-close').addEventListener('click', () => {
      clearTimeout(window.toastTimer);
      toast.classList.remove('visible');
    });
  } else {
    toast.className = 'toast';
    toast.innerHTML = `<strong id="toastTitle">${escapeHTML(title)}</strong><p id="toastMessage">${escapeHTML(message)}</p>`;
  }

  void toast.offsetWidth;
  toast.classList.add('visible');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
  if (cartAdd) {
    toast.onmouseenter = () => {
      clearTimeout(window.toastTimer);
      toast.classList.add('paused');
    };
    toast.onmouseleave = () => {
      toast.classList.remove('paused');
      clearTimeout(window.toastTimer);
      window.toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
    };
  }
}

function updateCounters() {
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = state.wishlist.length;

  const cartBadge = document.getElementById('cartCount');
  const wishlistBadge = document.getElementById('wishlistCount');

  if (cartBadge) {
    cartBadge.textContent = cartCount;
    cartBadge.style.display = cartCount > 0 ? 'grid' : 'none';
  }

  if (wishlistBadge) {
    wishlistBadge.textContent = wishlistCount;
    wishlistBadge.style.display = wishlistCount > 0 ? 'grid' : 'none';
  }
}

function getProductById(id) {
  return window.CoffeeTripCatalog
    ? window.CoffeeTripCatalog.getProductById(id)
    : window.COFFEE_TRIP_PRODUCTS.find((product) => product.sku === String(id) || product.id === Number(id));
}

function reconcileCart(items) {
  return (Array.isArray(items) ? items : []).map((item) => {
    const product = getProductById(item.id);
    if (!product) return null;

    return {
      id: product.id,
      name: product.name,
      sku: product.sku,
      origin: product.origin,
      category: product.category,
      specifications: product.specifications,
      price: product.price,
      isEstimatedPrice: product.isEstimatedPrice,
      image: product.image,
      weight: product.weight,
      quantity: Math.max(1, Number(item.quantity) || 1)
    };
  }).filter(Boolean);
}

function isFavorite(id) {
  return state.wishlist.includes(Number(id));
}

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      sku: product.sku,
      origin: product.origin,
      category: product.category,
      specifications: product.specifications,
      price: product.price,
      isEstimatedPrice: product.isEstimatedPrice,
      image: product.image,
      weight: product.weight,
      quantity
    });
  }

  saveStorage(CART_KEY, state.cart);
  updateCounters();
  renderCart();
  showToast('Produs adăugat în coș', `${product.name} × ${quantity}`);
}

function changeCartQuantity(id, delta) {
  const item = state.cart.find((entry) => entry.id === Number(id));
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== Number(id));
  }

  saveStorage(CART_KEY, state.cart);
  updateCounters();
  renderCart();
}

function removeCartItem(id) {
  state.cart = state.cart.filter((entry) => entry.id !== Number(id));
  saveStorage(CART_KEY, state.cart);
  updateCounters();
  renderCart();
}

function toggleWishlist(id) {
  const product = getProductById(id);
  if (!product) return;

  const pid = Number(id);

  if (state.wishlist.includes(pid)) {
    state.wishlist = state.wishlist.filter((entry) => entry !== pid);
    showToast('Eliminat din favorite', product.name);
  } else {
    state.wishlist.push(pid);
    showToast('Adăugat la favorite', product.name);
  }

  saveStorage(WISHLIST_KEY, state.wishlist);
  window.CoffeeTripAuth?.syncWishlist(state.wishlist);
  updateCounters();
  renderWishlist();
  renderProductCards();
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const targets = [
    document.getElementById('cartItems'),
    document.getElementById('cartPageItems')
  ].filter(Boolean);

  if (!targets.length) return;

  const subtotal = cartSubtotal();
  const hasEstimatedPrice = state.cart.some((item) => item.isEstimatedPrice);
  const subtotalLabel = `${formatPrice(subtotal)}${hasEstimatedPrice ? ' (estimativ)' : ''}`;
  const cartSubtotalElement = document.getElementById('cartSubtotal');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const checkoutGrandTotal = document.getElementById('checkoutGrandTotal');
  const shippingSummary = document.getElementById('shippingSummary');
  const shippingMessage = document.getElementById('shippingMessage');

  if (cartSubtotalElement) cartSubtotalElement.textContent = subtotalLabel;
  if (checkoutTotal) checkoutTotal.textContent = subtotalLabel;
  if (checkoutGrandTotal) checkoutGrandTotal.textContent = subtotalLabel;
  if (shippingSummary) shippingSummary.textContent = 'Disponibil la confirmarea comenzii';

  if (shippingMessage) {
    const remaining = 250 - subtotal;
    shippingMessage.textContent = hasEstimatedPrice
      ? 'Totalul include produse cu preț estimativ.'
      : 'Prețurile produselor sunt cele indicate în catalog.';
  }

  const emptyMarkup = `
    <div class="empty-state">
      <div>
        <h4>Coșul este gol.</h4>
        <p>Barista are o recomandare pentru tine.</p>
      </div>
    </div>
  `;

  const itemsMarkup = state.cart.map((item) => `
    <div class="drawer-item">
      <div class="drawer-thumb">
        <img src="${item.image}" alt="${escapeHTML(item.name)}">
      </div>
      <div>
        <h4>${escapeHTML(item.name)}</h4>
        <div class="meta">${escapeHTML(item.sku)} · ${escapeHTML(item.category)} · ${escapeHTML(item.specifications)}</div>
        <div class="qty-box">
          <button data-cart-minus="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button data-cart-plus="${item.id}">+</button>
        </div>
      </div>
      <div>
        <div class="item-price">${formatPrice(item.price * item.quantity)}${getEstimatedPriceNote(item)}</div>
        <button class="item-remove" data-cart-remove="${item.id}">×</button>
      </div>
    </div>
  `).join('');

  targets.forEach((target) => {
    target.innerHTML = state.cart.length ? itemsMarkup : emptyMarkup;
  });
}

function renderWishlist() {
  const targets = [
    document.getElementById('wishlistItems'),
    document.getElementById('wishlistPageItems')
  ].filter(Boolean);

  if (!targets.length) return;

  const items = window.COFFEE_TRIP_PRODUCTS.filter((product) => state.wishlist.includes(product.id));

  const emptyMarkup = `
    <div class="empty-state">
      <div>
        <h4>Favoritele tale</h4>
        <p>Încă nu ai adăugat nimic.</p>
      </div>
    </div>
  `;

  const itemsMarkup = items.map((product) => `
    <div class="drawer-item">
      <div class="drawer-thumb">
        <img src="${product.image}" alt="${escapeHTML(product.name)}">
      </div>
      <div>
        <h4>${escapeHTML(product.name)}</h4>
        <div class="meta">${escapeHTML(product.sku)} · ${escapeHTML(product.category)} · ${escapeHTML(product.specifications)}</div>
        <div class="item-price">${getPriceLabel(product)}${getEstimatedPriceNote(product)}</div>
        <a class="view-link" href="product.html?id=${product.id}">Vezi produsul →</a>
        <button class="btn btn-light" data-wishlist-add="${product.id}" style="margin-top:12px; min-height:32px; padding:0 12px;">+ Adaugă în coș</button>
      </div>
      <div>
        <button class="item-remove" data-wishlist-remove="${product.id}">×</button>
      </div>
    </div>
  `).join('');

  targets.forEach((target) => {
    target.innerHTML = items.length ? itemsMarkup : emptyMarkup;
  });
}

const CATALOG_PAGE_SIZE = 12;
let catalogPage = 1;

function getVisibleCatalogProducts() {
  const page = window.location.pathname.split('/').pop();
  const pageCategories = {
    'coffee.html': 'Cafea de Origine',
    'rare-coffee.html': 'Cafea Rară',
    'signature-blends.html': 'Blenduri de Cafea',
    'espresso.html': 'Blenduri de Cafea'
  };
  const category = document.getElementById('catalogCategory')?.value
    || new URLSearchParams(window.location.search).get('category')
    || pageCategories[page]
    || 'All';
  const query = document.getElementById('catalogSearch')?.value.trim().toLocaleLowerCase('ro-RO') || '';
  const sort = document.getElementById('catalogSort')?.value || 'default';

  let visible = window.COFFEE_TRIP_PRODUCTS.filter((product) => {
    const categoryMatches = category === 'All' || product.category === category;
    const haystack = [product.sku, product.name, product.category, product.specifications].join(' ').toLocaleLowerCase('ro-RO');
    const espressoMatches = page !== 'espresso.html' || /espresso/i.test(`${product.name} ${product.specifications}`);
    return categoryMatches && espressoMatches && (!query || haystack.includes(query));
  });

  if (sort === 'price-asc') visible = visible.slice().sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') visible = visible.slice().sort((a, b) => b.price - a.price);
  if (sort === 'name') visible = visible.slice().sort((a, b) => a.name.localeCompare(b.name, 'ro'));

  return visible;
}

function renderCatalogFilters() {
  const categorySelect = document.getElementById('catalogCategory');
  const categoryLinks = document.getElementById('categoryFilters');
  const categories = [...new Set(window.COFFEE_TRIP_PRODUCTS.map((product) => product.category))];

  if (categorySelect) {
    const requestedCategory = new URLSearchParams(window.location.search).get('category') || 'All';
    const selectedCategory = categories.includes(requestedCategory) ? requestedCategory : 'All';
    categorySelect.innerHTML = [
      '<option value="All">Toate categoriile</option>',
      ...categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`)
    ].join('');
    categorySelect.value = selectedCategory;
  }

  if (categoryLinks) {
    categoryLinks.innerHTML = [
      '<p><a href="shop.html">Toate categoriile</a></p>',
      ...categories.map((category) => `<p><a href="shop.html?category=${encodeURIComponent(category)}">${escapeHTML(category)}</a></p>`)
    ].join('');
  }

  document.getElementById('catalogCategory')?.addEventListener('change', () => {
    catalogPage = 1;
    renderProductCards();
  });
  document.getElementById('catalogSearch')?.addEventListener('input', () => {
    catalogPage = 1;
    renderProductCards();
  });
  document.getElementById('catalogSort')?.addEventListener('change', () => {
    catalogPage = 1;
    renderProductCards();
  });
}

function renderProductCards() {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  let paginated = document.getElementById('catalogPagination');
  if (!paginated && window.location.pathname.endsWith('/collections.html')) {
    paginated = document.createElement('div');
    paginated.id = 'catalogPagination';
    paginated.className = 'catalog-pagination';
    paginated.setAttribute('aria-label', 'Paginarea catalogului');
    container.insertAdjacentElement('afterend', paginated);
  }

  const visibleProducts = getVisibleCatalogProducts();
  const totalPages = paginated ? Math.max(1, Math.ceil(visibleProducts.length / CATALOG_PAGE_SIZE)) : 1;
  catalogPage = Math.min(catalogPage, totalPages);
  const products = paginated
    ? visibleProducts.slice((catalogPage - 1) * CATALOG_PAGE_SIZE, catalogPage * CATALOG_PAGE_SIZE)
    : visibleProducts;
  const catalogCount = document.getElementById('catalogCount');

  if (catalogCount) catalogCount.textContent = `${visibleProducts.length} produse`;

  container.innerHTML = products.length ? products.map((product) => `
    <article class="product-card reveal">
      <div class="product-visual">
        <span class="product-badge">${escapeHTML(product.sku)}</span>
        <button class="product-favorite ${isFavorite(product.id) ? 'active' : ''}" data-favorite="${product.id}" aria-label="Favorite">${isFavorite(product.id) ? '♥' : '♡'}</button>
        <img src="${product.image}" alt="${escapeHTML(product.name)}">
        <button class="btn btn-dark product-quick-add" data-add-cart="${product.id}">+ Adaugă în coș</button>
      </div>
      <div class="product-body">
        <div class="product-top">
          <h3>${escapeHTML(product.name)}</h3>
          <div class="product-price-wrap">
            <span class="product-price">${getPriceLabel(product)}</span>
            ${getEstimatedPriceNote(product)}
          </div>
        </div>
        <div class="product-meta">${escapeHTML(product.category)} · ${escapeHTML(product.specifications)}</div>
        ${product.rating ? `<div class="product-ratings"><span class="product-rating-stars">★★★★★</span><span><strong>${product.rating}</strong> (${product.reviews})</span></div>` : ''}
        <div class="product-notes">
          ${product.notes.map((note) => `<span class="product-note">${escapeHTML(note)}</span>`).join('')}
        </div>
        <a class="view-link" href="product.html?id=${product.id}">Vezi produs →</a>
      </div>
    </article>
  `).join('') : '<div class="empty-state"><div><h4>Nu există produse pentru această selecție.</h4><p>Modifică filtrul sau termenul de căutare.</p></div></div>';

  if (paginated) {
    paginated.innerHTML = totalPages > 1
      ? `<button class="btn btn-light" data-catalog-page="${catalogPage - 1}" ${catalogPage === 1 ? 'disabled' : ''}>Înapoi</button><span>Pagina ${catalogPage} din ${totalPages}</span><button class="btn btn-light" data-catalog-page="${catalogPage + 1}" ${catalogPage === totalPages ? 'disabled' : ''}>Înainte</button>`
      : '';
    paginated.querySelectorAll('[data-catalog-page]').forEach((button) => {
      button.addEventListener('click', () => {
        catalogPage = Number(button.dataset.catalogPage);
        renderProductCards();
      });
    });
  }

  if (window.observeRevealElements) window.observeRevealElements();
}

function renderRelatedProducts() {
  const container = document.getElementById('relatedProducts');
  if (!container) return;

  const currentId = new URLSearchParams(window.location.search).get('id');
  const currentProduct = currentId ? getProductById(currentId) : null;
  const products = window.COFFEE_TRIP_PRODUCTS
    .filter((product) => product.id !== currentProduct?.id && (!currentProduct || product.category === currentProduct.category))
    .slice(0, 4);
  container.innerHTML = products.map((product) => `
    <article class="product-card reveal">
      <div class="product-visual">
        <img src="${product.image}" alt="${escapeHTML(product.name)}">
      </div>
      <div class="product-body">
        <div class="product-top">
          <h3>${escapeHTML(product.name)}</h3>
          <div class="product-price-wrap"><span class="product-price">${getPriceLabel(product)}</span>${getEstimatedPriceNote(product)}</div>
        </div>
        <div class="product-meta">${escapeHTML(product.category)} · ${escapeHTML(product.specifications)}</div>
        <a class="view-link" href="product.html?id=${product.id}">Vezi produs →</a>
      </div>
    </article>
  `).join('');

  if (window.observeRevealElements) window.observeRevealElements();
}

function renderProductPage() {
  const productId = new URLSearchParams(window.location.search).get('id');
  const container = document.getElementById('productDetail');
  if (!container || !productId) return;

  const product = getProductById(productId);
  if (!product) {
    container.innerHTML = '<div class="empty-state"><div><h4>Produsul nu a fost găsit.</h4><p><a href="shop.html">Înapoi la magazin</a></p></div></div>';
    return;
  }

  const reviews = window.COFFEE_TRIP_REVIEWS[product.id] || [];
  const averageRating = reviews.length ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1) : product.rating;

  state.recent = [product.id, ...state.recent.filter((id) => id !== product.id)].slice(0, 4);
  saveStorage(RECENTLY_VIEWED_KEY, state.recent);

  container.innerHTML = `
    <div class="product-detail-wrap">
      <div>
        <div class="gallery-main">
          <img src="${product.image}" alt="${escapeHTML(product.name)}">
        </div>
        <div class="gallery-thumbs">
          <div class="gallery-thumb"><img src="${product.image}" alt="thumbnail"></div>
          <div class="gallery-thumb"><img src="${product.image}" alt="thumbnail"></div>
          <div class="gallery-thumb"><img src="${product.image}" alt="thumbnail"></div>
          <div class="gallery-thumb"><img src="${product.image}" alt="thumbnail"></div>
        </div>
      </div>

      <div class="product-detail">
        <span class="eyebrow">${escapeHTML(product.sku)}</span>
        <h1>${escapeHTML(product.name)}</h1>
        <div class="meta-line">
          <span>${escapeHTML(product.category)}</span>
          <span>•</span>
          <span>${escapeHTML(product.sku)}</span>
        </div>
        ${product.rating ? `<div class="rating-line">
          <span class="product-rating-stars">★★★★★</span>
          <strong>${averageRating} / 5</strong>
          <span>(${reviews.length} reviews)</span>
        </div>` : ''}

        <div class="price-block">
          <span class="price-current">${getPriceLabel(product)}</span>
          ${getEstimatedPriceNote(product)}
        </div>

        <p class="product-description">${escapeHTML(product.description)}</p>

        <div class="detail-grid">
          <div class="metric-box"><span>Identificator</span><strong>${escapeHTML(product.sku)}</strong></div>
          <div class="metric-box"><span>Categorie</span><strong>${escapeHTML(product.category)}</strong></div>
          <div class="metric-box"><span>Ambalaj și specificații</span><strong>${escapeHTML(product.specifications)}</strong></div>
          <div class="metric-box"><span>Preț</span><strong>${product.isEstimatedPrice ? 'Estimativ' : 'Din tabel'}</strong></div>
        </div>

        <div class="buy-actions">
          <div class="qty-control">
            <button data-qty-minus>-</button>
            <span id="productQty">1</span>
            <button data-qty-plus>+</button>
          </div>
          <div class="primary-actions">
            <button class="btn btn-primary" data-add-product="${product.id}">Add to cart</button>
            <button class="btn btn-light" data-favorite="${product.id}">${isFavorite(product.id) ? '♥ Saved' : '♡ Wishlist'}</button>
          </div>
        </div>

        <div class="secondary-links">
          <a href="shop.html">Back to shop</a>
          <a href="checkout.html">Buy now</a>
        </div>
      </div>
    </div>

    <div class="tabs">
      <div class="tab-list">
        <button class="tab-button active" data-tab="description">Descriere</button>
        <button class="tab-button" data-tab="tasting">Specificații</button>
      </div>
      <div class="tab-panel">
        <div class="tab-content active" data-content="description">
          <p>${escapeHTML(product.description)}</p>
        </div>
        <div class="tab-content" data-content="tasting">
          <p>${escapeHTML(product.specifications)}</p>
        </div>
      </div>
    </div>

    <div class="section-block">
      <div class="related-head">
        <h3>You may also like</h3>
      </div>
      <div class="products-grid" id="relatedProducts"></div>
    </div>

    ${reviews.length ? `<div class="section-block">
      <div class="related-head">
        <h3>Reviews</h3>
      </div>
      <div class="review-grid">
        ${reviews.slice(0, 6).map((review) => `
          <div class="review-card">
            <div class="stars">${'★'.repeat(review.stars)}${'☆'.repeat(5 - review.stars)}</div>
            <p>“${escapeHTML(review.text)}”</p>
            <strong>${escapeHTML(review.user)}</strong>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <div class="section-block product-journey">
      <div class="related-head"><h3>Complete your ritual</h3></div>
      <div class="cta-grid journey-grid">
        <a class="category-card" href="collections.html#morning"><h3>Morning Collection</h3><span class="view-link">Discover -></span></a>
        <a class="category-card" href="atelier.html"><h3>Visit the Atelier</h3><span class="view-link">Explore -></span></a>
        <a class="category-card" href="guide.html"><h3>Find your brew</h3><span class="view-link">Read guide -></span></a>
      </div>
    </div>

    ${state.recent.length ? `<div class="section-block"><div class="related-head"><h3>Recently viewed</h3></div><div class="products-grid">${state.recent.map((id) => {
      const recentProduct = getProductById(id);
      return recentProduct ? `<a class="product-card" href="product.html?id=${recentProduct.sku}"><div class="product-visual"><img src="${recentProduct.image}" alt="${escapeHTML(recentProduct.name)}"></div><div class="product-body"><h3>${escapeHTML(recentProduct.name)}</h3><span class="product-price">${getPriceLabel(recentProduct)}</span>${getEstimatedPriceNote(recentProduct)}</div></a>` : '';
    }).join('')}</div></div>` : ''}
  `;

  renderRelatedProducts();
  setupProductPageInteractions(product.id);
}

function setupProductPageInteractions(productId) {
  let quantity = 1;
  const qtySpan = document.getElementById('productQty');

  document.querySelector('[data-qty-plus]')?.addEventListener('click', () => {
    quantity += 1;
    qtySpan.textContent = quantity;
  });

  document.querySelector('[data-qty-minus]')?.addEventListener('click', () => {
    quantity = Math.max(1, quantity - 1);
    qtySpan.textContent = quantity;
  });

  document.querySelector('[data-add-product]')?.addEventListener('click', () => {
    addToCart(productId, quantity);
  });

  document.querySelector('[data-favorite]')?.addEventListener('click', () => {
    toggleWishlist(productId);
    const btn = document.querySelector('[data-favorite]');
    if (btn) btn.textContent = isFavorite(productId) ? '♥ Saved' : '♡ Wishlist';
  });

  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.tab-button').forEach((btn) => btn.classList.toggle('active', btn === button));
      document.querySelectorAll('.tab-content').forEach((content) => content.classList.toggle('active', content.dataset.content === button.dataset.tab));
    });
  });
}

function setupGlobalInteractions() {
  document.querySelectorAll('.main-nav').forEach((nav) => {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      <a href="story.html">Our Story</a>
      <a href="contact.html">Contact</a>
      <details class="nav-more">
        <summary>Discover</summary>
        <div class="nav-panel">
          <div>
            <h4>Coffee</h4>
            <a href="coffee.html">Single Origin</a>
            <a href="rare-coffee.html">Rare Coffee</a>
            <a href="espresso.html">Espresso</a>
            <a href="signature-blends.html">Signature Blends</a>
          </div>
          <div>
            <h4>Experience</h4>
            <a href="collections.html">Collections</a>
            <a href="atelier.html">Atelier</a>
            <a href="journal.html">Journal</a>
            <a href="guide.html">Coffee Guide</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="faq.html">FAQ</a>
            <a href="account.html">Account</a>
            <a href="cart.html">Cart</a>
            <a href="wishlist.html">Wishlist</a>
          </div>
        </div>
      </details>`;
  });

  document.querySelectorAll('.header-actions').forEach((actions) => {
    if (!actions.querySelector('[data-account-link]')) {
      const account = document.createElement('a');
      account.className = 'header-action';
      account.href = 'account.html';
      account.dataset.accountLink = 'true';
      account.setAttribute('aria-label', 'Account');
      account.textContent = '◎';
      actions.insertBefore(account, actions.firstChild);
    }
  });

  document.addEventListener('click', (event) => {
    const clickedLink = event.target.closest('a');
    const href = clickedLink?.getAttribute('href') || '';
    if (href.startsWith('mailto:') || href.startsWith('tel:')) return;

    const add = event.target.closest('[data-add-cart]');
    const favorite = event.target.closest('[data-favorite]');
    const cartPlus = event.target.closest('[data-cart-plus]');
    const cartMinus = event.target.closest('[data-cart-minus]');
    const cartRemove = event.target.closest('[data-cart-remove]');
    const wishlistAdd = event.target.closest('[data-wishlist-add]');
    const wishlistRemove = event.target.closest('[data-wishlist-remove]');
    const closeDrawer = event.target.closest('[data-close-drawer]');
    const closeModal = event.target.closest('[data-close-modal]');

    if (add) {
      addToCart(Number(add.dataset.addCart));
      return;
    }

    if (favorite) {
      toggleWishlist(Number(favorite.dataset.favorite));
      return;
    }

    if (cartPlus) {
      changeCartQuantity(Number(cartPlus.dataset.cartPlus), 1);
      return;
    }

    if (cartMinus) {
      changeCartQuantity(Number(cartMinus.dataset.cartMinus), -1);
      return;
    }

    if (cartRemove) {
      removeCartItem(Number(cartRemove.dataset.cartRemove));
      return;
    }

    if (wishlistAdd) {
      addToCart(Number(wishlistAdd.dataset.wishlistAdd));
      return;
    }

    if (wishlistRemove) {
      toggleWishlist(Number(wishlistRemove.dataset.wishlistRemove));
      return;
    }

    if (closeDrawer) {
      closeDrawers();
      return;
    }

    if (closeModal) {
      closeOverlays();
    }
  });

  document.getElementById('wishlistButton')?.addEventListener('click', () => {
    renderWishlist();
    openDrawer('wishlistDrawer');
  });

  document.getElementById('cartButton')?.addEventListener('click', () => {
    renderCart();
    openDrawer('cartDrawer');
  });

  document.getElementById('searchButton')?.addEventListener('click', () => {
    openOverlay('searchOverlay');
    setTimeout(() => document.getElementById('searchInput')?.focus(), 150);
  });

  document.getElementById('searchInput')?.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    const results = document.getElementById('searchResults');

    if (!results) return;

    if (!query) {
      results.innerHTML = '<div class="empty-state"><div><h4>Search collection</h4><p>Type to explore the catalog.</p></div></div>';
      return;
    }

    const matches = window.COFFEE_TRIP_PRODUCTS.filter((product) => {
      const haystack = [product.sku, product.name, product.category, product.specifications].join(' ').toLocaleLowerCase('ro-RO');
      return fuzzyContains(haystack, query);
    });

    if (!matches.length) {
      results.innerHTML = '<div class="empty-state"><div><h4>No results found.</h4><p>Try floral, espresso, Ethiopia, or premium.</p></div></div>';
      return;
    }

    results.innerHTML = matches.map((product) => `
      <button class="search-result" data-search-id="${product.id}">
        <span>
          <strong>${escapeHTML(product.name)}</strong>
          <small>${escapeHTML(product.sku)} · ${escapeHTML(product.category)} · ${escapeHTML(product.specifications)}</small>
        </span>
        <span>${getPriceLabel(product)}${getEstimatedPriceNote(product)}</span>
      </button>
    `).join('');

    results.querySelectorAll('[data-search-id]').forEach((button) => {
      button.addEventListener('click', () => {
        closeOverlays();
        window.location.href = `product.html?id=${button.dataset.searchId}`;
      });
    });
  });

  document.getElementById('checkoutButton')?.addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Coș gol', 'Adaugă o cafea înainte de checkout.');
      return;
    }

    window.location.href = 'checkout.html';
  });

  document.getElementById('checkoutPageButton')?.addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Coș gol', 'Adaugă o cafea înainte de checkout.');
      return;
    }

    window.location.href = 'checkout.html';
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    if (!emailInput || !emailInput.value) return;

    state.newsletter.push(emailInput.value);
    saveStorage(NEWSLETTER_KEY, state.newsletter);

    const message = document.getElementById('newsletterMessage');
    if (message) message.textContent = 'Mulțumim. Vei primi selecții exclusiviste în inbox.';
    emailInput.value = '';
  });

  const menuButton = document.querySelector('.menu-toggle, #mobileButton');
  menuButton?.addEventListener('click', () => {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;
    const isOpen = nav.classList.toggle('mobile-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen) nav.querySelector('.nav-more')?.removeAttribute('open');
  });

  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      const nav = link.closest('.main-nav');
      nav?.classList.remove('mobile-open');
      nav?.querySelector('.nav-more')?.removeAttribute('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const nav = document.querySelector('.main-nav');
    nav?.classList.remove('mobile-open');
    nav?.querySelector('.nav-more')?.removeAttribute('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });

  document.getElementById('filterToggle')?.addEventListener('click', () => {
    const panel = document.getElementById('filterPanel');
    if (panel) panel.classList.toggle('open');
  });

  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.tab-button').forEach((btn) => btn.classList.toggle('active', btn === button));
      document.querySelectorAll('.tab-content').forEach((content) => content.classList.toggle('active', content.dataset.content === button.dataset.tab));
    });
  });
}

function ensureJourneyLinks() {
  document.querySelectorAll('main.page-content').forEach((main) => {
    if (main.querySelector('.journey-links')) return;
    const section = document.createElement('section');
    section.className = 'section-block journey-links';
    section.innerHTML = `
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Continue your coffee journey</p><h2>Discover what comes next.</h2></div><p>Move naturally between the collection, the ritual and the people behind every cup.</p></div>
        <div class="cta-grid journey-grid">
          <a class="category-card" href="rare-coffee.html"><p class="eyebrow">01 / Selection</p><h3>Rare Coffee</h3><span class="view-link">Explore -></span></a>
          <a class="category-card" href="espresso.html"><p class="eyebrow">02 / Ritual</p><h3>Espresso</h3><span class="view-link">Explore -></span></a>
          <a class="category-card" href="signature-blends.html"><p class="eyebrow">03 / House style</p><h3>Signature Blends</h3><span class="view-link">Explore -></span></a>
          <a class="category-card" href="atelier.html"><p class="eyebrow">04 / Experience</p><h3>Visit the Atelier</h3><span class="view-link">Discover -></span></a>
        </div>
      </div>`;
    main.appendChild(section);
  });
}

function openDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  const backdrop = document.getElementById('backdrop');
  if (!drawer || !backdrop) return;

  document.querySelectorAll('.drawer').forEach((item) => item.classList.remove('open'));
  drawer.classList.add('open');
  backdrop.classList.add('visible');
  document.body.classList.add('locked');
}

function closeDrawers() {
  document.querySelectorAll('.drawer').forEach((item) => item.classList.remove('open'));
  const backdrop = document.getElementById('backdrop');
  if (backdrop) backdrop.classList.remove('visible');
  document.body.classList.remove('locked');
}

function openOverlay(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.classList.add('locked');
}

function closeOverlays() {
  document.querySelectorAll('.overlay').forEach((overlay) => overlay.classList.remove('open'));
  document.body.classList.remove('locked');
}

function fuzzyContains(text, query) {
  if (!text || !query) return false;
  const normalizedText = normalizeText(text);
  const normalizedQuery = normalizeText(query);

  if (normalizedText.includes(normalizedQuery)) return true;

  const tokens = normalizedText.split(' ');
  return tokens.some((token) => similarity(token, normalizedQuery) >= 0.75 || token.startsWith(normalizedQuery.slice(0, 3)));
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function similarity(a, b) {
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  if (!maxLen) return 0;
  return 1 - levenshtein(a, b) / maxLen;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix = Array.from({ length: b.length + 1 }, () => Array(a.length + 1).fill(0));

  for (let i = 0; i <= b.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[b.length][a.length];
}

function setupRevealObserver() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach((element) => element.classList.add('show'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  elements.forEach((element) => observer.observe(element));
  window.observeRevealElements = () => setupRevealObserver();
}

function buildCollections() {
  const collectionList = document.getElementById('collectionsList');
  if (!collectionList) return;

  const collections = [
    { title: 'The Morning Collection', description: 'Balanced favorites for slow, beautiful starts.', items: 4 },
    { title: 'The Espresso Collection', description: 'For silky shots, creamy milk drinks and deep comfort.', items: 3 },
    { title: 'The Rare Collection', description: 'Micro-lots and limited releases from exceptional origins.', items: 5 },
    { title: 'The Gift Collection', description: 'Curated boxes with premium tasting notes and thoughtful rituals.', items: 4 },
    { title: 'The Beginner Collection', description: 'Easy, rewarding coffees for a confident first step.', items: 3 },
    { title: 'The Coffee Connoisseur', description: 'Complex, expressive coffees for deeply curious palates.', items: 4 }
  ];

  collectionList.innerHTML = collections.map((collection) => `
    <article class="collection-card reveal">
      <div class="thumb"></div>
      <h3>${escapeHTML(collection.title)}</h3>
      <p>${escapeHTML(collection.description)}</p>
      <div class="pill-group">
        <span>${collection.items} coffees</span>
        <span>Curated</span>
      </div>
      <a class="view-link" href="shop.html">Explore collection →</a>
    </article>
  `).join('');
}

function setupHomePage() {
  const productsGrid = document.getElementById('productsGrid');
  if (productsGrid) {
    renderProductCards();
  }

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      const query = event.target.value.trim().toLowerCase();
      const results = document.getElementById('searchResults');
      if (!results) return;

      if (!query) {
        results.innerHTML = '<div class="empty-state"><div><h4>Search collection</h4><p>Type to explore products.</p></div></div>';
        return;
      }

      const matches = window.COFFEE_TRIP_PRODUCTS.filter((product) => {
        const haystack = [product.sku, product.name, product.category, product.specifications].join(' ').toLocaleLowerCase('ro-RO');
        return fuzzyContains(haystack, query);
      });

      results.innerHTML = matches.slice(0, 6).map((product) => `
        <button class="search-result" data-search-id="${product.id}">
          <span>
            <strong>${escapeHTML(product.name)}</strong>
            <small>${escapeHTML(product.sku)} · ${escapeHTML(product.category)} · ${escapeHTML(product.specifications)}</small>
          </span>
          <span>${getPriceLabel(product)}${getEstimatedPriceNote(product)}</span>
        </button>
      `).join('');

      results.querySelectorAll('[data-search-id]').forEach((button) => {
        button.addEventListener('click', () => {
          closeOverlays();
          window.location.href = `product.html?id=${button.dataset.searchId}`;
        });
      });
    });
  }
}

function initPage() {
  updateCounters();
  renderCart();
  renderWishlist();
  renderProductPage();
  buildCollections();
  renderCatalogFilters();
  setupHomePage();
  setupGlobalInteractions();
  ensureJourneyLinks();
  setupRevealObserver();
  if (window.CoffeeTripCatalog) window.CoffeeTripCatalog.hydrate();

  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hide'), 550);
  }

  document.getElementById('backdrop')?.addEventListener('click', closeDrawers);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawers();
      closeOverlays();
      const chat = document.getElementById('chatPanel');
      if (chat) chat.classList.remove('open');
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openOverlay('searchOverlay');
      document.getElementById('searchInput')?.focus();
    }
  });
}

document.addEventListener('coffeeTrip:authchange', () => {
  state.wishlist = loadStorage(WISHLIST_KEY, []);
  renderWishlist();
  updateCounters();
});

window.addEventListener('DOMContentLoaded', initPage);

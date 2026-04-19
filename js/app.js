/* =====================================================
   STATE & CONFIG
   ===================================================== */
let cart = [];
let activeFilter = 'all';

// Database Key
const DB_KEY = 'glacier_orders';

// Utility: Selectors
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

/* =====================================================
   ICE CREAM FLAVORS DATA
   ===================================================== */
const FLAVORS = [
  // FRUITY
  { id: 1, name: 'Wild Strawberry', category: 'fruity', price: 450, emoji: '🍓', gradient: 'background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%);', desc: 'Fresh local strawberries blended with sweet cream.' },
  { id: 2, name: 'Mango Alphonso', category: 'fruity', price: 450, emoji: '🥭', gradient: 'background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);', desc: 'Real Alphonso mangoes for a tropical burst.' },
  { id: 3, name: 'Zesty Blueberry', category: 'fruity', price: 480, emoji: '🫐', gradient: 'background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);', desc: 'Tangy and sweet wild blueberries in every scoop.' },
  { id: 4, name: 'Tropical Pineapple', category: 'fruity', price: 450, emoji: '🍍', gradient: 'background: linear-gradient(135deg, #fff1eb 0%, #ace0f9 100%);', desc: 'Zesty pineapple chunks for a refreshing treat.' },

  // NUTTY
  { id: 5, name: 'Roasted Pistachio', category: 'nutty', price: 550, emoji: '✨', gradient: 'background: linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%);', desc: 'Pure Mediterranean pistachios, roasted and salted.' },
  { id: 6, name: 'Hazelnut Crunch', category: 'nutty', price: 550, emoji: '🌰', gradient: 'background: linear-gradient(135deg, #e6e9f0 0%, #eef1f5 100%);', desc: 'Rich hazelnut praline with crunchy cookie bits.' },
  { id: 7, name: 'Almond Praline', category: 'nutty', price: 520, emoji: '🥜', gradient: 'background: linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%);', desc: 'Sweet honey-roasted almonds in creamy gelato.' },
  { id: 8, name: 'Walnut Brownie', category: 'nutty', price: 520, emoji: '🍪', gradient: 'background: linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%);', desc: 'Soft fudge brownies and crunchy walnuts.' },

  // CLASSIC
  { id: 9, name: 'Belgian Chocolate', category: 'classic', price: 450, emoji: '🍫', gradient: 'background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);', desc: 'Indulgent, 70% dark Belgian cocoa.' },
  { id: 10, name: 'Madagascar Vanilla', category: 'classic', price: 420, emoji: '🍦', gradient: 'background: linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%);', desc: 'Classic vanilla bean with real Madagascar pods.' },
  { id: 11, name: 'Cotton Candy', category: 'classic', price: 480, emoji: '🍭', gradient: 'background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);', desc: 'A carnival of sweetness with blue swirls.' },
  { id: 12, name: 'Caramel Swirl', category: 'classic', price: 480, emoji: '🍯', gradient: 'background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);', desc: 'Creamy gelato with thick caramel ribbons.' },

  // SPECIAL
  { id: 13, name: 'Lotus Biscoff', category: 'special', price: 650, emoji: '🥯', gradient: 'background: linear-gradient(135deg, #d299c2 0%, #fef9d7 100%);', desc: 'Crumbled Biscoff cookies in spiced biscuit cream.' },
  { id: 14, name: 'Oreo Overload', category: 'special', price: 600, emoji: '🍪', gradient: 'background: linear-gradient(135deg, #505285 0%, #585e92 12%, #65689f 25%, #7474b0 37%, #7e7ebb 50%, #8389c7 62%, #9795d4 75%, #a2a1dc 87%, #b5aee4 100%);', desc: 'Double-stuffed Oreo cookies and chocolate drizzle.' },
  { id: 15, name: 'Birthday Cake', category: 'special', price: 580, emoji: '🎂', gradient: 'background: linear-gradient(135deg, #fff1eb 0%, #ace0f9 100%);', desc: 'Funfetti sprinkles and cake batter swirls.' },
  { id: 16, name: 'Turkish Delight', category: 'special', price: 620, emoji: '🍬', gradient: 'background: linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%);', desc: 'Rose-infused gelato with pistachio bits.' }
];

/* =====================================================
   CORE RENDERING FUNCTIONS
   ===================================================== */
function renderMenuGrid(filter = 'all') {
  const grid = $('#menuGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = filter === 'all' ? FLAVORS : FLAVORS.filter(f => f.category === filter);

  filtered.forEach(flavor => {
    const card = el('div', 'flavor-card');
    card.setAttribute('data-aos', 'fade-up');
    card.innerHTML = `
      <div class="flavor-card-img" style="${flavor.gradient}">
        <span style="font-size:3.5rem;">${flavor.emoji}</span>
      </div>
      <div class="flavor-card-body">
        <h3 class="flavor-card-name">${flavor.name}</h3>
        <p class="flavor-card-desc">${flavor.desc}</p>
        <div class="flavor-card-footer">
          <span class="flavor-card-price">Rs. ${flavor.price}</span>
          <button class="add-btn" data-id="${flavor.id}" title="Add to Cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Re-bind buttons
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.getAttribute('data-id')));
    });
  });
}

function renderFeatured() {
  const grid = $('#featuredGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const featured = FLAVORS.slice(0, 4);

  featured.forEach(flavor => {
    const card = el('div', 'featured-card');
    card.setAttribute('data-aos', 'zoom-in');
    card.innerHTML = `
      <div class="featured-card-img">
        <div style="${flavor.gradient}; display:flex; align-items:center; justify-content:center;">
          <span style="font-size:4rem;">${flavor.emoji}</span>
        </div>
        <div class="featured-card-spotlight"></div>
      </div>
      <div class="featured-card-body">
        <div class="featured-card-tag">${flavor.category}</div>
        <h3 class="featured-card-name">${flavor.name}</h3>
        <p class="featured-card-desc">${flavor.desc}</p>
        <div class="featured-card-footer">
          <span class="featured-card-price">Rs. ${flavor.price}</span>
          <button class="featured-add-btn" onclick="addToCart(${flavor.id})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* =====================================================
   UI HELPERS - NAVBAR & NAVIGATION
   ===================================================== */
const navbar = $('#navbar');
const navLinks = $('#navLinks');
const hamburger = $('#hamburger');
const allNavLinks = $$('.nav-link');

function setupNavigation() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      navLinks?.classList.remove('open');
    });
  });
}

function updateActiveNavLink() {
  let current = '';
  const sections = $$('section');
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute('id');
    }
  });

  allNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
}

function setupFilters() {
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      renderMenuGrid(activeFilter);
    });
  });
}

/* =====================================================
   CART LOGIC
   ===================================================== */
function addToCart(flavorId) {
  if (!Auth.isAuthenticated()) {
    showToast('Please sign in to place an order! 🍨');
    if (window.openAuthModal) window.openAuthModal();
    return;
  }

  const flavor = FLAVORS.find(f => f.id === flavorId);
  if (!flavor) return;

  const existingItem = cart.find(item => item.id === flavorId);
  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({ ...flavor, qty: 1 });
  }

  updateCartUI();
  animateCartIcon();
  showToast(`${flavor.emoji} ${flavor.name} added to cart!`);
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = $('#cartCount');
  if (countEl) {
    countEl.textContent = count;
    countEl.style.display = count > 0 ? 'flex' : 'none';
  }
  renderCartSidebar();
  renderOrderSummary();
}

function renderCartSidebar() {
  const list = $('#cartItemsList');
  if (!list) return;
  list.innerHTML = '';

  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (cart.length === 0) {
    $('#cartEmpty').style.display = 'block';
    $('#cartFooter').style.display = 'none';
    return;
  }

  $('#cartEmpty').style.display = 'none';
  $('#cartFooter').style.display = 'block';

  cart.forEach(item => {
    const itemEl = el('div', 'cart-item');
    itemEl.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div style="font-size:0.8rem; color:var(--pink-primary); font-weight:600;">Rs. ${item.price} A- ${item.qty}</div>
      </div>
      <div class="cart-qty-ctrl">
        <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
      </div>
    `;
    list.appendChild(itemEl);
  });
  
  $('#cartSubtotal').textContent = `Rs. ${sub}`;
  $('#cartTotal').textContent = `Rs. ${sub + (sub >= 1000 ? 0 : 150)}`;
}

window.updateCartQty = function(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartUI();
};

function renderOrderSummary() {
  const list = $('#orderItemsList');
  if (!list) return;
  list.innerHTML = '';
  cart.forEach(item => {
    const div = document.createElement('div');
    div.style.cssText = "display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(0,0,0,0.05);";
    div.innerHTML = `
      <span>${item.name} <strong>x ${item.qty}</strong></span>
      <span>Rs. ${item.price * item.qty}</span>
    `;
    list.appendChild(div);
  });
}

function showToast(message) {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();
  const toast = el('div', 'toast-notification', message);
  toast.style.cssText = `position:fixed; bottom:100px; right:30px; background:linear-gradient(135deg, #ff4f87, #e0346e); color:white; padding:12px 20px; border-radius:50px; z-index:5000; box-shadow:0 10px 30px rgba(0,0,0,0.2); animation:slide-in 0.3s ease;`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function animateCartIcon() {
  const btn = $('#cartBtn');
  if (btn) { btn.style.transform = 'scale(1.2)'; setTimeout(() => btn.style.transform = '', 200); }
}

/* =====================================================
   INIT
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderMenuGrid('all');
  renderFeatured();
  setupNavigation();
  setupFilters();
  if (window.AOS) AOS.init({ duration: 800, once: true });
  updateCartUI();
  
  // Image fallbacks
  $$('.logo-img, .footer-logo').forEach(img => {
    img.addEventListener('error', () => { img.src = 'assets/images/logo.png'; });
  });
});

/* =====================================================
   GLOBAL ACCESS
   ===================================================== */
window.openAuthModal = function() {
  $('#authModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
};
window.closeAuthModal = function() {
  $('#authModal').style.display = 'none';
  document.body.style.overflow = '';
};
window.switchAuthMode = function(view) {
  $('#loginView').style.display = 'none';
  $('#registerView').style.display = 'none';
  $('#forgotPasswordView').style.display = 'none';
  $(`#${view}View`).style.display = 'block';
};
window.addToCart = addToCart;
window.showToast = showToast;

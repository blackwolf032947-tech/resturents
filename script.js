// ===== MENU DATA =====
const menuData = {
  bbq: [
    { name: "Chicken Tikka", oldPrice: 950, newPrice: 800, img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80&fit=crop", desc: "Tender marinated chicken grilled to perfection", rating: 4.8, popular: true },
    { name: "Seekh Kabab", oldPrice: 700, newPrice: 600, img: "https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85?w=400&q=80&fit=crop", desc: "Spiced minced meat kababs on charcoal", rating: 4.7, popular: true },
    { name: "Malai Boti", oldPrice: 1100, newPrice: 950, img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400&q=80&fit=crop", desc: "Creamy marinated chicken boti, melt in mouth", rating: 4.9, popular: true },
    { name: "Beef Boti", oldPrice: 1200, newPrice: 1050, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80&fit=crop", desc: "Premium beef boti with special spices", rating: 4.6 },
    { name: "Reshmi Kabab", oldPrice: 800, newPrice: 700, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80&fit=crop", desc: "Soft silky chicken kabab with herbs", rating: 4.5 },
    { name: "Chapli Kabab", oldPrice: 500, newPrice: 400, img: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&q=80&fit=crop", desc: "Peshawari style flat kabab with tomatoes", rating: 4.4 },
    { name: "Chicken Wings", oldPrice: 650, newPrice: 550, img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80&fit=crop", desc: "Smoky grilled wings with BBQ glaze", rating: 4.5 },
    { name: "Mix BBQ Platter", oldPrice: 2500, newPrice: 2100, img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80&fit=crop", desc: "Tikka + Boti + Seekh + Wings combo for 4", rating: 4.9, popular: true },
    { name: "Lamb Chops", oldPrice: 1800, newPrice: 1500, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80&fit=crop", desc: "Premium lamb chops with mint chutney", rating: 4.8 },
    { name: "Fish Tikka", oldPrice: 900, newPrice: 750, img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400&q=80&fit=crop", desc: "Fresh fish marinated in desi spices and grilled", rating: 4.3 },
    { name: "Bihari Kabab", oldPrice: 850, newPrice: 750, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80&fit=crop", desc: "Thin sliced marinated beef on skewers", rating: 4.6 },
    { name: "Chicken Sajji", oldPrice: 1600, newPrice: 1400, img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400&q=80&fit=crop", desc: "Whole roasted chicken Balochi style", rating: 4.7 }
  ],
  fastfood: [
    { name: "Zinger Burger", oldPrice: 550, newPrice: 450, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80&fit=crop", desc: "Crispy zinger patty with special sauce", rating: 4.7, popular: true },
    { name: "Beef Burger", oldPrice: 600, newPrice: 500, img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80&fit=crop", desc: "Juicy beef patty with cheese and veggies", rating: 4.6 },
    { name: "Club Sandwich", oldPrice: 450, newPrice: 380, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80&fit=crop", desc: "Triple-layer loaded club sandwich", rating: 4.5 },
    { name: "Chicken Shawarma", oldPrice: 350, newPrice: 280, img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80&fit=crop", desc: "Rolled shawarma with garlic sauce", rating: 4.8, popular: true },
    { name: "Loaded Fries", oldPrice: 400, newPrice: 320, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80&fit=crop", desc: "Crispy fries loaded with cheese and sauce", rating: 4.4 },
    { name: "Chicken Nuggets", oldPrice: 350, newPrice: 280, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80&fit=crop", desc: "Golden crispy nuggets with dip", rating: 4.3 },
    { name: "Pizza (Large)", oldPrice: 1200, newPrice: 999, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80&fit=crop", desc: "Loaded large pizza with premium toppings", rating: 4.7, popular: true },
    { name: "Chicken Roll", oldPrice: 300, newPrice: 250, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80&fit=crop", desc: "Spicy chicken roll with fresh veggies", rating: 4.2 },
    { name: "Hot Wings", oldPrice: 500, newPrice: 420, img: "https://images.unsplash.com/photo-1608039829572-9b1234ef1321?w=400&q=80&fit=crop", desc: "Fiery hot wings with blue cheese dip", rating: 4.6 },
    { name: "Pasta Alfredo", oldPrice: 550, newPrice: 450, img: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80&fit=crop", desc: "Creamy white sauce pasta with chicken", rating: 4.5 },
    { name: "Broast (Full)", oldPrice: 1100, newPrice: 950, img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80&fit=crop", desc: "Full crispy broast chicken with coleslaw", rating: 4.8, popular: true },
    { name: "French Fries", oldPrice: 250, newPrice: 200, img: "https://images.unsplash.com/photo-1630384060421-cb20aed44e80?w=400&q=80&fit=crop", desc: "Classic golden crispy french fries", rating: 4.1 }
  ],
  juice: [
    { name: "Fresh Orange Juice", oldPrice: 250, newPrice: 200, img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80&fit=crop", desc: "100% fresh squeezed orange juice", rating: 4.8, popular: true },
    { name: "Mango Shake", oldPrice: 300, newPrice: 250, img: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80&fit=crop", desc: "Thick creamy mango milkshake", rating: 4.9, popular: true },
    { name: "Strawberry Smoothie", oldPrice: 350, newPrice: 280, img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&q=80&fit=crop", desc: "Fresh strawberry blended smoothie", rating: 4.7 },
    { name: "Banana Shake", oldPrice: 250, newPrice: 200, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80&fit=crop", desc: "Rich creamy banana milkshake", rating: 4.5 },
    { name: "Watermelon Juice", oldPrice: 200, newPrice: 150, img: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400&q=80&fit=crop", desc: "Refreshing watermelon juice", rating: 4.6 },
    { name: "Pomegranate Juice", oldPrice: 350, newPrice: 300, img: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&q=80&fit=crop", desc: "Fresh anaar juice full of antioxidants", rating: 4.7 },
    { name: "Sugarcane Juice", oldPrice: 150, newPrice: 120, img: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80&fit=crop", desc: "Fresh gannay ka ras with lemon", rating: 4.4 },
    { name: "Mixed Fruit Juice", oldPrice: 300, newPrice: 250, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80&fit=crop", desc: "Blend of seasonal fresh fruits", rating: 4.6 },
    { name: "Mint Lemonade", oldPrice: 200, newPrice: 160, img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400&q=80&fit=crop", desc: "Cool minty lemon refresher", rating: 4.5, popular: true },
    { name: "Pineapple Juice", oldPrice: 280, newPrice: 220, img: "https://images.unsplash.com/photo-1587015990127-424b954b3257?w=400&q=80&fit=crop", desc: "Tropical pineapple freshly juiced", rating: 4.4 }
  ],
  icebar: [
    { name: "Chocolate Sundae", oldPrice: 400, newPrice: 320, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80&fit=crop", desc: "Rich chocolate ice cream sundae", rating: 4.8, popular: true },
    { name: "Mango Ice Cream", oldPrice: 250, newPrice: 200, img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&q=80&fit=crop", desc: "Creamy real mango ice cream", rating: 4.7 },
    { name: "Vanilla Scoop", oldPrice: 200, newPrice: 150, img: "https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=400&q=80&fit=crop", desc: "Classic vanilla bean ice cream", rating: 4.5 },
    { name: "Falooda Special", oldPrice: 450, newPrice: 380, img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80&fit=crop", desc: "Royal falooda with ice cream and vermicelli", rating: 4.9, popular: true },
    { name: "Strawberry Cone", oldPrice: 200, newPrice: 160, img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&q=80&fit=crop", desc: "Fresh strawberry ice cream cone", rating: 4.6 },
    { name: "Banana Split", oldPrice: 500, newPrice: 420, img: "https://images.unsplash.com/photo-1432457990754-c8b5f21da980?w=400&q=80&fit=crop", desc: "Classic banana split with 3 scoops", rating: 4.7 },
    { name: "Oreo Shake", oldPrice: 350, newPrice: 300, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80&fit=crop", desc: "Thick Oreo cookie milkshake", rating: 4.8, popular: true },
    { name: "Kulfi Special", oldPrice: 200, newPrice: 150, img: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&q=80&fit=crop", desc: "Traditional desi malai kulfi", rating: 4.6 },
    { name: "Ice Cream Cake", oldPrice: 1200, newPrice: 999, img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&q=80&fit=crop", desc: "Premium ice cream cake (serves 6)", rating: 4.9 },
    { name: "Cotton Candy Ice", oldPrice: 250, newPrice: 200, img: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=400&q=80&fit=crop", desc: "Fun cotton candy flavored ice cream", rating: 4.3 }
  ]
};

// ===== RENDER FOOD CARDS =====
function createFoodCard(item, category) {
  return `
    <div class="food-card reveal" data-name="${item.name}" data-category="${category}">
      <div class="food-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        ${item.popular ? '<span class="food-badge">🔥 Popular</span>' : ''}
        <div class="food-fav" onclick="this.classList.toggle('active')"><i class="fas fa-heart"></i></div>
      </div>
      <div class="food-body">
        <div class="food-meta">
          <span class="food-cat">${category.toUpperCase()}</span>
          <span class="food-rating"><i class="fas fa-star"></i> ${item.rating}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="food-desc">${item.desc}</p>
        <div class="food-footer">
          <div>
            <span class="old-price" style="font-size:0.85rem;">Rs. ${item.oldPrice.toLocaleString()}</span>
            <span class="food-price" style="color:var(--primary);">Rs. ${item.newPrice.toLocaleString()}</span>
          </div>
          <button class="add-cart-btn" onclick="addToCart('${item.name.replace(/'/g, "\\'")}', ${item.newPrice})" title="Add to cart"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    </div>
  `;
}

function renderMenuGrid(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = JSON.parse(localStorage.getItem('menu_' + category)) || menuData[category];
  container.innerHTML = items.map(item => createFoodCard(item, category)).join('');
  setTimeout(handleReveal, 50);
}

function renderPopular() {
  const grid = document.getElementById('popularGrid');
  if (!grid) return;
  const allItems = [];
  Object.keys(menuData).forEach(cat => {
    const items = JSON.parse(localStorage.getItem('menu_' + cat)) || menuData[cat];
    items.forEach(item => {
      if (item.popular) allItems.push({ ...item, category: cat });
    });
  });
  grid.innerHTML = allItems.map(item => createFoodCard(item, item.category)).join('');
  setTimeout(handleReveal, 50);
}

// ===== INIT MENUS =====
function initMenus() {
  try {
    const j = JSON.parse(localStorage.getItem('menu_juice'));
    if (j && j.length === 1 && j[0].name === "Mango Shake") {
      localStorage.removeItem('menu_bbq');
      localStorage.removeItem('menu_fastfood');
      localStorage.removeItem('menu_juice');
      localStorage.removeItem('menu_icebar');
    }
  } catch(e) {}

  renderMenuGrid('bbqGrid', 'bbq');
  renderMenuGrid('fastfoodGrid', 'fastfood');
  renderMenuGrid('juiceGrid', 'juice');
  renderMenuGrid('icebarGrid', 'icebar');
  renderPopular();
}

// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const progressBar = document.getElementById('sliderProgress');
let sliderInterval;

function goToSlide(index) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  resetProgress();
}

function nextSlide() {
  goToSlide((currentSlide + 1) % slides.length);
}

function prevSlide() {
  goToSlide((currentSlide - 1 + slides.length) % slides.length);
}

function resetProgress() {
  if (progressBar) {
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    setTimeout(() => {
      progressBar.style.transition = 'width 5s linear';
      progressBar.style.width = '100%';
    }, 50);
  }
}

function startSlider() {
  sliderInterval = setInterval(nextSlide, 5000);
  resetProgress();
}

document.getElementById('nextSlide')?.addEventListener('click', () => {
  clearInterval(sliderInterval);
  nextSlide();
  startSlider();
});

document.getElementById('prevSlide')?.addEventListener('click', () => {
  clearInterval(sliderInterval);
  prevSlide();
  startSlider();
});

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(sliderInterval);
    goToSlide(parseInt(dot.dataset.index));
    startSlider();
  });
});

// ===== HEADER SCROLL =====
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
});

// ===== HAMBURGER =====
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('navMenu')?.classList.toggle('active');
});

// ===== SEARCH OVERLAY =====
document.getElementById('searchToggleBtn')?.addEventListener('click', () => {
  document.getElementById('searchOverlay')?.classList.add('active');
  document.getElementById('searchInput')?.focus();
});

document.getElementById('searchClose')?.addEventListener('click', () => {
  document.getElementById('searchOverlay')?.classList.remove('active');
});

document.getElementById('searchInput')?.addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  const container = document.getElementById('searchSuggestions');
  if (!container) return;
  if (!q) { container.innerHTML = ''; return; }

  const results = [];
  Object.keys(menuData).forEach(cat => {
    const items = JSON.parse(localStorage.getItem('menu_' + cat)) || menuData[cat];
    items.forEach(item => {
      if (item.name.toLowerCase().includes(q)) {
        results.push({ ...item, category: cat });
      }
    });
  });

  container.innerHTML = results.slice(0, 8).map(item => `
    <div class="suggestion-item" onclick="document.getElementById('searchOverlay').classList.remove('active'); document.getElementById('${item.category}').scrollIntoView({behavior:'smooth'})">
      <img src="${item.img}" width="60" height="60" style="border-radius:10px;object-fit:cover" alt="${item.name}" />
      <div>
        <strong>${item.name}</strong>
        <div style="font-size:0.8rem;color:var(--muted-foreground)">${item.category.toUpperCase()} · Rs. ${item.newPrice}</div>
      </div>
    </div>
  `).join('');
});

// ===== INLINE SEARCH (Popular Section) =====
document.getElementById('popularSearch')?.addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  const dropdown = document.getElementById('popularSearchDropdown');
  if (!dropdown) return;

  if (!q) {
    dropdown.innerHTML = '';
    dropdown.style.display = 'none';
    renderPopular();
    return;
  }

  const results = [];
  Object.keys(menuData).forEach(cat => {
    const items = JSON.parse(localStorage.getItem('menu_' + cat)) || menuData[cat];
    items.forEach(item => {
      if (item.name.toLowerCase().includes(q)) {
        results.push({ ...item, category: cat });
      }
    });
  });

  if (results.length > 0) {
    dropdown.style.display = 'block';
    dropdown.innerHTML = results.slice(0, 6).map(item => `
      <div class="suggestion-item" onclick="document.getElementById('${item.category}').scrollIntoView({behavior:'smooth'}); document.getElementById('popularSearchDropdown').style.display='none';">
        <img src="${item.img}" width="50" height="50" style="border-radius:8px;object-fit:cover" alt="${item.name}" />
        <div>
          <strong>${item.name}</strong>
          <span style="font-size:0.75rem;color:var(--muted-foreground);display:block">${item.category.toUpperCase()} · Rs. ${item.newPrice}</span>
        </div>
      </div>
    `).join('');
  } else {
    dropdown.style.display = 'block';
    dropdown.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--muted-foreground)">No dishes found</p>';
  }

  // Filter the popular grid
  const grid = document.getElementById('popularGrid');
  if (grid) {
    const allItems = [];
    Object.keys(menuData).forEach(cat => {
      const items = JSON.parse(localStorage.getItem('menu_' + cat)) || menuData[cat];
      items.forEach(item => {
        if (item.name.toLowerCase().includes(q)) allItems.push({ ...item, category: cat });
      });
    });
    grid.innerHTML = allItems.length > 0
      ? allItems.map(item => createFoodCard(item, item.category)).join('')
      : '<p style="text-align:center;grid-column:1/-1;padding:3rem;color:var(--muted-foreground);font-size:1.25rem">No dishes found for "' + this.value + '"</p>';
    setTimeout(handleReveal, 50);
  }
});

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
  if (e.key === '/') {
    e.preventDefault();
    document.getElementById('popularSearch')?.focus();
  }
  if (e.key === 'Escape') {
    document.getElementById('searchOverlay')?.classList.remove('active');
  }
});

// ===== PROMO CARD STACK =====
let promoOrder = [1, 2, 3];
document.getElementById('promoNextBtn')?.addEventListener('click', () => {
  const cards = document.querySelectorAll('.promo-card');
  promoOrder.push(promoOrder.shift());
  cards.forEach((card, i) => {
    const pos = promoOrder.indexOf(i + 1);
    card.style.zIndex = 3 - pos;
    card.style.transform = `translateY(${-pos * 30}px) scale(${1 - pos * 0.05})`;
    card.style.opacity = 1 - pos * 0.2;
  });
});

// ===== SCROLL REVEAL =====
function handleReveal() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleReveal);
window.addEventListener('load', handleReveal);

// ===== TOAST & CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem('dawatCart')) || [];

function showToast(msg) {
  const toast = document.getElementById('cartToast');
  const msgEl = document.getElementById('cartToastMsg');
  if (!toast || !msgEl) return;
  msgEl.textContent = msg;
  toast.classList.add('active');
  setTimeout(() => toast.classList.remove('active'), 2500);
}

function addToCart(itemName, itemPrice) {
  const existingItem = cart.find(item => item.name === itemName);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ name: itemName, price: itemPrice, qty: 1 });
  }
  localStorage.setItem('dawatCart', JSON.stringify(cart));
  updateCartDisplay();
  showToast(`✓ ${itemName} added to cart!`);
}

function removeFromCart(itemName) {
  cart = cart.filter(item => item.name !== itemName);
  localStorage.setItem('dawatCart', JSON.stringify(cart));
  updateCartDisplay();
}

function updateCartDisplay() {
  const cartDisplay = document.getElementById('cartDisplay');
  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartTotal = document.getElementById('cartTotal');

  if (!cartDisplay || !cartItems) return;

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    cartItems.innerHTML = '';
  } else {
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div style="flex:1;">
          <span class="cart-item-name" style="display:block;">${item.name}</span>
          <small style="color: var(--muted-foreground);">Qty: ${item.qty} &times; Rs. ${item.price}</small>
        </div>
        <div style="display:flex; align-items:center; gap:1rem;">
          <span class="cart-item-price">Rs. ${(item.price * item.qty).toLocaleString()}</span>
          <button class="cart-del-btn" onclick="removeFromCart('${item.name.replace(/'/g, "\\'")}')" title="Remove item"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.textContent = `Rs. ${total.toLocaleString()}`;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = totalItems;
}

// Toggle cart display
document.getElementById('floatingCartBtn')?.addEventListener('click', () => {
  const cartDisplay = document.getElementById('cartDisplay');
  cartDisplay?.classList.toggle('active');
});

// Toggle cart display on mobile and desktop
document.addEventListener('keydown', (e) => {
  if (e.key === 'c' && e.ctrlKey) {
    e.preventDefault();
    const cartDisplay = document.getElementById('cartDisplay');
    cartDisplay?.classList.toggle('active');
  }
});

// ===== SCROLL TO TOP =====
document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== FOOTER YEAR =====
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 200;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// ===== WHATSAPP CHECKOUT =====
function checkoutWhatsApp() {
  if (!cart || cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  
  let message = "Hello! I would like to place an order:\n\n";
  let total = 0;
  
  cart.forEach((item, index) => {
    let itemTotal = item.price * item.qty;
    total += itemTotal;
    message += `${index + 1}. ${item.name} - ${item.qty}x (Rs. ${itemTotal})\n`;
  });
  
  message += `\n*Total:* Rs. ${total.toLocaleString()}\n\nPlease confirm my order.`;
  
  const phoneNumber = "923294737055";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initMenus();
  startSlider();
  updateCartDisplay();

  // Attach checkout event listeners
  const checkoutBtn = document.querySelector('.cart-checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkoutWhatsApp);
  }

  const orderBtn = document.querySelector('.order-btn');
  if (orderBtn) {
    orderBtn.addEventListener('click', checkoutWhatsApp);
  }
});

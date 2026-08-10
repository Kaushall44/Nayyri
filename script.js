// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1200);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== PRODUCT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      if (match) {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
        card.style.display = '';
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => { if (!match) card.style.display = 'none'; }, 400);
      }
    });
  });
});

// ===== CART =====
let cart = [];

const cartSidebar = document.getElementById('cart-sidebar');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartCount = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartFooter = document.getElementById('cart-footer');

function openCart() {
  cartSidebar.classList.add('open');
  cartBackdrop.classList.add('visible');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartBackdrop.classList.remove('visible');
  document.body.style.overflow = '';
}

document.getElementById('cart-icon').addEventListener('click', (e) => {
  e.preventDefault();
  openCart();
});
document.getElementById('close-cart').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

function renderCart() {
  cartCount.textContent = cart.length;
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your bag is empty.</p>';
    cartFooter.style.display = 'none';
    return;
  }
  cartFooter.style.display = 'block';
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalEl.textContent = '₹' + total.toLocaleString('en-IN');
  cartItemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
      </div>
      <button class="cart-item-remove" data-idx="${idx}"><i class="fa-solid fa-trash"></i></button>
    </div>
  `).join('');

  cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      cart.splice(parseInt(btn.dataset.idx), 1);
      renderCart();
    });
  });
}

document.querySelectorAll('.btn-add-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    cart.push({ name, price });
    renderCart();
    openCart();

    // Flash animation on button
    btn.textContent = 'Added!';
    btn.style.background = '#2ecc71';
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.style.background = '';
    }, 1200);
  });
});

// WhatsApp checkout
document.getElementById('checkout-btn').addEventListener('click', (e) => {
  e.preventDefault();
  if (cart.length === 0) return;
  const items = cart.map(i => `• ${i.name} — ₹${i.price.toLocaleString('en-IN')}`).join('\n');
  const total = cart.reduce((s, i) => s + i.price, 0);
  const msg = `Hello Nayyri! I'd like to order:\n\n${items}\n\nTotal: ₹${total.toLocaleString('en-IN')}\n\nPlease confirm availability.`;
  const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

// ===== CONTACT FORM =====
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  btn.textContent = 'Sent! ✓';
  btn.style.background = '#2ecc71';
  setTimeout(() => {
    btn.textContent = 'Send Enquiry';
    btn.style.background = '';
    e.target.reset();
  }, 2500);
});

// ===== SMOOTH NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

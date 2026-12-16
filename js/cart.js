import { PRODUCT } from './data.js';
import { money } from './components.js';

let cart = { q: 0 };

function loadCart() {
  try {
    const s = JSON.parse(localStorage.getItem('maikeny-cart') || 'null');
    if (s && s.q > 0) cart = s;
  } catch (e) {}
}

function saveCart() {
  try {
    localStorage.setItem('maikeny-cart', JSON.stringify(cart));
  } catch (e) {}
}

export function renderCart() {
  const countEl = document.getElementById('count');
  const itemsEl = document.getElementById('items');
  const totalEl = document.getElementById('total');
  const checkoutBtn = document.getElementById('checkout');
  if (!countEl || !itemsEl) return;

  countEl.textContent = cart.q;
  countEl.classList.add('bump');
  setTimeout(() => countEl.classList.remove('bump'), 250);

  if (!cart.q) {
    itemsEl.innerHTML = `<div class="empty"><img src="assets/flower.png" alt=""><p>Tu carrito está vacío.<br>Agrega tu perfume Maikeny.</p></div>`;
  } else {
    itemsEl.innerHTML = `
      <div class="line">
        <img src="${PRODUCT.img}" alt="${PRODUCT.name}">
        <div>
          <h4>${PRODUCT.name}</h4>
          <small>${PRODUCT.size}</small>
          <div class="qty">
            <button data-a="-" aria-label="Menos">−</button>
            <output>${cart.q}</output>
            <button data-a="+" aria-label="Más">+</button>
          </div>
        </div>
        <div>
          <div class="lp">${money(PRODUCT.price * cart.q)}</div>
          <button class="rm" data-a="x">Quitar</button>
        </div>
      </div>`;
  }

  totalEl.textContent = money(PRODUCT.price * cart.q);
  checkoutBtn.disabled = !cart.q;
  checkoutBtn.style.opacity = cart.q ? 1 : 0.5;
  saveCart();
}

export function addToCart(qty = 1) {
  cart.q = Math.min(20, cart.q + qty);
  renderCart();
  openCart();
}

export function openCart() {
  document.getElementById('drawer')?.classList.add('on');
  document.getElementById('scrim')?.classList.add('on');
}

export function closeCart() {
  document.getElementById('drawer')?.classList.remove('on');
  document.getElementById('scrim')?.classList.remove('on');
}

export function openModal() {
  if (!cart.q) return;
  closeCart();
  const modal = document.getElementById('modal');
  document.getElementById('formView').hidden = false;
  document.getElementById('okView').hidden = true;
  document.getElementById('sumQ').textContent = cart.q + (cart.q > 1 ? ' productos' : ' producto');
  document.getElementById('sumT').textContent = money(PRODUCT.price * cart.q);
  modal.classList.add('on');
  document.getElementById('scrim').classList.add('on');
}

export function closeModal() {
  document.getElementById('modal')?.classList.remove('on');
  if (!document.getElementById('drawer')?.classList.contains('on')) {
    document.getElementById('scrim')?.classList.remove('on');
  }
}

export function initCartShell() {
  loadCart();

  document.getElementById('items')?.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === '+') cart.q = Math.min(20, cart.q + 1);
    if (a === '-') cart.q = Math.max(0, cart.q - 1);
    if (a === 'x') cart.q = 0;
    renderCart();
  });

  document.getElementById('openCart')?.addEventListener('click', openCart);
  document.getElementById('closeCart')?.addEventListener('click', closeCart);
  document.getElementById('scrim')?.addEventListener('click', () => {
    closeCart();
    closeModal();
  });
  document.getElementById('checkout')?.addEventListener('click', openModal);
  document.getElementById('closeModal')?.addEventListener('click', closeModal);
  document.getElementById('okClose')?.addEventListener('click', closeModal);

  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCart();
      closeModal();
    }
  });

  document.getElementById('form')?.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['fn', 'ft', 'fa'].forEach(id => {
      const f = document.getElementById(id);
      const bad = !f.value.trim();
      f.style.borderColor = bad ? '#d5486a' : '';
      if (bad) ok = false;
    });
    if (!ok) return;
    document.getElementById('okTitle').textContent =
      '¡Gracias, ' + document.getElementById('fn').value.trim().split(' ')[0] + '!';
    document.getElementById('formView').hidden = true;
    document.getElementById('okView').hidden = false;
    cart.q = 0;
    renderCart();
  });

  renderCart();
}

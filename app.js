/* ============================================================
   FRANGO KING — app.js
   Módulos: Menu · Carrinho · Modal · Checkout WhatsApp ·
   Lightbox · Status de funcionamento · Toast
   ============================================================ */

'use strict';

/* ---------- Config ---------- */
const CONFIG = {
  whatsapp: '554384029196',
  store: 'Frango King',
  minOrder: 10,
  hours: { open: 18.5, close: 23, openDays: [1, 2, 3, 4, 5, 6] }, // seg a sáb
};

/* ---------- Dados do cardápio ---------- */
const ICONS = {
  chicken: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2C9 2 7 4 7 7c0 1.5.5 2.5 1.3 3.4C6.8 11.6 6 13.5 6 15.5 6 19 8.7 22 12 22s6-3 6-6.5c0-2-.8-3.9-2.3-5.1C16.5 9.5 17 8.5 17 7c0-3-2-5-5-5Z" fill="#fff" opacity="0.95"/></svg>`,
  combo: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="10" width="7" height="10" rx="1.5" fill="#fff" opacity="0.95"/><path d="M14 4c-2.5 0-4 1.8-4 4.2C10 12 12 14 12 17c0 2 1.5 3 3 3s3-1 3-3c0-3 2-5 2-8.8C20 5.8 17.8 4 15.5 4 15 4 14.5 4 14 4Z" fill="#fff" opacity="0.95"/></svg>`,
  polenta: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="2" fill="#fff" opacity="0.95"/><path d="M4 10h16" stroke="#FFB90C" stroke-width="1.4"/></svg>`,
  onion: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="#fff" opacity="0.95"/><circle cx="12" cy="13" r="4.2" fill="none" stroke="#FFB90C" stroke-width="1.4"/></svg>`,
  fries: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="8" width="3" height="12" rx="1" fill="#fff" opacity="0.95"/><rect x="10.5" y="4" width="3" height="16" rx="1" fill="#fff" opacity="0.95"/><rect x="16" y="9" width="3" height="11" rx="1" fill="#fff" opacity="0.95"/></svg>`,
  sauce: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3V3Z" fill="#fff" opacity="0.95"/></svg>`,
  drink: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 3h14l-1.2 4.5H6.2L5 3Z" fill="#fff" opacity="0.95"/><path d="M7.2 8.2h9.6l-1 12a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8l-1-12Z" fill="#fff" opacity="0.95"/></svg>`,
};

const MENU = {
  combos: [
    { id: 'c1', name: 'Frango Frito Crocante', desc: 'Coxa sobre coxa, cortado estilo americano, empanado crocante.', price: 15.00, icon: 'chicken', tagFrom: true, photo: 'images/produto-2.webp' },
    { id: 'c2', name: 'Combo Casal', tag: '2 pessoas', desc: '1 caixa de frango frito crocante + porção de batata frita + 2 latas de Coca-Cola 350ml.', price: 49.99, icon: 'combo', photo: 'images/produto-3.webp' },
    { id: 'c3', name: 'Combo Econômico', tag: '2 pessoas', desc: 'Frango frito crocante + batata frita crocante.', price: 40.00, icon: 'combo', photo: 'images/produto-4.webp' },
    { id: 'c5', name: 'Combo Especial', tag: '4 pessoas', desc: 'Frango frito crocante + batata frita + polenta frita + Guaraná 2L.', price: 69.99, icon: 'combo', photo: 'images/produto-5.webp' },
    { id: 'c6', name: 'Combo Família Grande', tag: 'até 4 pessoas', desc: '2 caixas de frango frito crocante + caixa de batata frita + Coca-Cola 2 litros.', price: 85.00, icon: 'combo', photo: 'images/produto-6.webp' },
    { id: 'c7', name: 'Combo 2 Caixas de Frango', tag: '4 pessoas', desc: '2 caixas de frango frito crocante.', price: 49.99, icon: 'combo', photo: 'images/produto-7.webp' },
  ],
  porcoes: [
    { id: 'p1', name: 'Polenta Frita Crocante', desc: 'Porção de 500g de polenta frita crocante.', price: 15.00, icon: 'polenta', photo: 'images/produto-8.webp' },
    { id: 'p2', name: 'Anéis de Cebola', tag: '2 pessoas', desc: 'Porção de 500g de anéis de cebola crocantes.', price: 25.00, icon: 'onion', photo: 'images/produto-9.webp' },
    { id: 'p3', name: 'Batata Frita Crocante', tag: '2 pessoas', desc: 'Porção de 500g de batata frita crocante.', price: 15.00, icon: 'fries', photo: 'images/produto-10.webp' },
  ],
  molhos: [
    { id: 'm1', name: 'Molho Barbecue', desc: 'Pote 30ml', price: 0.99, icon: 'sauce', photo: 'images/produto-11.webp' },
    { id: 'm2', name: 'Creme de Pimenta', desc: 'Pote 30ml', price: 0.99, icon: 'sauce', photo: 'images/produto-12.webp' },
    { id: 'm3', name: 'Molho Verde', desc: 'Pote 30ml', price: 0.99, icon: 'sauce', photo: 'images/produto-13.webp' },
  ],
  bebidas: [
    { id: 'b1', name: 'Coca-Cola Lata', desc: 'Lata 350ml gelada.', price: 6.00, icon: 'drink', photo: 'images/refri-coca-lata.webp' },
    { id: 'b2', name: 'Guaraná Lata', desc: 'Lata 350ml gelada.', price: 6.00, icon: 'drink', photo: 'images/refri-guarana-lata.webp' },
    { id: 'b3', name: 'Coca-Cola 600ml', desc: 'Garrafa 600ml gelada.', price: 8.00, icon: 'drink', photo: 'images/refri-coca-600ml.webp' },
    { id: 'b4', name: 'Coca-Cola 2L', desc: 'Garrafa 2 litros gelada.', price: 12.00, icon: 'drink', photo: 'images/refri-coca-2l.webp' },
    { id: 'b5', name: 'Guaraná 2L', desc: 'Garrafa 2 litros gelada.', price: 12.00, icon: 'drink', photo: 'images/refri-guarana-2l.webp' },
  ],
};

/* ---------- Estado ---------- */
const cart = {};          // id -> { item, qty }
const displayQty = {};    // quantidade selecionada no card antes de adicionar

const allItems = {};
Object.values(MENU).flat().forEach((it) => { allItems[it.id] = it; });

/* ---------- Helpers ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function lsGet(key) {
  try {
    return (typeof window !== 'undefined' && window.localStorage) ? window.localStorage.getItem(key) : null;
  } catch (e) { return null; }
}
function lsSet(key, value) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) window.localStorage.setItem(key, value);
  } catch (e) { /* sem armazenamento */ }
}

function formatBRL(v) {
  return v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ---------- Render do menu ---------- */
function itemCardHtml(item) {
  const visual = item.photo
    ? `<img src="${esc(item.photo)}" alt="${esc(item.name)}" width="400" height="400" loading="lazy" decoding="async">`
    : ICONS[item.icon];
  return `
    <article class="item-card">
    <div class="item-visual" data-lightbox-id="${esc(item.id)}">
      ${item.tag ? `<span class="badge-people">${esc(item.tag)}</span>` : ''}
      ${visual}
    </div>
    <div class="item-body">
      <h4>${esc(item.name)}</h4>
      <p>${esc(item.desc)}</p>
      <div class="item-foot">
        <div class="price">R$ ${formatBRL(item.price)}${item.tagFrom ? '<small>a partir de</small>' : ''}</div>
        <div class="qty-add">
          <div class="qty-box" aria-label="Quantidade de ${esc(item.name)}">
            <button type="button" data-act="minus" data-id="${esc(item.id)}" aria-label="Diminuir quantidade">−</button>
            <span id="qty-${esc(item.id)}" aria-live="polite">1</span>
            <button type="button" data-act="plus" data-id="${esc(item.id)}" aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="button" class="add-btn" id="add-${esc(item.id)}" data-id="${esc(item.id)}">Adicionar</button>
        </div>
      </div>
    </div>
    </article>`;
}

/* ---------- Render do menu ---------- */
function sauceCardHtml(item) {
  const visual = item.photo
    ? `<img src="${esc(item.photo)}" alt="${esc(item.name)}" width="72" height="72" loading="lazy" decoding="async">`
    : (ICONS[item.icon] || ICONS.chicken);
  return `
    <div class="sauce-card">
    <div class="sauce-photo" data-lightbox-id="${esc(item.id)}">
      ${visual}
    </div>
    <h4 data-lightbox-id="${esc(item.id)}">${esc(item.name)}</h4>
    <p>${esc(item.desc)}</p>
    <div class="item-foot">
      <div class="price">R$ ${formatBRL(item.price)}</div>
      <div class="qty-add">
        <div class="qty-box" aria-label="Quantidade de ${esc(item.name)}">
          <button type="button" data-act="minus" data-id="${esc(item.id)}" aria-label="Diminuir quantidade">−</button>
          <span id="qty-${esc(item.id)}" aria-live="polite">1</span>
          <button type="button" data-act="plus" data-id="${esc(item.id)}" aria-label="Aumentar quantidade">+</button>
        </div>
        <button type="button" class="add-btn" id="add-${esc(item.id)}" data-id="${esc(item.id)}">Adicionar</button>
      </div>
    </div>
    </div>`;
}

function renderMenu() {
  ['combos', 'porcoes', 'bebidas', 'molhos'].forEach((cat) => {
    const grid = $('#grid-' + cat);
    if (grid) grid.innerHTML = '';
  });
  const menu = getMenu();
  renderQuickNav(menu);
  menu.combos.forEach((it) => { $('#grid-combos').insertAdjacentHTML('beforeend', itemCardHtml(it)); });
  menu.porcoes.forEach((it) => { $('#grid-porcoes').insertAdjacentHTML('beforeend', itemCardHtml(it)); });
  menu.bebidas.forEach((it) => { $('#grid-bebidas').insertAdjacentHTML('beforeend', sauceCardHtml(it)); });
  menu.molhos.forEach((it) => { $('#grid-molhos').insertAdjacentHTML('beforeend', sauceCardHtml(it)); });
  rebuildAllItems();
  Object.keys(allItems).forEach((id) => { displayQty[id] = 1; });
}

/* ---------- Navegação rápida por categoria ---------- */
const MENU_CAT_NAV = [
  ['combos', 'Combos'],
  ['porcoes', 'Porções'],
  ['bebidas', 'Bebidas'],
  ['molhos', 'Molhos'],
];

function renderQuickNav(menu) {
  const nav = $('#menu-quicknav');
  if (!nav) return;
  nav.innerHTML = MENU_CAT_NAV
    .filter(([cat]) => menu[cat] && menu[cat].length)
    .map(([cat, label]) => `<a class="menu-chip" href="#cat-${cat}">${label}</a>`)
    .join('');
}

/* ---------- Quantidade + adicionar ---------- */
function setDisplayQty(id, qty) {
  displayQty[id] = Math.max(1, qty);
  const span = $(`#qty-${id}`);
  if (span) span.textContent = displayQty[id];
}

function addToCart(id, qtyOverride) {
  const item = allItems[id];
  if (!item) return;
  const qty = qtyOverride || displayQty[id] || 1;
  cart[id] = cart[id] ? { item, qty: cart[id].qty + qty } : { item, qty };

  const btn = $(`#add-${id}`);
  if (btn) {
    btn.textContent = 'Adicionado ✓';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = 'Adicionar';
      btn.classList.remove('added');
    }, 1200);
  }
  setDisplayQty(id, 1);
  updateCartBar();
  bumpCart();
  if (qtyOverride) showToast(`${item.name} adicionado ao pedido ✓`);
}

function bumpCart() {
  const fc = $('#floating-cart');
  if (!fc) return;
  fc.classList.add('bump');
  fc.addEventListener('animationend', () => fc.classList.remove('bump'), { once: true });
}

document.addEventListener('click', (e) => {
  const actBtn = e.target.closest('button[data-act]');
  if (actBtn) {
    const { id } = actBtn.dataset;
    setDisplayQty(id, displayQty[id] + (actBtn.dataset.act === 'plus' ? 1 : -1));
    return;
  }

  const addBtn = e.target.closest('.add-btn');
  if (addBtn) {
    addToCart(addBtn.dataset.id);
    return;
  }

  const trigger = e.target.closest('[data-lightbox-id]');
  if (trigger && !e.target.closest('.qty-add')) {
    openLightbox(trigger.dataset.lightboxId);
  }
});

/* ---------- Lightbox ---------- */
const lightboxModal = $('#lightbox-modal');

function openLightbox(id) {
  const item = allItems[id];
  if (!item) return;
  const tag = item.tag || (item.icon === 'sauce' ? 'Molho da casa' : item.icon === 'drink' ? 'Bebida gelada' : 'Item do cardápio');
  $('#lightbox-visual').innerHTML = item.photo
    ? `<img src="${esc(item.photo)}" alt="${esc(item.name)}" decoding="async">`
    : ICONS[item.icon];
  $('#lightbox-tag').textContent = tag;
  $('#lightbox-name').textContent = item.name;
  $('#lightbox-desc').textContent = item.desc;
  $('#lightbox-price').textContent = `R$ ${formatBRL(item.price)}${item.tagFrom ? ' · a partir de' : ''}`;
  $('#lightbox-add').dataset.id = item.id;
  openModalEl(lightboxModal);
  $('#lightbox-close').focus();
}

$('#lightbox-close').addEventListener('click', () => closeModalEl(lightboxModal));
$('#lightbox-add').addEventListener('click', () => {
  addToCart($('#lightbox-add').dataset.id, 1);
  closeModalEl(lightboxModal);
});

/* ---------- Carrinho ---------- */
const CART_KEY = 'fk_cart';

function cartCount() {
  return Object.values(cart).reduce((sum, { qty }) => sum + qty, 0);
}
function cartTotal() {
  return Object.values(cart).reduce((sum, { item, qty }) => sum + item.price * qty, 0);
}

function saveCart() {
  const data = Object.values(cart).map(({ item, qty }) => ({ id: item.id, qty }));
  lsSet(CART_KEY, JSON.stringify(data));
}

function loadCart() {
  try {
    const raw = JSON.parse(lsGet(CART_KEY) || 'null');
    if (!Array.isArray(raw)) return;
    raw.forEach((entry) => {
      const item = allItems[entry.id];
      if (item && Number.isFinite(entry.qty) && entry.qty > 0) {
        cart[entry.id] = { item, qty: Math.floor(entry.qty) };
      }
    });
  } catch (e) { /* carrinho salvo inválido */ }
}

function updateCartBar() {
  const count = cartCount();
  const total = cartTotal();
  $('#cart-count').textContent = count;
  $('#cart-label').textContent = `${count} ${count === 1 ? 'item' : 'itens'} · R$ ${formatBRL(total)}`;
  $('#floating-cart').classList.toggle('show', count > 0);
  $('#wa-fab').classList.toggle('hidden', count > 0);
  saveCart();
}

function renderCartView() {
  const ids = Object.keys(cart);
  const list = $('#cart-items-list');
  if (ids.length === 0) {
    list.innerHTML = '<p class="cart-empty-msg">Seu carrinho está vazio.</p>';
  } else {
    list.innerHTML = ids.map((id) => {
      const { item, qty } = cart[id];
      return `
        <div class="cart-line">
          <div class="cart-line-info">
            <h4>${esc(item.name)}${item.tag ? ` <span>(${esc(item.tag)})</span>` : ''}</h4>
            <p>R$ ${formatBRL(item.price)} cada · subtotal R$ ${formatBRL(item.price * qty)}</p>
          </div>
          <div class="cart-line-qty">
            <button type="button" data-cart-act="minus" data-cart-id="${esc(id)}" aria-label="Diminuir ${esc(item.name)}">−</button>
            <span>${qty}</span>
            <button type="button" data-cart-act="plus" data-cart-id="${esc(id)}" aria-label="Aumentar ${esc(item.name)}">+</button>
          </div>
          <button type="button" class="cart-line-remove" data-cart-act="remove" data-cart-id="${esc(id)}" aria-label="Remover ${esc(item.name)}">🗑</button>
        </div>`;
    }).join('');
  }
  $('#cart-modal-total').textContent = `R$ ${formatBRL(cartTotal())}`;

  const min = orderMin();
  const belowMin = ids.length > 0 && min > 0 && cartTotal() < min;
  const hint = $('#min-order-hint');
  if (hint) {
    if (belowMin) {
      hint.hidden = false;
      hint.innerHTML = `Pedido mínimo: <b>R$ ${formatBRL(min)}</b>. Faltam <b>R$ ${formatBRL(min - cartTotal())}</b> para confirmar.`;
    } else {
      hint.hidden = true;
      hint.innerHTML = '';
    }
  }
  $('#go-to-checkout').disabled = ids.length === 0 || belowMin;
  renderCheckoutSummary();
}

/* ---------- Resumo do pedido (checkout) ---------- */
function renderCheckoutSummary() {
  const box = $('#checkout-summary');
  if (!box) return;
  const ids = Object.keys(cart);
  if (ids.length === 0) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  const count = cartCount();
  box.hidden = false;
  box.innerHTML = `
    <div class="ck-summary-head">
      <span>Seu pedido</span>
      <b>${count} ${count === 1 ? 'item' : 'itens'}</b>
    </div>
    <ul class="ck-summary-list">
      ${ids.map((id) => {
        const { item, qty } = cart[id];
        return `<li><span>${qty}× ${esc(item.name)}${item.tag ? ` <small>(${esc(item.tag)})</small>` : ''}</span><b>R$ ${formatBRL(item.price * qty)}</b></li>`;
      }).join('')}
    </ul>
    <div class="ck-summary-total"><span>Total</span><b>R$ ${formatBRL(cartTotal())}</b></div>`;
}

$('#cart-items-list').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cart-id]');
  if (!btn) return;
  const { cartId: id, cartAct: act } = btn.dataset;
  if (act === 'remove') {
    delete cart[id];
  } else if (act === 'plus') {
    cart[id].qty += 1;
  } else if (act === 'minus') {
    cart[id].qty -= 1;
    if (cart[id].qty <= 0) delete cart[id];
  }
  renderCartView();
  updateCartBar();
});

/* ---------- Modal (abrir/fechar/focus/scroll) ---------- */
const orderModal = $('#order-modal');
const cartView = $('#cart-view');
const checkoutView = $('#checkout-view');
let lastFocused = null;

function focusables(container) {
  return $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
    .filter((el) => el.offsetParent !== null || el.getAttribute('tabindex') === '-1');
}

function openModalEl(modal) {
  lastFocused = document.activeElement;
  modal.classList.add('show');
  modal.hidden = false;
  const nextFrame = window.requestAnimationFrame || ((cb) => cb());
  nextFrame(() => {
    document.body.classList.add('modal-open');
    const first = focusables(modal)[0];
    if (first) first.focus();
  });
}

function closeModalEl(modal) {
  modal.classList.remove('show');
  modal.hidden = true;
  const anyModal = ALL_MODALS.some((m) => m.classList.contains('show'));
  if (!anyModal) document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ALL_MODALS.forEach((m) => {
      if (m.classList.contains('show')) closeModalEl(m);
    });
    return;
  }
  if (e.key !== 'Tab') return;
  const open = ALL_MODALS.find((m) => m.classList.contains('show'));
  if (!open) return;
  const els = focusables(open);
  if (els.length === 0) return;
  const first = els[0];
  const last = els[els.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* ---------- Modal de pedido ---------- */
function showCartView() {
  cartView.hidden = false;
  checkoutView.hidden = true;
  renderCartView();
}

function showCheckoutForm() {
  addrConfirm.hidden = true;
  orderForm.hidden = false;
  $('#f-nome').focus();
}

function showCheckoutView() {
  cartView.hidden = true;
  checkoutView.hidden = false;
  renderCheckoutSummary();
  if (getSavedCustomer()) {
    renderAddrConfirm();
    addrConfirm.hidden = false;
    orderForm.hidden = true;
    $('#addr-yes').focus();
  } else {
    showCheckoutForm();
  }
}

function fillOrderFormFromSaved() {
  const s = getSavedCustomer();
  if (!s) return;
  $('#f-nome').value = s.nome || '';
  const entRadio = $('input[name="entrega"][value="delivery"]');
  if (entRadio) entRadio.checked = true;
  deliveryFields.hidden = false;
  enderecoInput.required = true;
  numeroInput.required = true;
  enderecoInput.value = s.endereco || '';
  numeroInput.value = s.numero || '';
  syncAddressMap(orderMapEl, enderecoInput, orderMapBox);
  const tipoRadio = $(`input[name="tipo"][value="${s.tipo || 'casa'}"]`);
  if (tipoRadio) tipoRadio.checked = true;
  aptoFields.hidden = s.tipo !== 'apto';
  $('#f-bloco').value = s.bloco || '';
  $('#f-apto').value = s.apto || '';
  $('#f-comp').value = s.comp || '';
}

$('#cart-send').addEventListener('click', () => {
  if (cartCount() === 0) return;
  openModalEl(orderModal);
  showCartView();
});

$('#modal-close').addEventListener('click', () => closeModalEl(orderModal));
$('#back-to-menu').addEventListener('click', () => closeModalEl(orderModal));
$('#go-to-checkout').addEventListener('click', () => {
  if (cartCount() === 0) return;
  showCheckoutView();
});
$('#back-to-cart').addEventListener('click', showCartView);

$('#addr-yes').addEventListener('click', () => {
  fillOrderFormFromSaved();
  showCheckoutForm();
  $('#f-obs').focus();
});
$('#addr-no').addEventListener('click', () => openAddressModal('confirm'));
$('#addr-pickup').addEventListener('click', () => {
  fillOrderFormFromSaved();
  const retRadio = $('input[name="entrega"][value="retirada"]');
  if (retRadio) {
    retRadio.checked = true;
    deliveryFields.hidden = true;
    enderecoInput.required = false;
    numeroInput.required = false;
  }
  showCheckoutForm();
});

orderModal.addEventListener('click', (e) => {
  if (e.target === orderModal) closeModalEl(orderModal);
});

/* ---------- Formulário ---------- */
const orderForm = $('#order-form');
const deliveryFields = $('#delivery-fields');
const aptoFields = $('#apto-fields');
const trocoField = $('#troco-field');
const enderecoInput = $('#f-endereco');
const numeroInput = $('#f-numero');

function selectedRadio(name) {
  const el = $(`input[name="${name}"]:checked`);
  return el ? el.value : null;
}

$$('input[name="entrega"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    const isDelivery = selectedRadio('entrega') === 'delivery';
    deliveryFields.hidden = !isDelivery;
    enderecoInput.required = isDelivery;
    numeroInput.required = isDelivery;
  });
});

$$('input[name="tipo"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    aptoFields.hidden = selectedRadio('tipo') !== 'apto';
  });
});

$$('input[name="pagamento"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    trocoField.hidden = selectedRadio('pagamento') !== 'dinheiro';
  });
});

function resetCheckoutForm() {
  orderForm.reset();
  deliveryFields.hidden = false;
  aptoFields.hidden = true;
  trocoField.hidden = true;
  enderecoInput.required = true;
  numeroInput.required = true;
}

orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!orderForm.checkValidity()) {
    orderForm.reportValidity();
    return;
  }
  if (orderMin() > 0 && cartTotal() < orderMin()) {
    showToast('Seu pedido precisa somar pelo menos R$ ' + formatBRL(orderMin()) + '.');
    return;
  }

  const customer = {
    nome: $('#f-nome').value.trim(),
    entrega: selectedRadio('entrega'),
    endereco: enderecoInput.value.trim(),
    numero: numeroInput.value.trim(),
    tipo: selectedRadio('tipo'),
    bloco: $('#f-bloco').value.trim(),
    apto: $('#f-apto').value.trim(),
    comp: $('#f-comp').value.trim(),
    pagamento: selectedRadio('pagamento'),
    troco: $('#f-troco').value.trim(),
    obs: $('#f-obs').value.trim(),
  };

  if (customer.endereco) {
    saveCustomer({
      nome: customer.nome,
      endereco: customer.endereco,
      numero: customer.numero,
      tipo: customer.tipo,
      bloco: customer.bloco,
      apto: customer.apto,
      comp: customer.comp,
    });
    updateAddrChip();
  }

  const url = waOrderUrl(customer);
  window.open(url, '_blank');

  Object.keys(cart).forEach((id) => delete cart[id]);
  resetCheckoutForm();
  updateCartBar();
  closeModalEl(orderModal);
  showToast('Pedido enviado! Continue a conversa no WhatsApp 😉');
});

/* ---------- Mensagem do WhatsApp ---------- */
function buildOrderMessage(customer) {
  const cfg = getConfig();
  const lines = [`Olá! Quero fazer um pedido no *${cfg.store}*:`, ''];

  lines.push(`*Cliente:* ${customer.nome}`);
  if (customer.entrega === 'retirada') {
    lines.push('*Retirada na loja*');
  } else {
    let endereco = `*Endereço:* ${customer.endereco}, nº ${customer.numero}`;
    if (customer.tipo === 'apto') {
      const partes = [];
      if (customer.bloco) partes.push(customer.bloco);
      if (customer.apto) partes.push(`Apto ${customer.apto}`);
      if (partes.length) endereco += ` — ${partes.join(', ')}`;
    }
    lines.push(endereco);
    if (customer.comp) lines.push(`*Referência:* ${customer.comp}`);
  }

  const pagamentoLabel = { pix: 'Pix', cartao: 'Cartão', dinheiro: 'Dinheiro' }[customer.pagamento] || customer.pagamento;
  let pagamento = `*Pagamento:* ${pagamentoLabel}`;
  if (customer.pagamento === 'dinheiro' && customer.troco) pagamento += ` (${customer.troco})`;
  lines.push(pagamento);
  if (customer.obs) lines.push(`*Observações:* ${customer.obs}`);
  lines.push('');
  lines.push('*Itens do pedido:*');

  Object.values(cart).forEach(({ item, qty }) => {
    let line = `• ${qty}x ${item.name}${item.tag ? ` (${item.tag})` : ''} — R$ ${formatBRL(item.price * qty)}`;
    if (qty > 1) line += ` (R$ ${formatBRL(item.price)} cada)`;
    lines.push(line);
  });
  lines.push('');
  lines.push(`*Total: R$ ${formatBRL(cartTotal())}*`);
  return lines.join('\n');
}

function waOrderUrl(customer) {
  const cfg = getConfig();
  const text = customer ? buildOrderMessage(customer) : `Olá! Vim pelo site e quero fazer um pedido no *${cfg.store}*.`;
  return `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* Links padrão (banner, header, CTA final, FAB) */
function refreshStoreLinks() {
  $$('[data-wa-default]').forEach((el) => {
    el.setAttribute('href', waOrderUrl(null));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
}
refreshStoreLinks();

/* ---------- Status de funcionamento ---------- */
function fmtHour(h) {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
}

function isStoreOpen() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const cfg = getConfig();
  return cfg.hours.openDays.includes(day) && hour >= cfg.hours.open && hour < cfg.hours.close;
}

function updateStoreStatus() {
  const dot = $('#status-dot');
  const text = $('#status-text');
  const banner = $('#closed-banner');
  const cfg = getConfig();
  const now = new Date();
  const day = now.getDay();
  const open = isStoreOpen();

  if (dot) dot.classList.toggle('open', open);
  if (dot) dot.classList.toggle('closed', !open);

  if (open) {
    if (text) text.textContent = 'Aberto agora · até ' + fmtHour(cfg.hours.close);
    banner.hidden = true;
    banner.innerHTML = '';
  } else if (day === 0) {
    if (text) text.textContent = 'Fechado hoje · abre amanhã ' + fmtHour(cfg.hours.open);
    banner.hidden = false;
    banner.innerHTML = '<p>🕒 Estamos fechados hoje (domingo) — voltamos amanhã às ' + fmtHour(cfg.hours.open) + '. Fique à vontade para montar seu pedido: assim que abrirmos, já vamos preparar.</p>';
  } else {
    if (text) text.textContent = 'Fechado agora · abre às ' + fmtHour(cfg.hours.open);
    banner.hidden = false;
    banner.innerHTML = '<p>🕒 Estamos fechados agora — ' + esc(cfg.store) + ' abre às ' + fmtHour(cfg.hours.open) + '. Fique à vontade para montar seu pedido: assim que abrirmos, já vamos preparar.</p>';
  }
}

/* ---------- Aviso de pedido mínimo ---------- */
function updateMinOrderNote() {
  const el = $('#min-order-line');
  if (!el) return;
  const min = orderMin();
  el.textContent = min > 0
    ? `Pedido mínimo de R$ ${formatBRL(min)} — só bebidas e molhos não são suficientes para entregar.`
    : '';
}

/* ---------- Toast ---------- */
let toastTimer = null;
function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ---------- Meu endereço (perfil salvo) ---------- */
const ADDR_KEY = 'fk_customer';
const addressModal = $('#address-modal');
const addressForm = $('#address-form');
const addrChipLabel = $('#addr-chip-label');
const addrConfirm = $('#addr-confirm');
const addrConfirmCard = $('#addr-confirm-card');
let addrReturn = 'chip'; // de onde o modal foi aberto: chip | confirm | welcome

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function getSavedCustomer() {
  try {
    const d = JSON.parse(lsGet(ADDR_KEY) || 'null');
    return d && d.endereco ? d : null;
  } catch (e) {
    return null;
  }
}

function saveCustomer(c) {
  lsSet(ADDR_KEY, JSON.stringify(c));
}

function addrDisplay(c) {
  let s = `${c.endereco}, ${c.numero}`;
  if (c.tipo === 'apto') {
    const partes = [];
    if (c.bloco) partes.push(c.bloco);
    if (c.apto) partes.push(`Apto ${c.apto}`);
    if (partes.length) s += ` — ${partes.join(', ')}`;
  }
  if (c.comp) s += ` (ref: ${c.comp})`;
  return s;
}

function updateAddrChip() {
  const saved = getSavedCustomer();
  addrChipLabel.textContent = saved ? addrDisplay(saved) : 'Adicionar endereço';
  $('#addr-chip').setAttribute(
    'aria-label',
    saved ? `Endereço salvo: ${addrDisplay(saved)}. Editar endereço.` : 'Adicionar ou editar endereço de entrega'
  );
}

function renderAddrConfirm() {
  const saved = getSavedCustomer();
  if (!saved) return;
  const partes = [];
  if (saved.tipo === 'apto') {
    if (saved.bloco) partes.push(saved.bloco);
    if (saved.apto) partes.push(`Apto ${saved.apto}`);
  }
  addrConfirmCard.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C7.9 2 4.5 5.4 4.5 9.5c0 5.3 7.5 12.5 7.5 12.5s7.5-7.2 7.5-12.5C19.5 5.4 16.1 2 12 2Zm0 10.2a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z"/></svg>
    <span><b>${esc(saved.endereco)}, ${esc(saved.numero)}</b>${partes.length ? ` — ${esc(partes.join(', '))}` : ''}${saved.comp ? `<br><small>ref: ${esc(saved.comp)}</small>` : ''}</span>`;
}

function openAddressModal(source) {
  addrReturn = source;
  const saved = getSavedCustomer();
  $('#a-nome').value = saved ? saved.nome || '' : '';
  $('#a-endereco').value = saved ? saved.endereco || '' : '';
  $('#a-numero').value = saved ? saved.numero || '' : '';
  $('#a-bloco').value = saved ? saved.bloco || '' : '';
  $('#a-apto').value = saved ? saved.apto || '' : '';
  $('#a-comp').value = saved ? saved.comp || '' : '';
  const tipoRadio = $(`input[name="a-tipo"][value="${(saved && saved.tipo) || 'casa'}"]`);
  if (tipoRadio) tipoRadio.checked = true;
  $('#a-apto-fields').hidden = tipoRadio ? tipoRadio.value !== 'apto' : true;
  $('#address-skip').hidden = source !== 'welcome';
  $('#address-title').textContent = source === 'welcome' ? 'Bem-vindo ao Frango King 🍗' : 'Meu endereço';
  $('#address-sub').textContent = source === 'welcome'
    ? 'Deixe seu endereço salvo: você digita só na primeira vez e os próximos pedidos já saem prontos.'
    : 'Salvamos no seu navegador. Você só atualiza se precisar.';
  openModalEl(addressModal);
  syncAddressMap(addrMapEl, $('#a-endereco'), addrMapBox);
  $('#a-nome').focus();
}

$('#addr-chip').addEventListener('click', () => openAddressModal('chip'));

$$('input[name="a-tipo"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    $('#a-apto-fields').hidden = selectedRadio('a-tipo') !== 'apto';
  });
});

addressForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!addressForm.checkValidity()) {
    addressForm.reportValidity();
    return;
  }
  const c = {
    nome: $('#a-nome').value.trim(),
    endereco: $('#a-endereco').value.trim(),
    numero: $('#a-numero').value.trim(),
    tipo: selectedRadio('a-tipo'),
    bloco: $('#a-bloco').value.trim(),
    apto: $('#a-apto').value.trim(),
    comp: $('#a-comp').value.trim(),
  };
  saveCustomer(c);
  updateAddrChip();
  closeModalEl(addressModal);
  if (addrReturn === 'confirm') {
    fillOrderFormFromSaved();
    showCheckoutForm();
  } else {
    showToast(addrReturn === 'welcome' ? 'Endereço salvo! Boas frituras 🍗' : 'Endereço atualizado ✓');
  }
});

/* ---------- Mapa de endereço (Google Maps embed) ---------- */
const MAP_FALLBACK = 'Av. Joubert de Carvalho, 13 - Vivi Xavier, Londrina - PR, 86082-000';
const addrMapBox = $('#addr-map-box');
const addrMapEl = $('#addr-map');
const orderMapBox = $('#order-map-box');
const orderMapEl = $('#order-map');

function mapEmbedUrl(query) {
  return 'https://www.google.com/maps?q=' + encodeURIComponent(query) + '&z=16&hl=pt-BR&output=embed';
}

function syncAddressMap(mapEl, inputEl, boxEl) {
  const value = (inputEl && inputEl.value || '').trim();
  const query = value.length >= 3 ? value + ', Londrina - PR' : MAP_FALLBACK;
  if (boxEl) boxEl.hidden = false;
  if (mapEl) mapEl.src = mapEmbedUrl(query);
}

function debounce(fn, ms) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}

const updateAddrMap = debounce(() => syncAddressMap(addrMapEl, $('#a-endereco'), addrMapBox), 500);
const updateOrderMap = debounce(() => syncAddressMap(orderMapEl, $('#f-endereco'), orderMapBox), 500);

$('#a-endereco').addEventListener('input', updateAddrMap);
$('#f-endereco').addEventListener('input', updateOrderMap);

/* ---------- Geolocalização (pino mais preciso) ---------- */
function geoSupported() {
  return typeof navigator !== 'undefined' && !!navigator.geolocation;
}

function setLocateState(btn, state, msg) {
  if (!btn) return;
  const label = btn.querySelector('span');
  if (state === 'loading') {
    if (label) label.textContent = 'Buscando sua localização…';
    btn.disabled = true;
  } else if (state === 'done') {
    if (label) label.textContent = msg || 'Localização ativada ✓';
    btn.classList.add('is-located');
    btn.disabled = false;
  } else {
    if (label) label.textContent = 'Usar minha localização';
    btn.classList.remove('is-located');
    btn.disabled = false;
  }
}

function geoErrorMsg(err) {
  switch (err.code) {
    case err.PERMISSION_DENIED: return 'Permissão negada. Ative a localização no navegador e tente de novo.';
    case err.POSITION_UNAVAILABLE: return 'Não deu para pegar sua localização agora. Tente digitar o endereço.';
    case err.TIMEOUT: return 'A localização demorou para chegar. Tente novamente.';
    default: return 'Não deu para pegar sua localização. Tente digitar o endereço.';
  }
}

function fillAddressFromGeo(lat, lng, source) {
  if (typeof fetch !== 'function') return;
  const url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + lat + '&lon=' + lng + '&accept-language=pt-BR&addressdetails=1';
  fetch(url)
    .then((r) => r.json())
    .then((data) => {
      const addr = (data && data.address) || {};
      const road = addr.road || addr.pedestrian || addr.footway || addr.cycleway || '';
      const num = addr.house_number || '';
      const isAddr = source === 'addr';
      const endereco = isAddr ? $('#a-endereco') : $('#f-endereco');
      const numero = isAddr ? $('#a-numero') : $('#f-numero');
      if (road && !endereco.value.trim()) endereco.value = road;
      if (num && !numero.value.trim()) numero.value = num;
      showToast('Pino na sua localização ✓ Confira o endereço preenchido.');
    })
    .catch(() => showToast('Pino na sua localização ✓'));
}

function useMyLocation(source) {
  if (!geoSupported()) {
    showToast('Seu navegador não suporta localização 😕');
    return;
  }
  const isAddr = source === 'addr';
  const mapEl = isAddr ? addrMapEl : orderMapEl;
  const btn = isAddr ? $('#locate-btn-addr') : $('#locate-btn-order');
  setLocateState(btn, 'loading');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      const q = latitude + ',' + longitude;
      mapEl.src = mapEmbedUrl(q);
      setLocateState(btn, 'done');
      fillAddressFromGeo(latitude, longitude, source);
    },
    (err) => {
      setLocateState(btn, 'idle');
      showToast(geoErrorMsg(err));
    },
    { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
  );
}

$('#locate-btn-addr').addEventListener('click', () => useMyLocation('addr'));
$('#locate-btn-order').addEventListener('click', () => useMyLocation('order'));

$('#address-close').addEventListener('click', () => closeModalEl(addressModal));
$('#address-skip').addEventListener('click', () => {
  lsSet('fk_addr_skip', '1');
  closeModalEl(addressModal);
});
addressModal.addEventListener('click', (e) => {
  if (e.target === addressModal) closeModalEl(addressModal);
});

/* ---------- Área do restaurante (admin) ---------- */
const ADMIN_KEY = 'fk_admin_data';
const ADMIN_SESSION_KEY = 'fk_admin_session';
const ADMIN_DEFAULT_PASS = 'frango123';

function hashPass(s) {
  let h = 0x811c9dc5;
  const str = 'fk::' + s;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function getAdminData() {
  try {
    const d = JSON.parse(lsGet(ADMIN_KEY) || 'null');
    return d && typeof d === 'object' ? d : null;
  } catch (e) { return null; }
}

function saveAdminData(d) { lsSet(ADMIN_KEY, JSON.stringify(d)); }

function getConfig() {
  const d = getAdminData();
  return {
    whatsapp: (d && d.store && d.store.whatsapp) || CONFIG.whatsapp,
    store: (d && d.store && d.store.name) || CONFIG.store,
    minOrder: (d && d.minOrder != null) ? d.minOrder : CONFIG.minOrder,
    hours: Object.assign({}, CONFIG.hours, (d && d.hours) || {}),
  };
}

function orderMin() {
  const v = Number(getConfig().minOrder);
  return Number.isFinite(v) && v > 0 ? v : 0;
}

function getMenu() {
  const d = getAdminData();
  const edited = (d && d.menu && d.menu.edited) || {};
  const removed = (d && d.menu && d.menu.removed) || {};
  const added = (d && d.menu && d.menu.added) || [];
  const out = { combos: [], porcoes: [], molhos: [], bebidas: [] };
  Object.keys(MENU).forEach((cat) => {
    MENU[cat].forEach((it) => {
      if (removed[it.id]) return;
      const merged = Object.assign({}, it, edited[it.id] || {});
      if (merged.active === false) return;
      out[cat].push(merged);
    });
  });
  added.forEach((it) => {
    if (it.active === false) return;
    if (!out[it.cat]) out[it.cat] = [];
    out[it.cat].push(Object.assign({}, it));
  });
  Object.keys(out).forEach((cat) => out[cat].sort((a, b) => a.price - b.price));
  return out;
}

function rebuildAllItems() {
  Object.keys(allItems).forEach((k) => delete allItems[k]);
  Object.values(getMenu()).flat().forEach((it) => { allItems[it.id] = it; });
}

function catOfItem(id) {
  const d = getAdminData();
  const added = (d && d.menu && d.menu.added) || [];
  const ai = added.find((i) => i.id === id);
  if (ai) return ai.cat;
  if (MENU.combos.some((i) => i.id === id)) return 'combos';
  if (MENU.porcoes.some((i) => i.id === id)) return 'porcoes';
  if (MENU.molhos.some((i) => i.id === id)) return 'molhos';
  if (MENU.bebidas.some((i) => i.id === id)) return 'bebidas';
  return null;
}

function isAddedItem(id) {
  const d = getAdminData();
  return !!((d && d.menu && d.menu.added) || []).some((i) => i.id === id);
}

function adminItemById(id) {
  const d = getAdminData();
  const edited = (d && d.menu && d.menu.edited) || {};
  const added = (d && d.menu && d.menu.added) || [];
  const found = added.find((i) => i.id === id);
  if (found) return found;
  const src = Object.values(MENU).flat().find((i) => i.id === id);
  if (src) return Object.assign({}, src, edited[id] || {});
  return null;
}

function adminItemRows(cat) {
  const d = getAdminData();
  const edited = (d && d.menu && d.menu.edited) || {};
  const removed = (d && d.menu && d.menu.removed) || {};
  const added = (d && d.menu && d.menu.added) || [];
  const rows = [];
  MENU[cat].forEach((it) => {
    if (removed[it.id]) return;
    rows.push(Object.assign({}, it, edited[it.id] || {}));
  });
  added.filter((it) => it.cat === cat).forEach((it) => rows.push(Object.assign({}, it)));
  return rows;
}

function adminRemovedRows() {
  const d = getAdminData();
  if (!d || !d.menu || !d.menu.removed) return [];
  return Object.keys(d.menu.removed)
    .map((id) => Object.values(MENU).flat().find((i) => i.id === id))
    .filter(Boolean);
}

const adminLoginModal = $('#admin-login-modal');
const adminLoginForm = $('#admin-login-form');
const adminPanel = $('#admin-panel');
const adminItemModal = $('#admin-item-modal');
const adminItemForm = $('#admin-item-form');
const ALL_MODALS = [orderModal, lightboxModal, addressModal, adminLoginModal, adminPanel, adminItemModal];

function isAdminLogged() { return lsGet(ADMIN_SESSION_KEY) === '1'; }
function storedPassHash() {
  const d = getAdminData();
  return (d && d.pass) || hashPass(ADMIN_DEFAULT_PASS);
}

function openAdminLogin() {
  $('#admin-user').value = 'admin';
  $('#admin-pass').value = '';
  $('#admin-login-error').hidden = true;
  $('#admin-pass-hint').hidden = !!(getAdminData() && getAdminData().pass);
  openModalEl(adminLoginModal);
  $('#admin-pass').focus();
}

function openAdminPanel() {
  renderAdminMenu();
  renderAdminSettings();
  openModalEl(adminPanel);
}

$('#admin-open').addEventListener('click', (e) => {
  e.preventDefault();
  if (isAdminLogged()) openAdminPanel();
  else openAdminLogin();
});

$('#admin-login-close').addEventListener('click', () => closeModalEl(adminLoginModal));

adminLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const user = $('#admin-user').value.trim().toLowerCase();
  if (user !== 'admin' && user !== 'restaurante') {
    $('#admin-login-error').hidden = false;
    $('#admin-login-error').textContent = 'Usuário inválido.';
    $('#admin-user').select();
    return;
  }
  if (hashPass($('#admin-pass').value) === storedPassHash()) {
    lsSet(ADMIN_SESSION_KEY, '1');
    closeModalEl(adminLoginModal);
    openAdminPanel();
  } else {
    $('#admin-login-error').hidden = false;
    $('#admin-login-error').textContent = 'Senha incorreta. Tente novamente.';
    $('#admin-pass').select();
  }
});

$('#admin-close').addEventListener('click', () => closeModalEl(adminPanel));
$('#admin-logout').addEventListener('click', () => {
  lsSet(ADMIN_SESSION_KEY, '');
  closeModalEl(adminPanel);
  showToast('Você saiu da área do restaurante.');
});

$$('.admin-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    $$('.admin-tab').forEach((t) => {
      t.classList.toggle('is-active', t === tab);
      t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
    });
    const target = tab.dataset.tab;
    $('#admin-tab-menu').hidden = target !== 'menu';
    $('#admin-tab-settings').hidden = target !== 'settings';
  });
});

const ADMIN_CAT_LABEL = { combos: 'Combos', porcoes: 'Porções extras', molhos: 'Molhos da casa', bebidas: 'Bebidas' };

function adminRowHtml(it) {
  const thumb = it.photo
    ? `<img class="admin-thumb" src="${esc(it.photo)}" alt="" loading="lazy" decoding="async">`
    : `<span class="admin-thumb admin-thumb--ico">${ICONS[it.icon] || '🍗'}</span>`;
  return `
    <div class="admin-row ${it.active === false ? 'is-off' : ''}">
      ${thumb}
      <div class="admin-row-info">
        <b>${esc(it.name)}</b>
        <span class="admin-price-line">
          R$ <input type="number" class="admin-price-input" data-price-id="${it.id}" value="${it.price}" min="0" step="0.01" inputmode="decimal" aria-label="Preço de ${esc(it.name)}">
          ${it.tag ? '<em class="admin-tag">· ' + esc(it.tag) + '</em>' : ''}
        </span>
      </div>
      <label class="admin-toggle" title="${it.active === false ? 'Item fora do cardápio' : 'Item disponível'}">
        <input type="checkbox" ${it.active === false ? '' : 'checked'} data-toggle-id="${it.id}">
        <span>Disponível</span>
      </label>
      <button type="button" class="btn btn--soft btn--sm" data-edit-id="${it.id}">Editar</button>
      <button type="button" class="btn btn--soft btn--sm btn--danger" data-del-id="${it.id}">Remover</button>
    </div>`;
}

function renderAdminMenu() {
  const list = $('#admin-menu-list');
  list.innerHTML = '';
  ['combos', 'porcoes', 'molhos', 'bebidas'].forEach((cat) => {
    const rows = adminItemRows(cat);
    const section = document.createElement('section');
    section.className = 'admin-cat';
    const body = rows.length
      ? rows.map(adminRowHtml).join('')
      : '<p class="admin-empty">Nenhum item nesta categoria.</p>';
    section.innerHTML = `
      <div class="admin-cat-head">
        <h3>${ADMIN_CAT_LABEL[cat]}</h3>
        <button type="button" class="btn btn--gold btn--sm" data-add-cat="${cat}">+ Adicionar item</button>
      </div>
      <div class="admin-rows">${body}</div>`;
    list.appendChild(section);
  });

  const removed = adminRemovedRows();
  if (removed.length) {
    const section = document.createElement('section');
    section.className = 'admin-cat';
    section.innerHTML = `
      <div class="admin-cat-head"><h3>Removidos do cardápio</h3></div>
      <div class="admin-rows">
        ${removed.map((it) => `
          <div class="admin-row is-off">
            <div class="admin-row-info"><b>${esc(it.name)}</b><span>R$ ${formatBRL(it.price)}</span></div>
            <button type="button" class="btn btn--soft btn--sm" data-restore-id="${it.id}">Restaurar</button>
          </div>`).join('')}
      </div>`;
    list.appendChild(section);
  }
}

$('#admin-menu-list').addEventListener('click', (e) => {
  const add = e.target.closest('[data-add-cat]');
  if (add) { openItemEditor(null, add.dataset.addCat); return; }
  const edit = e.target.closest('[data-edit-id]');
  if (edit) { openItemEditor(edit.dataset.editId); return; }
  const del = e.target.closest('[data-del-id]');
  if (del) { removeAdminItem(del.dataset.delId); return; }
  const restore = e.target.closest('[data-restore-id]');
  if (restore) {
    const d = getAdminData() || {};
    d.menu = d.menu || {};
    d.menu.removed = d.menu.removed || {};
    delete d.menu.removed[restore.dataset.restoreId];
    saveAdminData(d);
    applyAdminMenu();
  }
});

$('#admin-menu-list').addEventListener('change', (e) => {
  const p = e.target.closest('[data-price-id]');
  if (p) {
    const id = p.dataset.priceId;
    const val = Math.round(parseFloat(String(p.value).replace(',', '.')) * 100) / 100;
    if (!Number.isFinite(val) || val < 0) { showToast('Preço inválido'); applyAdminMenu(); return; }
    const d = getAdminData() || {};
    d.menu = d.menu || {};
    if (isAddedItem(id)) {
      const added = d.menu.added || [];
      const idx = added.findIndex((i) => i.id === id);
      if (idx >= 0) added[idx] = Object.assign({}, added[idx], { price: val });
    } else {
      d.menu.edited = d.menu.edited || {};
      d.menu.edited[id] = Object.assign({}, d.menu.edited[id] || {}, { price: val });
    }
    saveAdminData(d);
    applyAdminMenu();
    showToast('Preço atualizado ✓');
    return;
  }
  const t = e.target.closest('[data-toggle-id]');
  if (!t) return;
  const d = getAdminData() || {};
  d.menu = d.menu || {};
  const id = t.dataset.toggleId;
  if (isAddedItem(id)) {
    const added = d.menu.added || [];
    const idx = added.findIndex((i) => i.id === id);
    if (idx >= 0) added[idx] = Object.assign({}, added[idx], { active: t.checked });
  } else {
    d.menu.edited = d.menu.edited || {};
    d.menu.edited[id] = Object.assign({}, d.menu.edited[id] || {}, { active: t.checked });
  }
  saveAdminData(d);
  applyAdminMenu();
});

function removeAdminItem(id) {
  const item = adminItemById(id);
  if (!item) return;
  if (!window.confirm('Remover "' + item.name + '" do cardápio?')) return;
  const d = getAdminData() || {};
  d.menu = d.menu || {};
  const idx = (d.menu.added || []).findIndex((i) => i.id === id);
  if (idx >= 0) {
    d.menu.added.splice(idx, 1);
  } else {
    d.menu.removed = d.menu.removed || {};
    d.menu.removed[id] = true;
  }
  saveAdminData(d);
  delete cart[id];
  applyAdminMenu();
}

function applyAdminMenu() {
  rebuildAllItems();
  renderMenu();
  setupReveals();
  renderAdminMenu();
  updateCartBar();
  showToast('Cardápio atualizado ✓');
}

let editingItemId = null;

function openItemEditor(id, cat) {
  editingItemId = id;
  adminItemForm.reset();
  $('#ai-active').checked = true;
  $('#ai-tagfrom').checked = false;
  const isAdded = isAddedItem(id);
  $('#ai-cat').disabled = !isAdded && !!id;
  if (id) {
    const item = adminItemById(id);
    if (!item) return;
    $('#admin-item-title').textContent = 'Editar item';
    $('#ai-cat').value = catOfItem(id) || 'combos';
    $('#ai-name').value = item.name;
    $('#ai-desc').value = item.desc || '';
    $('#ai-price').value = item.price;
    $('#ai-tag').value = item.tag || '';
    $('#ai-icon').value = item.icon || 'chicken';
    $('#ai-photo').value = item.photo || '';
    $('#ai-tagfrom').checked = !!item.tagFrom;
    $('#ai-active').checked = item.active !== false;
  } else {
    $('#admin-item-title').textContent = 'Novo item';
    $('#ai-cat').value = cat || 'combos';
  }
  openModalEl(adminItemModal);
  updateAiPhotoPreview();
  $('#ai-name').focus();
}

function updateAiPhotoPreview() {
  const val = $('#ai-photo').value.trim();
  const pv = $('#ai-photo-preview');
  const img = $('#ai-photo-preview-img');
  if (val) {
    img.src = val;
    pv.hidden = false;
  } else {
    img.removeAttribute('src');
    pv.hidden = true;
  }
}

$('#ai-photo').addEventListener('input', updateAiPhotoPreview);
$('#ai-photo-file').addEventListener('change', (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('#ai-photo').value = reader.result;
    updateAiPhotoPreview();
  };
  reader.readAsDataURL(f);
});
$('#ai-photo-clear').addEventListener('click', () => {
  $('#ai-photo').value = '';
  $('#ai-photo-file').value = '';
  updateAiPhotoPreview();
});

$('#ai-cancel').addEventListener('click', () => closeModalEl(adminItemModal));
$('#admin-item-close').addEventListener('click', () => closeModalEl(adminItemModal));

adminItemForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!adminItemForm.checkValidity()) { adminItemForm.reportValidity(); return; }
  const d = getAdminData() || {};
  d.menu = d.menu || {};
  const cat = $('#ai-cat').value;
  const priceNum = Math.round(parseFloat(String($('#ai-price').value).replace(',', '.')) * 100) / 100;
  const payload = {
    name: $('#ai-name').value.trim(),
    desc: $('#ai-desc').value.trim(),
    price: Number.isFinite(priceNum) ? priceNum : 0,
    tag: $('#ai-tag').value.trim(),
    icon: $('#ai-icon').value,
    photo: $('#ai-photo').value.trim(),
    tagFrom: $('#ai-tagfrom').checked,
    active: $('#ai-active').checked,
  };
  if (editingItemId && isAddedItem(editingItemId)) {
    const added = d.menu.added || (d.menu.added = []);
    const idx = added.findIndex((i) => i.id === editingItemId);
    if (idx >= 0) added[idx] = Object.assign({}, added[idx], payload, { cat });
    else d.menu.added.push(Object.assign({}, { id: editingItemId, cat }, payload));
  } else if (editingItemId) {
    d.menu.edited = d.menu.edited || {};
    d.menu.edited[editingItemId] = Object.assign({}, d.menu.edited[editingItemId] || {}, payload);
  } else {
    const prefix = cat === 'combos' ? 'c' : cat === 'porcoes' ? 'p' : cat === 'molhos' ? 'm' : 'b';
    const id = prefix + '-add-' + Date.now().toString(36);
    d.menu.added = d.menu.added || [];
    d.menu.added.push(Object.assign({}, { id, cat }, payload));
  }
  saveAdminData(d);
  closeModalEl(adminItemModal);
  applyAdminMenu();
});

function renderAdminSettings() {
  const cfg = getConfig();
  $('#cfg-name').value = cfg.store;
  $('#cfg-whatsapp').value = cfg.whatsapp;
  $('#cfg-minorder').value = cfg.minOrder;
  $('#cfg-open').value = cfg.hours.open;
  $('#cfg-close').value = cfg.hours.close;
  [0, 1, 2, 3, 4, 5, 6].forEach((i) => {
    const cb = $('#cfg-day-' + i);
    if (cb) cb.checked = cfg.hours.openDays.includes(i);
  });
  $('#cfg-newpass').value = '';
  $('#cfg-newpass2').value = '';
}

$('#admin-tab-settings').addEventListener('submit', (e) => e.preventDefault());
$('#cfg-save').addEventListener('click', () => {
  const d = getAdminData() || {};
  const open = Math.min(Math.max(parseFloat($('#cfg-open').value) || CONFIG.hours.open, 0), 23.5);
  const close = Math.min(Math.max(parseFloat($('#cfg-close').value) || CONFIG.hours.close, 0), 24);
  d.minOrder = Math.round((Math.max(parseFloat($('#cfg-minorder').value) || CONFIG.minOrder, 0)) * 100) / 100;
  d.store = {
    name: $('#cfg-name').value.trim() || CONFIG.store,
    whatsapp: $('#cfg-whatsapp').value.replace(/\D/g, '') || CONFIG.whatsapp,
  };
  d.hours = {
    open,
    close,
    openDays: [0, 1, 2, 3, 4, 5, 6].filter((i) => $('#cfg-day-' + i).checked),
  };
  const np = $('#cfg-newpass').value;
  if (np) {
    if (np.length < 4) { showToast('A senha precisa ter pelo menos 4 caracteres'); return; }
    if (np !== $('#cfg-newpass2').value) { showToast('As senhas não conferem'); return; }
    d.pass = hashPass(np);
  }
  saveAdminData(d);
  renderAdminSettings();
  updateStoreStatus();
  refreshStoreLinks();
  updateMinOrderNote();
  renderCartView();
  showToast('Configurações salvas ✓');
});

/* ---------- Animações & efeitos ---------- */
const prefersReducedMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const REVEAL_SELECTOR = [
  '.section-head', '.cat-title', '.item-card', '.sauce-card',
  '.dif-card', '.passo', '.faq-item', '.reassure', '.cta-band-inner',
].join(',');

function setupReveals() {
  if (!('IntersectionObserver' in window) || prefersReducedMotion) return;
  const revealEls = $$(REVEAL_SELECTOR).filter((el) => !el.classList.contains('reveal'));
  if (!revealEls.length) return;
  revealEls.forEach((el) => el.classList.add('reveal'));
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = Array.from(el.parentElement.children)
        .filter((c) => c.classList.contains('reveal'));
      if (siblings.length > 1) {
        const idx = Math.min(siblings.indexOf(el), 3);
        el.classList.add('reveal--dlay-' + (idx + 1));
      }
      el.classList.add('is-visible');
      revealIO.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => revealIO.observe(el));
}

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const countEls = $$('[data-count]');
  if (countEls.length) {
    const countIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        countIO.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    countEls.forEach((el) => countIO.observe(el));
  }
} else {
  $$('[data-count]').forEach((el) => {
    const target = parseInt(String(el.dataset.count).replace(/[^\d]/g, ''), 10);
    if (Number.isFinite(target)) el.textContent = target + (el.dataset.suffix || '');
  });
}

function animateCount(el) {
  const target = parseInt(String(el.dataset.count).replace(/[^\d]/g, ''), 10);
  if (!Number.isFinite(target) || target <= 0) return;
  const suffix = el.dataset.suffix || '';
  const dur = 1200;
  const t0 = performance.now();
  function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function updateHeaderShadow() {
  const header = $('.site-header');
  if (header) header.classList.toggle('scrolled', window.scrollY > 8);
}
window.addEventListener('scroll', updateHeaderShadow, { passive: true });
updateHeaderShadow();

/* ---------- Barra de progresso de leitura ---------- */
const progressBar = $('#scroll-progress');
if (progressBar) {
  function updateProgress() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
}

/* ---------- Menu mobile ---------- */
const navToggle = $('#nav-toggle');
const mobileNav = $('#mobile-nav');
if (navToggle && mobileNav) {
  function setMobileNav(open) {
    mobileNav.hidden = !open;
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    document.body.classList.toggle('nav-open', open);
  }
  navToggle.addEventListener('click', () => setMobileNav(mobileNav.hidden));
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileNav(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) setMobileNav(false);
  });
}

/* ---------- Botão voltar ao topo ---------- */
const toTopBtn = $('#to-top');
if (toTopBtn) {
  window.addEventListener('scroll', () => {
    toTopBtn.hidden = window.scrollY < 480;
  }, { passive: true });
  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- PWA / Service worker ---------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

window.addEventListener('offline', () => showToast('Você está offline — o cardápio salvo continua funcionando.'));
window.addEventListener('online', () => showToast('Conexão restaurada ✓'));

/* ---------- Init ---------- */
renderMenu();
setupReveals();
loadCart();
updateCartBar();
updateStoreStatus();
updateMinOrderNote();
updateAddrChip();
setInterval(updateStoreStatus, 60000);

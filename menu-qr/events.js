const $ = selector => document.querySelector(selector);
const en = document.documentElement.lang === 'en';
const tr = (es, english) => en ? english : es;
const categories = [...new Set(products.map(product => product.category))];
const byId = new Map(products.map(product => [String(product.id), product]));
const money = value => `C$${value.toFixed(2)}`;
const normalize = text => text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
let active = categories[0], query = '', cart = {}, opener;

function renderCategories() {
  $('#categories').innerHTML = categories.map(category =>
    `<button class="${category === active ? 'active' : ''}" aria-pressed="${category === active}" data-category="${category}">${category}</button>`
  ).join('');
}

function renderMenu() {
  const shown = products.filter(p => query
    ? normalize(`${p.category} ${p.name} ${p.desc}`).includes(query)
    : p.category === active);
  $('#sectionTitle').textContent = query ? tr('RESULTADOS', 'RESULTS') : active.toUpperCase();
  const unit = shown.length === 1 ? tr('OPCIÓN', 'OPTION') : tr('OPCIONES', 'OPTIONS');
  $('#sectionCount').textContent = `${shown.length} ${unit}`;
  const add = tr('Agregar', 'Add');
  $('#menu').innerHTML = shown.map(p => `
    <article class="menu-item">
      <img class="dish-art" src="${en ? '../' : ''}plato-${p.id}.png" alt="">
      <div class="dish-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div></div>
      <button class="add" data-add="${p.id}" aria-label="${add} ${p.name}">＋ ${add}</button>
    </article>`).join('') || `<p>${tr('No encontramos ese plato.', 'No dishes found.')}</p>`;
}

function renderCart() {
  const items = Object.entries(cart);
  let subtotal = 0, count = 0;
  $('#cartItems').innerHTML = items.map(([id, quantity]) => {
    const {name, price} = byId.get(id);
    subtotal += price * quantity;
    count += quantity;
    return `<div class="cart-item">
      <div><h3>${name}</h3><p>${money(price * quantity)}</p></div>
      <div class="stepper">
        <button data-minus="${id}" aria-label="${tr('Restar', 'Subtract')}: ${name}">−</button>
        <span>${quantity}</span>
        <button data-plus="${id}" aria-label="${tr('Sumar', 'Add')}: ${name}">＋</button>
      </div></div>`;
  }).join('') || `<p class="empty">${tr('Tu pedido está vacío.', 'Your order is empty.')}</p>`;
  const service = subtotal * .05;
  $('#subtotal').textContent = money(subtotal);
  $('#service').textContent = money(service);
  $('#footerTotal').textContent = $('#total').textContent = money(subtotal + service);
  $('#cartBadge').textContent = count;
  $('#cartOpen').ariaLabel = `${tr('Abrir carrito', 'Open cart')} (${count})`;
  $('#sendOrder').disabled = !count;
}

function showDialog(dialog, first) {
  for (const node of document.querySelectorAll('body > :is(.ea-top,.ea-demo,main,.ea-end)')) {
    node.inert = Boolean(dialog);
  }
  if (dialog) {
    dialog.classList.add('open');
    dialog.removeAttribute('aria-hidden');
  }
  first?.focus();
  for (const panel of [$('#drawer'), $('#confirmation')]) {
    if (panel === dialog) continue;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  }
}

function openCart(button) {
  opener = button;
  renderCart();
  showDialog($('#drawer'), $('#drawerCloseBtn'));
}

function closeCart() {
  showDialog(null, opener);
}

$('#menu').addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = button.dataset.add;
  cart[id] = (cart[id] || 0) + 1;
  openCart(button);
});

$('#cartItems').addEventListener('click', event => {
  const button = event.target.closest('[data-plus],[data-minus]');
  if (!button) return;
  const {plus, minus} = button.dataset;
  const id = plus || minus;
  cart[id] += plus ? 1 : -1;
  if (!cart[id]) delete cart[id];
  renderCart();
  const next = $(`[data-${plus ? 'plus' : 'minus'}="${id}"]`);
  (next || $('[data-minus]') || $('#drawerCloseBtn')).focus();
});

function selectCategory(event) {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  active = button.dataset.category;
  $('#search').value = query = '';
  renderCategories();
  renderMenu();
  showDialog(null, $('#categories .active'));
}
$('#categories').addEventListener('click', selectCategory);
$('.upsell').addEventListener('click', selectCategory);

$('#search').addEventListener('input', event => {
  query = normalize(event.target.value);
  renderMenu();
  document.querySelectorAll('#categories button').forEach(button => {
    const selected = !query && button.dataset.category === active;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
});

$('#cartOpen').onclick = event => openCart(event.currentTarget);
$('#drawerClose').onclick = $('#drawerCloseBtn').onclick = closeCart;
$('#noticeClose').onclick = event => event.currentTarget.closest('.notice').remove();
$('#sendOrder').onclick = () => {
  $('#orderNumber').textContent = '#' + Math.floor(Math.random() * 90 + 10);
  showDialog($('#confirmation'), $('#continue'));
};

function reset() {
  cart = {};
  $('#note').value = $('#search').value = query = '';
  renderCategories();
  renderMenu();
  renderCart();
  showDialog(null, $('#categories .active'));
}
$('#continue').onclick = reset;
$('#restart').onclick = () => {
  active = categories[0];
  reset();
  window.scrollTo(0, 0);
};

document.addEventListener('keydown', event => {
  const panel = $('.drawer.open,.modal.open');
  if (!panel) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    if (panel.id === 'drawer') closeCart();
    else reset();
  }
  if (event.key !== 'Tab') return;
  const controls = panel.querySelectorAll('button:enabled,textarea,a[href]');
  const first = controls[0], last = controls[controls.length - 1];
  if (document.activeElement === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});
renderCategories();
renderMenu();
renderCart();

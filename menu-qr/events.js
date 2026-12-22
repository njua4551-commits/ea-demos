let opener;
function showDialog(dialog, first) {
  for (const panel of [$('#drawer'), $('#confirmation')]) {
    panel.classList.toggle('open', panel === dialog);
    panel.setAttribute('aria-hidden', String(panel !== dialog));
  }
  first?.focus();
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

$('#categories').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  active = button.dataset.category;
  $('#search').value = query = '';
  renderCategories();
  renderMenu();
  $('#categories .active').focus({preventScroll:true});
});

$('#search').addEventListener('input', event => {
  query = event.target.value;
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
  if (!Object.keys(cart).length) return alert(emptyCartMessage);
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

const get = id => document.getElementById(id);
const english = document.documentElement.lang === 'en';
const tr = (es, en) => english ? en : es;
const format = new Intl.NumberFormat(tr('es-NI', 'en-US'), {
  minimumFractionDigits: 2, maximumFractionDigits: 2
});
const money = cents => `C$ ${format.format(cents / 100)}`;
const products = [...get('items').children].map(row => ({
  name: row.querySelector('h2').textContent,
  cents: Number(row.dataset.cents),
  quantity: row.querySelector('.qty'),
  minus: row.querySelector('[data-delta="-1"]')
}));

function update() {
  const lines = [];
  let units = 0, total = 0;
  for (const item of products) {
    const count = Number(item.quantity.textContent);
    item.minus.setAttribute('aria-disabled', String(!count));
    if (!count) continue;
    units += count;
    total += item.cents * count;
    lines.push(`${count} × ${item.name} — ${money(item.cents * count)}`);
  }
  get('total').textContent = money(total);
  get('detail').textContent = units
    ? units + (units === 1 ? tr(' unidad', ' item') : tr(' unidades', ' items'))
    : tr('Aún no has elegido productos.', 'No items selected yet.');
  get('lines').textContent = lines.join('\n');
  get('copy').disabled = get('share').disabled = !units;
  get('confirmation').textContent = '';
}

get('items').onclick = event => {
  const button = event.target.closest('[data-delta]');
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  const item = products[button.dataset.index];
  item.quantity.textContent = Number(item.quantity.textContent) + Number(button.dataset.delta);
  update();
};

const summary = () => `${get('lines').textContent}\n\nTotal: ${get('total').textContent}`;
get('share').onclick = () => {
  get('chat-message').textContent = tr('Hola, quisiera pedir:', 'Hello, I would like to order:') + '\n\n' + summary();
  get('order-chat').showModal();
};
get('copy').onclick = async () => {
  const order = summary();
  let message;
  try {
    await navigator.clipboard.writeText(tr('Pedido de ', 'Order from ') + get('shop-title').textContent + '\n\n' + order);
    message = tr('Resumen copiado. No se envió nada.', 'Summary copied. Nothing was sent.');
  } catch {
    message = tr('Seleccioná el resumen y copialo manualmente.', 'Select the summary and copy it manually.');
  }
  if (summary() === order) get('confirmation').textContent = message;
};
update();

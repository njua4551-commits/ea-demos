const modal = document.querySelector('dialog');
const player = modal.querySelector('video');
const errorText = document.querySelector('#error');
const films = document.querySelectorAll('.film');
const filters = document.querySelectorAll('[data-id]');
for (const tab of filters) tab.onclick = () => {
  for (const item of filters) item.setAttribute('aria-pressed', String(item === tab));
  for (const film of films) film.hidden = tab.dataset.id !== '0' && tab.dataset.id !== film.dataset.group;
};
for (const film of films) film.onclick = () => {
  const vertical = film.dataset.group === '2';
  modal.classList.toggle('vertical', vertical);
  modal.querySelector('aside').hidden = vertical;
  const title = film.querySelector('strong').textContent;
  modal.querySelector('h2').textContent = title;
  player.setAttribute('aria-label', title);
  errorText.hidden = true;
  const cover = film.querySelector('img');
  if (cover) player.poster = cover.currentSrc || cover.src;
  player.src = film.dataset.src;
  modal.showModal();
  modal.scrollTop = 0;
  player.play().catch(() => { if (player.error) errorText.hidden = false; });
};
player.onerror = () => { if (modal.open) errorText.hidden = false; };
modal.onclose = () => {
  player.pause();
  player.removeAttribute('src');
  player.removeAttribute('poster');
  player.load();
};
if (location.hash === '#zuvo') {
  films[0].focus();
  films[0].click();
}

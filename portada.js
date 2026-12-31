// Keep the first demo accessible even without JavaScript.
const chooser = document.querySelector('.ea-switch');
const buttons = [...chooser.querySelectorAll('button')];
const previews = document.querySelectorAll('.ea-preview');
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    buttons.forEach((option, i) => {
      option.setAttribute('aria-pressed', String(i === index));
      previews[i].hidden = i !== index;
    });
  });
});
chooser.hidden = false;

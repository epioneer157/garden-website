const preview = document.querySelector('.app-preview');
const controls = preview.querySelector('.screenshot-controls');
const buttons = [...controls.querySelectorAll('button')];

controls.hidden = false;

for (const button of buttons) {
  button.addEventListener('click', () => {
    preview.dataset.front = button.dataset.show;
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

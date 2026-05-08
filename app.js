const form = document.querySelector('.form');
const input = document.querySelector('#email-address');
const error = document.querySelector('#email-error');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  if (!input.validity.valid) {
    error.hidden = false;
  } else {
    error.hidden = true;
    input.style.outline = '';
  }
});

input.addEventListener('input', () => {
  if (input.validity.valid) {
    error.hidden = true;
    input.style.outline = '';
  }
});
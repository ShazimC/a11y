const filter = document.querySelector('#filter');

function applyFilter() {
  const query = filter.value.trim().toLowerCase();
  document.querySelectorAll('[data-seed]').forEach((row) => {
    row.hidden = !row.dataset.seed.toLowerCase().includes(query);
  });
}

filter.addEventListener('input', applyFilter);

document.querySelector('#clear').addEventListener('click', () => {
  filter.value = '';
  applyFilter();
  filter.focus();
});

document.querySelectorAll('.reserve').forEach((control) => {
  control.addEventListener('click', () => {
    control.classList.toggle('is-reserved');
    control.setAttribute('aria-pressed', control.classList.contains('is-reserved'));
  });
});

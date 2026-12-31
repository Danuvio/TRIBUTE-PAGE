// Filtros de la línea de tiempo
const filters = document.getElementById('filters');
const filterButtons = filters.querySelectorAll('button');
const events = document.querySelectorAll('#timeline-list li');

function filterTimeline(category) {
  events.forEach(function (event) {
    event.hidden = category !== 'all' && event.dataset.category !== category;
  });

  filterButtons.forEach(function (button) {
    button.setAttribute('aria-pressed', button.dataset.filter === category);
  });
}

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    filterTimeline(button.dataset.filter);
  });
});

filters.hidden = false;

// Botón "Volver arriba": aparece al bajar por la página
const backToTop = document.getElementById('back-to-top');

function updateBackToTop() {
  backToTop.hidden = window.scrollY < 500;
}

window.addEventListener('scroll', updateBackToTop);
updateBackToTop();

backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0 });
});

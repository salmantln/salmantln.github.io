document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.hero, .apps, footer');

  elements.forEach((el, i) => {
    el.classList.add('fade-in');
    setTimeout(() => {
      el.classList.add('visible');
    }, 150 * i);
  });
});

// Mostra a barra de ações fixa quando os botões do cabeçalho saem da tela.
(function () {
  const bar = document.querySelector('.action-bar');
  const header = document.querySelector('.page-header');
  if (!bar || !header) return;
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('is-visible', !entry.isIntersecting);
  }).observe(header);
})();

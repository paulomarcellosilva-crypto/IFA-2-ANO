const contrastButton = document.getElementById('contrastButton');
const body = document.body;

contrastButton.addEventListener('click', () => {
  const highContrast = body.classList.toggle('high-contrast');
  contrastButton.textContent = highContrast ? 'Desativar alto contraste' : 'Ativar alto contraste';
  contrastButton.setAttribute('aria-pressed', String(highContrast));
});

document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  const status = document.querySelector('#status');
  try { await navigator.clipboard.writeText(button.dataset.copy); status.textContent = `Skopiowano ${button.dataset.copy}.`; }
  catch { status.textContent = `Nie udało się skopiować. Wartość: ${button.dataset.copy}.`; }
}));

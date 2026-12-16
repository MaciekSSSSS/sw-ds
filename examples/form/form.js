const form = document.querySelector('#question-form');
const summary = document.querySelector('#summary');
const fields = [document.querySelector('#topic'), document.querySelector('#question')];
function clearError(field) {
  field.removeAttribute('aria-invalid');
  document.querySelector(`#${field.id}-error`).textContent = '';
}
form.addEventListener('submit', event => {
  event.preventDefault();
  let firstInvalid;
  for (const field of fields) {
    clearError(field);
    if (!field.value.trim()) {
      field.setAttribute('aria-invalid', 'true');
      document.querySelector(`#${field.id}-error`).textContent = field.id === 'topic' ? 'Wpisz temat pytania.' : 'Wpisz pytanie.';
      firstInvalid ??= field;
    }
  }
  if (firstInvalid) { firstInvalid.focus(); return; }
  document.querySelector('#summary-topic').textContent = fields[0].value.trim();
  document.querySelector('#summary-question').textContent = fields[1].value.trim();
  form.hidden = true;
  summary.hidden = false;
  document.querySelector('#summary-title').focus();
});
fields.forEach(field => field.addEventListener('input', () => clearError(field)));
form.addEventListener('reset', () => fields.forEach(clearError));
document.querySelector('#edit').addEventListener('click', () => {
  summary.hidden = true;
  form.hidden = false;
  fields[0].focus();
});

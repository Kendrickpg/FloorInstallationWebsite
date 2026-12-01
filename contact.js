const form = document.querySelector('#inquiry');
const other = document.querySelector('#other');
const details = document.querySelector('#details');
const summary = document.querySelector('#summary');
const choices = [...form.querySelectorAll('[name=floor]')];

function updateChoices() {
  details.hidden = !other.checked;
  form.elements.details.disabled = !other.checked;
  choices[0].setCustomValidity(choices.some(input => input.checked) ? '' : 'Select at least one flooring type.');
}

updateChoices();
window.addEventListener('pageshow', updateChoices);
form.addEventListener('input', () => {
  updateChoices();
  summary.hidden = true;
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const rows = [
    ['Name', data.get('name')],
    ['Company', data.get('company')],
    ['Email', data.get('email')],
    ['Project size', data.get('area') && data.get('area') + ' sq ft'],
    ['Flooring', data.getAll('floor').join(', ')],
    ['Other material', data.get('details')]
  ];
  const list = summary.querySelector('dl');
  list.replaceChildren();
  for (const [label, value] of rows) {
    if (!value) continue;
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
  summary.hidden = false;
  document.querySelector('#summary-title').focus();
});
document.querySelector('#edit').addEventListener('click', () => {
  summary.hidden = true;
  form.elements.namedItem('name').focus();
});

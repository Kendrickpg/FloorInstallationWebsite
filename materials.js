const preview = document.querySelector('#material-preview');
const previewImage = preview.querySelector('.preview-image');
const previewTitle = document.querySelector('#preview-material');
const previewDescription = document.querySelector('#preview-description');
let hoverTimer;
let previewTrigger;

function openMaterial(trigger) {
  clearTimeout(hoverTimer);
  if (preview.open) return;
  previewTrigger = trigger;
  previewImage.src = trigger.querySelector('img').src;
  previewImage.alt = trigger.dataset.alt;
  previewTitle.textContent = trigger.querySelector('span').textContent;
  previewDescription.textContent = trigger.dataset.description;
  preview.showModal();
}

for (const trigger of document.querySelectorAll('.material-choice')) {
  trigger.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || preview.open || hoverTimer) return;
    hoverTimer = setTimeout(() => openMaterial(trigger), 220);
  });
  trigger.addEventListener('pointerleave', () => {
    clearTimeout(hoverTimer);
    hoverTimer = undefined;
  });
  trigger.addEventListener('click', () => openMaterial(trigger));
}

preview.querySelector('.preview-close').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target !== preview) return;
  const rect = preview.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) preview.close();
});
preview.addEventListener('close', () => {
  clearTimeout(hoverTimer);
  hoverTimer = undefined;
  previewTrigger?.focus({ preventScroll: true });
});

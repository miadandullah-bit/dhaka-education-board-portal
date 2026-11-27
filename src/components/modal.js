/**
 * Accessible Modal Dialog Component
 * Supports Escape to close, backdrop click to close, and focus restoration (R-32, R-39).
 */
import { t } from '../i18n/translations.js';

let modalContainer = null;
let lastFocusedElement = null;

function ensureContainer() {
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'modal-root';
    document.body.appendChild(modalContainer);
  }
  return modalContainer;
}

export function closeModal() {
  if (modalContainer) {
    modalContainer.innerHTML = '';
  }
  document.removeEventListener('keydown', handleKeyDown);
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

function handleKeyDown(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal();
  }
}

export function openModal({ title, bodyHtml, onMount }) {
  lastFocusedElement = document.activeElement;
  const root = ensureContainer();

  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title-heading">
        <div class="modal-header">
          <h2 id="modal-title-heading" style="margin:0; font-size: var(--text-xl);">${title}</h2>
          <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="${t('common.close')}">
            ${t('common.close')}
          </button>
        </div>
        <div id="modal-body-content">
          ${bodyHtml}
        </div>
      </div>
    </div>
  `;

  const closeBtn = root.querySelector('#modal-close-btn');
  const backdrop = root.querySelector('#modal-backdrop');

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.removeEventListener('keydown', handleKeyDown);
  document.addEventListener('keydown', handleKeyDown);

  if (typeof onMount === 'function') {
    onMount(root.querySelector('#modal-body-content'));
  }

  closeBtn.focus();
}

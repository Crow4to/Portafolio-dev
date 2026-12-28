'use strict';

const FEEDBACK_DURATION_MS = 2000;
const SUCCESS_LABEL = '¡Correo copiado!';
const ERROR_LABEL = 'No se pudo copiar';

function getEmailAddress() {
  const emailLink = document.querySelector('.email-group a[href^="mailto:"]');
  if (!emailLink) return '';

  const href = emailLink.getAttribute('href') || '';
  return href.replace(/^mailto:/i, '').split('?')[0].trim();
}

function showTemporaryLabel(button, message, originalLabel, state) {
  if (state.timerId !== null) {
    clearTimeout(state.timerId);
  }

  button.textContent = message;
  state.timerId = setTimeout(() => {
    button.textContent = originalLabel;
    state.timerId = null;
  }, FEEDBACK_DURATION_MS);
}

async function copyText(text) {
  if (!text || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
    throw new Error('Clipboard API no disponible');
  }

  await navigator.clipboard.writeText(text);
}

function setupCopyEmail() {
  const button = document.getElementById('copy-email');
  if (!button) return;

  const originalLabel = button.textContent.trim();
  const state = { timerId: null };

  button.addEventListener('click', async () => {
    const email = getEmailAddress();

    try {
      await copyText(email);
      showTemporaryLabel(button, SUCCESS_LABEL, originalLabel, state);
    } catch {
      showTemporaryLabel(button, ERROR_LABEL, originalLabel, state);
    }
  });
}

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function setupAnimations() {
  if (typeof anime !== 'function' || prefersReducedMotion()) return;

  const heroItems = document.querySelectorAll('#inicio .container > *');
  if (heroItems.length > 0) {
    anime({
      targets: heroItems,
      translateY: [12, 0],
      opacity: [0.6, 1],
      duration: 450,
      delay: anime.stagger(50),
      easing: 'easeOutQuad',
    });
  }

  const projectCards = document.querySelectorAll('.project-card');
  if (projectCards.length > 0) {
    anime({
      targets: projectCards,
      translateY: [14, 0],
      opacity: [0.65, 1],
      duration: 500,
      easing: 'easeOutQuad',
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupCopyEmail();
  setupAnimations();
});

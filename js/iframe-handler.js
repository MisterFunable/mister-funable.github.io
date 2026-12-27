// Loads the Airtable view of a page, and offers a retry when it does not arrive.
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const iframe = document.getElementById('airtableFrame');
  if (!iframe) return;

  const url = iframe.dataset.src || iframe.src;
  const TIMEOUT_MS = 45000; // Same as the loading screen
  let timeout;
  let popup;

  function createPopup() {
    popup = document.createElement('div');
    popup.id = 'error-popup';
    popup.className = 'iframe-error-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.setAttribute('aria-labelledby', 'error-title');
    popup.setAttribute('aria-describedby', 'error-description');
    popup.innerHTML = `
      <div class="iframe-error-message">
        <button type="button" class="close-btn" aria-label="Close">&times;</button>
        <span class="error-icon" aria-hidden="true">⚠️</span>
        <h3 id="error-title" class="error-title"
            data-lang-en="The collection did not load"
            data-lang-jp="コレクションを読み込めませんでした"
            data-lang-es="Error al Cargar Colección">The collection did not load</h3>
        <p id="error-description" class="error-description"
           data-lang-en="We could not show the collection here. The network may be slow, or Airtable may be unavailable for now."
           data-lang-jp="ここにコレクションを表示できませんでした。ネットワークが遅いか、Airtableが一時的に利用できない可能性があります。"
           data-lang-es="No pudimos cargar la colección en la vista integrada. Esto puede deberse a problemas de red o Airtable estando temporalmente no disponible.">We could not show the collection here. The network may be slow, or Airtable may be unavailable for now.</p>
        <div class="button-group">
          <button type="button" id="retry-btn" data-lang-en="Try again" data-lang-jp="再試行" data-lang-es="Intentar de Nuevo">Try again</button>
          <button type="button" id="direct-access-btn" data-lang-en="Open in Airtable" data-lang-jp="Airtableで開く" data-lang-es="Abrir en Airtable">Open in Airtable</button>
        </div>
      </div>`;
    document.body.appendChild(popup);
    if (typeof applyLanguage === 'function') applyLanguage(popup);

    popup.querySelector('.close-btn').addEventListener('click', closePopup);
    popup.querySelector('#retry-btn').addEventListener('click', () => {
      closePopup();
      load();
    });
    popup.querySelector('#direct-access-btn').addEventListener('click', () => {
      closePopup();
      window.open(url, '_blank', 'noopener');
    });
    popup.addEventListener('click', (e) => {
      if (e.target === popup) closePopup();
    });
  }

  function showPopup() {
    if (!popup) createPopup();
    popup.classList.add('show');
    document.body.style.overflow = 'hidden';
    popup.querySelector('#retry-btn').focus();
  }

  function closePopup() {
    if (!popup || !popup.classList.contains('show')) return;
    popup.classList.remove('show');
    document.body.style.overflow = '';
  }

  function load() {
    clearTimeout(timeout);
    timeout = setTimeout(showPopup, TIMEOUT_MS);
    iframe.src = url;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopup();
  });

  iframe.addEventListener('load', () => {
    if (!iframe.getAttribute('src')) return; // The empty frame, before load()
    clearTimeout(timeout);
    iframe.style.opacity = '1';
    iframe.classList.add('loaded');
    if (window.hideLoadingScreen) window.hideLoadingScreen();
  });

  setTimeout(load, 100);

  if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    const container = iframe.parentElement;
    container.classList.add('mobile-iframe');
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        container.style.height = `${window.innerHeight * 0.8}px`;
      }, 100);
    });
  }
});

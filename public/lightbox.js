(() => {
  const images = [...document.querySelectorAll('main img')];
  if (!images.length) return;
  images.forEach((img, index) => {
    img.classList.add('lightbox-trigger');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Open image preview');
    img.addEventListener('click', () => openAt(index));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(index); }
    });
  });
  const overlay = document.createElement('div');
  overlay.className = 'image-viewer';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Image preview');
  overlay.innerHTML = '<button class="viewer-close" type="button" aria-label="Close preview">×</button><button class="viewer-prev" type="button" aria-label="Previous image">‹</button><figure class="viewer-stage"><img alt=""><figcaption></figcaption></figure><button class="viewer-next" type="button" aria-label="Next image">›</button><div class="viewer-counter"></div>';
  document.body.appendChild(overlay);
  const preview = overlay.querySelector('img');
  const caption = overlay.querySelector('figcaption');
  const counter = overlay.querySelector('.viewer-counter');
  let active = 0;
  let previousFocus = null;
  function show(index) {
    active = (index + images.length) % images.length;
    const source = images[active];
    preview.src = source.currentSrc || source.src;
    preview.alt = source.alt || 'Photograph';
    caption.textContent = source.alt || '';
    counter.textContent = (active + 1) + ' / ' + images.length;
    overlay.querySelector('.viewer-prev').disabled = images.length < 2;
    overlay.querySelector('.viewer-next').disabled = images.length < 2;
  }
  function openAt(index) {
    previousFocus = document.activeElement;
    show(index);
    overlay.classList.add('is-open');
    document.body.classList.add('viewer-active');
    overlay.querySelector('.viewer-close').focus();
  }
  function close() {
    overlay.classList.remove('is-open');
    document.body.classList.remove('viewer-active');
    preview.removeAttribute('src');
    if (previousFocus) previousFocus.focus();
  }
  overlay.querySelector('.viewer-close').addEventListener('click', close);
  overlay.querySelector('.viewer-prev').addEventListener('click', () => show(active - 1));
  overlay.querySelector('.viewer-next').addEventListener('click', () => show(active + 1));
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(active - 1);
    if (e.key === 'ArrowRight') show(active + 1);
  });
})();
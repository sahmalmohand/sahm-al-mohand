document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.createElement('div');
  overlay.className = 'portfolio-lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'عرض صورة المحفظة');
  overlay.innerHTML = '<button class="portfolio-lightbox-close" type="button" aria-label="إغلاق">×</button><img alt="صورة المحفظة بالحجم الكامل">';
  document.body.appendChild(overlay);
  const preview = overlay.querySelector('img');
  const close = () => { overlay.classList.remove('is-open'); preview.removeAttribute('src'); document.body.style.overflow = ''; };
  document.querySelectorAll('[data-portfolio-image]').forEach(button => {
    button.addEventListener('click', () => { preview.src = button.dataset.portfolioImage; preview.alt = button.querySelector('img')?.alt || 'صورة المحفظة'; overlay.classList.add('is-open'); document.body.style.overflow = 'hidden'; overlay.querySelector('button').focus(); });
  });
  overlay.querySelector('button').addEventListener('click', close);
  overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && overlay.classList.contains('is-open')) close(); });
});

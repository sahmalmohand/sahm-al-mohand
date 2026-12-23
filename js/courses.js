/* =========================================
   EDUCATIONAL COURSES FILTER + REGISTER CTA
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = [...document.querySelectorAll('[data-course-filter]')];
  const courseCards = [...document.querySelectorAll('[data-course-category]')];
  const toast = document.getElementById('courseToast');
  let toastTimer;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.courseFilter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      courseCards.forEach((card) => {
        card.hidden = selected !== 'all' && card.dataset.courseCategory !== selected;
      });
    });
  });

  document.querySelectorAll('[data-course-register]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!toast) return;
      toast.textContent = 'سيتم فتح التسجيل في هذه الدورة قريبًا.';
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
    });
  });
});

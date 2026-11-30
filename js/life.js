const foodTrigger = document.getElementById('foodTrigger');
const foodModal = document.getElementById('foodModal');

if (foodTrigger && foodModal) {
  const openModal = () => {
    foodModal.inert = false;
    foodTrigger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('food-dialog-open');
    foodModal.classList.add('is-open');
    foodModal.setAttribute('aria-hidden', 'false');
    foodModal.querySelector('.food-modal-close').focus();
  };
  const closeModal = () => {
    foodModal.classList.remove('is-open');
    foodModal.setAttribute('aria-hidden', 'true');
    foodModal.inert = true;
    document.body.classList.remove('food-dialog-open');
    foodTrigger.setAttribute('aria-expanded', 'false');
    foodTrigger.focus({ preventScroll: true });
  };

  foodTrigger.addEventListener('click', openModal);
  foodTrigger.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' '){
      event.preventDefault();
      openModal();
    }
  });
  foodModal.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = [...foodModal.querySelectorAll('button, a[href]')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first){
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last){
      event.preventDefault();
      first.focus();
    }
  });
  foodModal.querySelectorAll('[data-food-close]').forEach(el => {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && foodModal.classList.contains('is-open')) closeModal();
  });
}

// the letter — an almost-imperceptible tilt toward the cursor, like a real
// sheet of paper resting on a desk rather than a floating UI card
const letterWrap = document.getElementById('letterWrap');
const letterPage = letterWrap ? letterWrap.querySelector('.letter-page') : null;
const letterReduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const letterIsTouch = window.matchMedia('(hover: none)').matches;
if (letterWrap && letterPage && !letterReduceMotion && !letterIsTouch) {
  letterWrap.addEventListener('mousemove', (e) => {
    const rect = letterWrap.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    letterPage.style.setProperty('--letter-tilt-x', `${(px - 0.5) * 1.1}deg`);
    letterPage.style.setProperty('--letter-tilt-y', `${(0.5 - py) * 0.8}deg`);
  });
  letterWrap.addEventListener('mouseleave', () => {
    letterPage.style.setProperty('--letter-tilt-x', '0deg');
    letterPage.style.setProperty('--letter-tilt-y', '0deg');
  });
}

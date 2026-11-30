const desk = document.getElementById('flatlayCanvas');
const deskMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (desk && !deskMotion.matches){
  function playDeskEntry(){
    desk.classList.remove('desk-entry-wait');
    desk.classList.add('desk-entry-play');
    setTimeout(() => desk.classList.remove('desk-entry-play'), 3500);
  }
  if (document.querySelector('.intro-overlay')){
    desk.classList.add('desk-entry-wait');
    window.addEventListener('bria:intro-complete', playDeskEntry, { once: true });
    // Restore content immediately if the viewer enables reduced motion.
    deskMotion.addEventListener('change', () => desk.classList.remove('desk-entry-wait', 'desk-entry-play'));
  } else playDeskEntry();
}

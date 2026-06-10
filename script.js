const leadBtn = document.getElementById('leadBtn');
const leadState = document.getElementById('leadState');
let opted = false;
if (leadBtn) {
  leadBtn.addEventListener('click', () => {
    opted = !opted;
    leadState.textContent = opted ? 'Opted in — qualified contractor intro queued' : 'Not opted in';
    leadState.style.color = opted ? '#0e8f58' : '#657084';
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) { event.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
});

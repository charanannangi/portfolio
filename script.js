const overlay = document.getElementById('overlay');
const ripple  = document.getElementById('ripple');
const resume  = document.getElementById('resume');
const leftCol = document.querySelector('.left-col');
const fadeEls = document.querySelectorAll('.fade-in');

overlay.addEventListener('click', function (e) {
  // position ripple at click point
  ripple.style.left = e.clientX + 'px';
  ripple.style.top  = e.clientY + 'px';
  ripple.classList.add('animate');

  // hide overlay after ripple peaks
  setTimeout(() => {
    overlay.classList.add('hidden');
    resume.classList.add('visible');
    leftCol.classList.add('visible');
    fadeEls.forEach(el => el.classList.add('visible'));
  }, 400);
});

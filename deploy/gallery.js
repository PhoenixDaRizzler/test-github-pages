/* Progressive case-study browser: with no script, both studies remain readable. */
(() => {
  'use strict';
  const deck = document.getElementById('case-deck');
  const bar = document.querySelector('.study-browser');
  if (!deck || !bar) return;
  const studies = Array.from(deck.querySelectorAll('article'));
  if (studies.length < 2) return;
  const count = bar.querySelector('.study-count');
  const status = document.querySelector('[data-case-status]');
  const format = n => String(n).padStart(2, '0');
  let active = 0;
  function show(index, announce) {
    active = (index + studies.length) % studies.length;
    studies.forEach((study, i) => { study.hidden = i !== active; });
    count.textContent = 'Case ' + format(active + 1) + ' / ' + format(studies.length);
    if (announce) status.textContent = 'Case ' + (active + 1) + ' of ' + studies.length + ': ' + studies[active].querySelector('h3').textContent;
  }
  function fromHash() {
    const match = studies.findIndex(study => '#' + study.id === location.hash);
    if (match !== -1) show(match, false);
  }
  bar.addEventListener('click', event => {
    const button = event.target.closest('[data-case-step]');
    if (button) show(active + Number(button.dataset.caseStep), true);
  });
  bar.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (step) { event.preventDefault(); show(active + step, true); }
  });
  show(0, false);
  fromHash();
  bar.hidden = false;
  window.addEventListener('hashchange', fromHash);
})();

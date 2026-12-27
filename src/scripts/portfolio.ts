const menu = document.querySelector<HTMLButtonElement>('.menu')!;
const nav = document.querySelector('nav')!;
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.onclick = () =>
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target as Node)) closeMenu();
});
document.addEventListener('focusin', (event) => {
  if (!nav.contains(event.target as Node)) closeMenu();
});
matchMedia('(max-width:735px)').addEventListener('change', closeMenu);

const cards = Array.from(document.querySelectorAll<HTMLButtonElement>('.case'));
const extra = cards.filter((card) => card.hasAttribute('data-extra'));
const toggle = document.querySelector<HTMLButtonElement>('.all')!;
const dialog = document.querySelector('dialog')!;
function expand(on: boolean) {
  extra.forEach((c) => (c.hidden = !on));
  toggle.setAttribute('aria-expanded', String(on));
  toggle.querySelector('span')!.textContent = on
    ? 'Show fewer projects'
    : `View all ${cards.length} projects`;
}
toggle.hidden = !extra.length;
toggle.addEventListener('click', () => {
  const on = extra[0].hidden;
  expand(on);
  history.replaceState(null, '', on ? '#all-projects' : '#projects');
  const target = on ? extra[0] : cards[0];
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
});

// Critically damped spring, preserving position and velocity on reversal.
let x = 0,
  v = 0,
  target = 0,
  frame = 0,
  last = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
function update(now: number) {
  const dt = Math.max(0.001, Math.min(0.045, (now - last) / 1000));
  last = now;
  const w = 22,
    delta = x - target,
    k = v + w * delta,
    e = Math.exp(-w * dt);
  x = target + (delta + k * dt) * e;
  v = (v - w * k * dt) * e;
  if (reduce.matches || (Math.abs(x - target) < 0.001 && Math.abs(v) < 0.025)) {
    x = target;
    v = 0;
  }
  dialog.style.setProperty('--p', String(x));
  dialog.style.transform = reduce.matches
    ? 'none'
    : 'translateY(' + (1 - x) * 38 + 'px) scale(' + (0.95 + 0.05 * x) + ')';
  frame = 0;
  if (x !== target || v) frame = requestAnimationFrame(update);
  else if (!target) dialog.close();
}
function move(goal: number) {
  target = goal;
  if (!frame) {
    last = performance.now();
    frame = requestAnimationFrame(update);
  }
}
function show(btn: HTMLButtonElement) {
  const template = document.getElementById('detail-' + btn.dataset.slug) as HTMLTemplateElement;
  const rect = btn.getBoundingClientRect();
  document.getElementById('modalName')!.textContent = btn.querySelector('.name')!.textContent!.trim();
  dialog.querySelector('.copy')!.replaceChildren(template.content.cloneNode(true));
  dialog.style.transformOrigin = (rect.left + rect.width / 2 < innerWidth / 2 ? '25%' : '75%') + ' 90%';
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  move(1);
}
cards.forEach((btn) =>
  btn.addEventListener('click', () => {
    history.pushState({ fromGrid: true }, '', '#' + btn.dataset.slug);
    show(btn);
  })
);
function dismiss() {
  if (!target) return;
  if (history.state?.fromGrid) history.back();
  else {
    history.replaceState(null, '', extra[0]?.hidden ? '#projects' : '#all-projects');
    move(0);
  }
}
// Keep previously shared portfolio links working.
const legacy: Record<string, string> = {
  work: 'projects',
  resume: 'experience',
  journey: 'about',
  manifesto: 'about',
  writing: 'contact',
  services: 'projects',
};
function route() {
  const hash = location.hash.slice(1);
  const btn = cards.find((card) => card.dataset.slug === hash);
  if (hash === 'all-projects' || btn?.hasAttribute('data-extra')) expand(true);
  if (hash === 'all-projects' && !dialog.open) document.getElementById('projects')!.scrollIntoView();
  if (Object.hasOwn(legacy, hash)) document.getElementById(legacy[hash])?.scrollIntoView();
  if (btn) {
    btn.focus({ preventScroll: true });
    show(btn);
  } else if (dialog.open) move(0);
}
window.addEventListener('popstate', route);
dialog.querySelector('button')!.onclick = dismiss;
dialog.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
dialog.onclick = (e) => {
  if (e.target === dialog) dismiss();
};
route();

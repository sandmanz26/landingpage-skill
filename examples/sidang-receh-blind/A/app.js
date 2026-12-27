/* Sidang Receh: demo behaviour only. Nothing is sent anywhere; votes live on this page. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Entry signal (recipe reveal-on-entry): .is-in once a group enters the screen.
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }) : null;
  for (const el of document.querySelectorAll('[data-enter]')) io ? io.observe(el) : el.classList.add('is-in');

  // Phone bar: appears once the hero case has scrolled away, so it never covers the open case.
  const bar = document.querySelector('.phone-bar');
  const heroCase = document.querySelector('.hero-case');
  if (bar && heroCase && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('is-shown', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroCase);
  } else if (bar) bar.classList.add('is-shown');

  // Votes: the demo count moves by the visitor's own vote only.
  for (const box of document.querySelectorAll('.vote')) {
    const base = { guilty: +box.dataset.guilty, innocent: +box.dataset.innocent };
    const ng = box.querySelector('.n-g');
    const ni = box.querySelector('.n-i');
    const bar = box.querySelector('.tally-g');
    const buttons = box.querySelectorAll('[data-vote]');
    const show = (pick) => {
      const g = base.guilty + (pick === 'guilty' ? 1 : 0);
      const i = base.innocent + (pick === 'innocent' ? 1 : 0);
      ng.textContent = g; ni.textContent = i;
      if (bar) bar.style.setProperty('--g', `${Math.round((g / (g + i)) * 100)}%`);
    };
    show(null);
    buttons.forEach((b) => b.addEventListener('click', () => {
      const pick = b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.vote;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.vote === pick)));
      box.classList.toggle('is-voted', !!pick);
      show(pick);
      if (pick && box.closest('.hero-case')) document.getElementById('notify')?.classList.add('is-ready');
    }));
  }

  // Notify me (not connected yet).
  const notify = document.getElementById('notify');
  if (notify) notify.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = notify.querySelector('input');
    const msg = notify.querySelector('.notify-msg');
    const ok = input.value.trim().length >= 6;
    msg.classList.toggle('is-error', !ok);
    input.toggleAttribute('aria-invalid', !ok);
    msg.textContent = ok ? 'Noted. You hear the moment the stamp comes down. (Demo: not connected yet.)' : 'Add a WhatsApp number or an email first.';
    if (!ok) input.focus();
  });

  // Stamp the verdict: the signature motion lands once the ruling opens.
  for (const b of document.querySelectorAll('.stamp-btn[aria-controls]')) {
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    if (!panel) continue;
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
      b.closest('.verdict-case')?.classList.toggle('is-stamped', open);
      b.querySelector('span').textContent = open ? 'Lift the stamp' : 'Stamp the verdict';
    });
  }

  // Sentences: at most two, carried from the menu into the form.
  const menu = [...document.querySelectorAll('input[name="menu"]')];
  const chips = [...document.querySelectorAll('input[name="sentence"]')];
  const menuMsg = document.querySelector('.menu-msg');
  const limit = (list, changed, say) => {
    const picked = list.filter((x) => x.checked);
    if (picked.length > 2) { changed.checked = false; if (say) say('Two sentences at most. Untick one first.'); return false; }
    return true;
  };
  const sync = (from, to) => to.forEach((t) => { t.checked = from.some((f) => f.checked && f.value === t.value); });
  menu.forEach((m) => m.addEventListener('change', () => {
    if (!limit(menu, m, (s) => { menuMsg.textContent = s; })) return;
    sync(menu, chips);
    const n = menu.filter((x) => x.checked).length;
    menuMsg.textContent = n ? `${n} of 2 picked. They are waiting in your filing below.` : 'Ticked sentences go straight into your filing.';
  }));
  const formMsg = document.querySelector('.form-msg');
  chips.forEach((c) => c.addEventListener('change', () => {
    if (limit(chips, c, (s) => { formMsg.classList.add('is-error'); formMsg.textContent = s; })) { formMsg.textContent = ''; sync(chips, menu); }
  }));

  // File a case: counter, validation, idle → sending → sent.
  const form = document.getElementById('file-form');
  if (form) {
    const charge = form.querySelector('#f-charge');
    const count = form.querySelector('#f-count');
    const msg = form.querySelector('.form-msg');
    const live = form.querySelector('#f-count-live');
    charge.addEventListener('input', () => {
      const left = 280 - charge.value.length;
      count.textContent = `${left} characters left`;
      live.textContent = left <= 20 && left % 10 === 0 ? `${left} characters left` : '';
    });
    form.addEventListener('click', (e) => {
      const s = e.target.closest('[data-share]');
      if (!s) return;
      if (!form.classList.contains('is-sent')) { e.preventDefault(); msg.classList.add('is-error'); msg.textContent = 'Send the summons first, then share it.'; return; }
      if (s.dataset.share === 'copy') { navigator.clipboard?.writeText('sidangreceh.example/s/demo').catch(() => {}); msg.classList.remove('is-error'); msg.textContent = 'Demo link copied: sidangreceh.example/s/demo. Paste it in the group chat.'; }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const who = form.querySelector('#f-who');
      const missing = !who.value.trim() ? who : !charge.value.trim() ? charge : null;
      msg.classList.toggle('is-error', !!missing);
      [who, charge].forEach((f) => f.removeAttribute('aria-invalid'));
      if (missing) {
        missing.setAttribute('aria-invalid', 'true');
        msg.textContent = missing === who ? 'Who is the accused? A nickname is enough.' : 'Write the charge first, in one or two sentences.';
        missing.focus();
        return;
      }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending…';
      setTimeout(() => {
        form.classList.add('is-sent');
        btn.textContent = 'Summons ready';
        msg.textContent = `Summons for @${who.value.trim().replace(/^@/, '')} is ready. Demo: nothing was sent. In the real court they get a link and 48 hours to accept.`;
      }, calm.matches ? 0 : 500);
    });
  }
})();

// Sidang Receh preview. Everything here runs in the browser; nothing is sent anywhere.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch { /* storage off */ } }
  };

  /* ---------- Be the jury ---------- */
  const BASE = { guilty: 31, innocent: 12 };
  const PUNISHMENTS = [
    'Buy the next five gorengan for the table.',
    'Eat the next gorengan without chili.',
    'Post “I ate five” in the group chat, unedited.',
    'Carry everyone’s gorengan home next time.'
  ];
  const buttons = [...document.querySelectorAll('.vote-btn')];
  const tally = $('tally'), fill = $('bar-fill'), panel = $('verdict');
  const ruling = $('ruling'), punish = $('punish');
  let pick = Number(store.get('sr-punish')) || 0;

  function render(vote, animate) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.vote === vote)));
    if (!vote) {
      tally.textContent = `So far: ${BASE.guilty} guilty, ${BASE.innocent} not guilty. Vote to open the verdict.`;
      fill.style.inlineSize = Math.round(BASE.guilty / (BASE.guilty + BASE.innocent) * 100) + '%';
      panel.hidden = true;
      panel.removeAttribute('data-open');
      return;
    }
    const g = BASE.guilty + (vote === 'guilty' ? 1 : 0);
    const n = BASE.innocent + (vote === 'innocent' ? 1 : 0);
    fill.style.inlineSize = Math.round(g / (g + n) * 100) + '%';
    tally.textContent = `With your vote: ${g} guilty, ${n} not guilty.`;
    ruling.textContent = vote === 'guilty'
      ? `Guilty, ${g} to ${n}. The jury agrees with you.`
      : `Guilty, ${g} to ${n}. You were outvoted.`;
    punish.textContent = PUNISHMENTS[pick % PUNISHMENTS.length];
    panel.hidden = false;
    if (animate) {
      panel.removeAttribute('data-open');
      void panel.offsetWidth;
      panel.setAttribute('data-open', '');
    }
  }

  buttons.forEach(b => b.addEventListener('click', () => {
    const vote = b.dataset.vote;
    store.set('sr-vote', vote);
    render(vote, true);
  }));
  $('redraw').addEventListener('click', () => {
    pick = (pick + 1) % PUNISHMENTS.length;
    store.set('sr-punish', String(pick));
    punish.textContent = PUNISHMENTS[pick];
  });
  $('revote').addEventListener('click', () => {
    store.set('sr-vote', null);
    render(null);
    buttons[0].focus();
  });
  render(store.get('sr-vote'), false);

  /* ---------- Follow the tied case ---------- */
  const follow = $('follow'), followNote = $('follow-note');
  function renderFollow(on) {
    follow.setAttribute('aria-pressed', String(on));
    follow.textContent = on ? 'Following' : 'Follow this case';
    followNote.textContent = on
      ? 'Saved in this browser. In this preview no alerts are sent.'
      : '';
  }
  follow.addEventListener('click', () => {
    const on = follow.getAttribute('aria-pressed') !== 'true';
    store.set('sr-follow', on ? '1' : null);
    renderFollow(on);
  });
  renderFollow(store.get('sr-follow') === '1');

  /* ---------- Copy the verdict ---------- */
  const copyNote = $('copy-note');
  $('copy').addEventListener('click', async () => {
    const text = 'Sidang Receh verdict: Nadia vs. Raka. Claim: "I only had three." Evidence: five chili stems. Jury: 31 guilty, 12 not guilty. Ruling: guilty. Punishment: buy the next five gorengan for the table. (Sample verdict)';
    try {
      await navigator.clipboard.writeText(text);
      copyNote.textContent = 'Copied the verdict text.';
    } catch {
      copyNote.textContent = 'This browser blocked copying. Select the verdict above and copy it by hand.';
    }
  });

  /* ---------- File a case (preview only) ---------- */
  const form = $('file-form'), what = $('f-what'), claim = $('f-claim');
  const pvTitle = $('pv-title'), pvClaim = $('pv-claim'), fileNote = $('file-note');
  const saved = (() => { try { return JSON.parse(store.get('sr-case') || 'null'); } catch { return null; } })();
  if (saved) { what.value = saved.what || ''; claim.value = saved.claim || ''; }
  function preview() {
    pvTitle.textContent = what.value.trim() || what.placeholder;
    const c = claim.value.trim() || claim.placeholder;
    pvClaim.textContent = `“${c.replace(/^["“]|["”]$/g, '')}”`;
  }
  what.addEventListener('input', preview);
  claim.addEventListener('input', preview);
  preview();
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!what.value.trim()) {
      fileNote.textContent = 'Write what happened first, in a few words.';
      what.focus();
      return;
    }
    store.set('sr-case', JSON.stringify({ what: what.value.trim(), claim: claim.value.trim() }));
    fileNote.textContent = 'Filing is not open yet, so nothing was sent. Your case is saved in this browser for later.';
  });
})();

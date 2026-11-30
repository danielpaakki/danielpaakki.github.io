(() => {
  const $ = (s) => document.querySelector(s);
  const FILL = { k: '#1f2937', g: '#9ca3af', w: '#ffffff' };
  const POS = {
    1: [[50,50]], 2: [[30,50],[70,50]], 3: [[30,33],[70,33],[50,70]],
    4: [[29,29],[71,29],[29,71],[71,71]], 5: [[27,27],[73,27],[50,50],[27,73],[73,73]],
    6: [[24,32],[50,32],[76,32],[24,68],[50,68],[76,68]],
  };
  const STORE = 'reasoniq-result';

  function shapeSVG(s, cx, cy, rad, fill, rot) {
    const st = `fill="${FILL[fill]}" stroke="#1f2937" stroke-width="2.5"`;
    if (s === 'circle') return `<circle cx="${cx}" cy="${cy}" r="${rad}" ${st}/>`;
    if (s === 'square') return `<rect x="${cx-rad*.85}" y="${cy-rad*.85}" width="${rad*1.7}" height="${rad*1.7}" ${st}/>`;
    if (s === 'triangle') return `<polygon points="${cx},${cy-rad} ${cx+rad*.95},${cy+rad*.75} ${cx-rad*.95},${cy+rad*.75}" ${st}/>`;
    if (s === 'diamond') return `<polygon points="${cx},${cy-rad} ${cx+rad*.8},${cy} ${cx},${cy+rad} ${cx-rad*.8},${cy}" ${st}/>`;
    if (s === 'arrow') return `<g transform="rotate(${rot} ${cx} ${cy})"><polygon points="${cx},${cy-34} ${cx+20},${cy-8} ${cx+8},${cy-8} ${cx+8},${cy+32} ${cx-8},${cy+32} ${cx-8},${cy-8} ${cx-20},${cy-8}" ${st}/></g>`;
    return '';
  }
  function cellSVG(c) {
    const rad = c.n === 1 ? 26 : c.n <= 4 ? 15 : 12;
    const body = POS[c.n].map(([x,y]) => shapeSVG(c.s, x, y, rad, c.f, c.r)).join('');
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
  }

  let order = [], idx = 0, answers = [], deadline = 0, timer = null;

  function show(id) { document.querySelectorAll('.screen').forEach(e => e.hidden = e.id !== id); window.scrollTo(0, 0); }

  function start() {
    // Keep category blocks but shuffle option order per question.
    order = QUESTIONS.map((q, i) => ({ i, perm: shuffle(q.options.map((_, k) => k)) }));
    answers = new Array(QUESTIONS.length).fill(null);
    idx = 0;
    deadline = Date.now() + CONFIG.timeLimitMinutes * 60000;
    timer = setInterval(tick, 1000); tick();
    show('quiz'); render();
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function tick() {
    const left = Math.max(0, deadline - Date.now());
    const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
    $('#timer').textContent = `${m}:${String(s).padStart(2, '0')}`;
    $('#timer').classList.toggle('low', left < 120000);
    if (left <= 0) finish();
  }

  function render() {
    const { i, perm } = order[idx], q = QUESTIONS[i];
    $('#progress-text').textContent = `Question ${idx + 1} of ${QUESTIONS.length}`;
    $('#progress-bar').style.width = `${(idx / QUESTIONS.length) * 100}%`;
    $('#prompt').textContent = q.prompt;
    const vis = $('#visual');
    if (q.type === 'matrix') {
      vis.hidden = false;
      vis.innerHTML = q.cells.map(c => `<div class="cell">${cellSVG(c)}</div>`).join('') + '<div class="cell missing">?</div>';
    } else { vis.hidden = true; vis.innerHTML = ''; }
    const opts = $('#options');
    opts.className = 'options' + (q.type === 'matrix' ? ' visual-options' : '');
    opts.innerHTML = '';
    perm.forEach((k, pos) => {
      const b = document.createElement('button');
      b.className = 'option' + (answers[i] === k ? ' selected' : '');
      b.innerHTML = q.type === 'matrix'
        ? `<span class="label">${'ABCDEF'[pos]}</span>${cellSVG(q.options[k])}`
        : `<span class="label">${'ABCDEF'[pos]}</span><span>${q.options[k]}</span>`;
      b.onclick = () => { answers[i] = k; render(); setTimeout(next, 180); };
      opts.appendChild(b);
    });
    $('#back').disabled = idx === 0;
    $('#skip').textContent = idx === order.length - 1 ? 'Finish' : 'Skip';
  }
  function next() { if (idx < order.length - 1) { idx++; render(); } else finish(); }

  // Provisional scoring: NOT normed. Assumes a typical adult averages ~55% (SD 18%).
  // Replace with real norms once you have collected enough anonymous results.
  function estimateIQ(pct) {
    const iq = Math.round(100 + 15 * (pct - 0.55) / 0.18);
    return Math.max(70, Math.min(145, iq));
  }
  function percentile(iq) {
    const z = (iq - 100) / 15, t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    p = z > 0 ? 1 - p : p;
    return Math.max(1, Math.min(99, Math.round(p * 100)));
  }

  function finish() {
    clearInterval(timer);
    const cats = {};
    QUESTIONS.forEach((q, i) => {
      cats[q.cat] ??= { right: 0, total: 0 };
      cats[q.cat].total++;
      if (answers[i] === q.answer) cats[q.cat].right++;
    });
    const right = Object.values(cats).reduce((a, c) => a + c.right, 0);
    const iq = estimateIQ(right / QUESTIONS.length);
    const result = { right, total: QUESTIONS.length, iq, pct: percentile(iq), cats, date: new Date().toISOString() };
    localStorage.setItem(STORE, JSON.stringify(result));
    showResult(result);
  }

  function band(iq) {
    if (iq >= 130) return 'Very superior'; if (iq >= 120) return 'Superior';
    if (iq >= 110) return 'High average'; if (iq >= 90) return 'Average';
    if (iq >= 80) return 'Low average'; return 'Below average';
  }

  function unlocked() {
    if (!CONFIG.paywallEnabled) return true;
    const p = new URLSearchParams(location.search).get('unlock');
    if (p && p === CONFIG.unlockCode) localStorage.setItem(STORE + '-paid', '1');
    return localStorage.getItem(STORE + '-paid') === '1';
  }

  function showResult(r) {
    show('result');
    const open = unlocked();
    $('#teaser').hidden = open; $('#report').hidden = !open;
    $('#teaser-range').textContent = r.iq >= 100 ? 'above 100' : 'within the 70–100 range';
    $('#pay-btn').textContent = `Unlock full report — ${CONFIG.price}`;
    $('#pay-btn').onclick = () => {
      if (!CONFIG.stripePaymentLink) { alert('Payment link not configured yet (see config.js).'); return; }
      location.href = CONFIG.stripePaymentLink;
    };
    if (!open) return;
    $('#iq').textContent = r.iq;
    $('#band').textContent = band(r.iq);
    $('#pct').textContent = `Higher than about ${r.pct}% of people (estimate)`;
    $('#raw').textContent = `${r.right} / ${r.total} correct`;
    $('#cats').innerHTML = Object.entries(r.cats).map(([k, c]) => {
      const p = Math.round(100 * c.right / c.total);
      return `<div class="cat"><div class="cat-head"><span>${CATEGORY_NAMES[k]}</span><span>${c.right}/${c.total}</span></div><div class="bar"><div style="width:${p}%"></div></div></div>`;
    }).join('');
    $('#cert-date').textContent = new Date(r.date).toLocaleDateString();
    $('#cert-iq').textContent = r.iq;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.brand').forEach(e => e.textContent = CONFIG.brand);
    document.title = `${CONFIG.brand} — Reasoning & IQ estimate test`;
    $('#minutes').textContent = CONFIG.timeLimitMinutes;
    $('#count').textContent = QUESTIONS.length;
    $('#start').onclick = start;
    $('#back').onclick = () => { if (idx > 0) { idx--; render(); } };
    $('#skip').onclick = next;
    $('#retake').onclick = () => { localStorage.removeItem(STORE); show('intro'); };
    $('#print').onclick = () => {
      const name = $('#cert-name-input').value.trim();
      $('#cert-name').textContent = name || '—';
      window.print();
    };
    const saved = localStorage.getItem(STORE);
    if (saved && new URLSearchParams(location.search).has('unlock')) showResult(JSON.parse(saved));
    else if (saved) { $('#resume').hidden = false; $('#resume').onclick = () => showResult(JSON.parse(saved)); }
  });
})();

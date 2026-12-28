// 메뉴, 첫 화면 모터 그림, 논문 필터, 갤러리 창
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const menu = $('.menu'), nav = $('#nav');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && setMenu(false));

  // 12슬롯 4극 영구자석 모터. 슬롯 전류 cos(θ - 60°k)의 최댓값을 회전자 자석 축이 따라간다.
  const svg = $('#motor');
  if (svg) {
    const colors = { a: 'var(--ma)', b: 'var(--mb)', c: 'var(--mc)' };
    const TAU = Math.PI * 2, cx = 280, cy = 218;
    const pt = (r, t) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    const sector = (r1, r2, t1, t2) =>
      `M${pt(r2, t1)}A${r2} ${r2} 0 0 1 ${pt(r2, t2)}L${pt(r1, t2)}A${r1} ${r1} 0 0 0 ${pt(r1, t1)}Z`;
    const phases = ['a', 'c', 'b'];
    const slots = Array.from({ length: 12 }, (_, k) => {
      const t = k * TAU / 12;
      return `<path class="slot" d="${sector(140, 184, t - .17, t + .17)}" fill="${colors[phases[k % 3]]}"/>`;
    }).join('');
    const magnets = [0, 1, 2, 3].map(k => {
      const t = k * TAU / 4;
      return `<path d="${sector(98, 120, t - .56, t + .56)}" fill="${k % 2 ? 'var(--mmag)' : 'var(--ma)'}"/>`;
    }).join('');
    const wave = [['a', 0], ['b', 1], ['c', 2]].map(([p]) =>
      `<path class="wave" fill="none" stroke="${colors[p]}" stroke-width="3" stroke-linecap="round"/>`).join('');
    svg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="206" fill="var(--mbody)" stroke="var(--medge)" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="131" fill="var(--mgap)"/>
      ${slots}
      <g id="rotor"><circle cx="${cx}" cy="${cy}" r="124" fill="var(--mrot)"/>${magnets}
        <circle cx="${cx}" cy="${cy}" r="34" fill="var(--mgap)"/><rect x="${cx + 24}" y="${cy - 7}" width="16" height="14" fill="var(--mgap)"/></g>
      <line x1="20" x2="540" y1="500" y2="500" stroke="var(--max)" stroke-width="2"/>${wave}
      ${['a', 'b', 'c'].map(p => `<circle class="dot" r="7" cx="500" fill="${colors[p]}"/>`).join('')}`;
    const slotEls = $$('.slot', svg), waves = $$('.wave', svg), dots = $$('.dot', svg), rotor = $('#rotor', svg);
    const draw = th => {
      slotEls.forEach((s, k) => s.setAttribute('opacity', (.14 + .86 * Math.abs(Math.cos(th - k * TAU / 6))).toFixed(2)));
      rotor.setAttribute('transform', `rotate(${(th / 2 * 360 / TAU).toFixed(2)} ${cx} ${cy})`);
      [0, 1, 2].forEach(i => {
        const y = x => 500 - 42 * Math.cos(th - (500 - x) / 480 * TAU * 1.5 - i * TAU / 3);
        let d = '';
        for (let x = 20; x <= 500; x += 8) d += `${d ? 'L' : 'M'}${x} ${y(x).toFixed(1)}`;
        waves[i].setAttribute('d', d);
        dots[i].setAttribute('cy', y(500).toFixed(1));
      });
    };
    draw(.6);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let seen = true;
      new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(svg);
      const tick = t => { if (seen) draw(.6 + t / 1000 * 1.3); requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }
  }

  const q = $('#q');
  if (q) {
    let type = 'all';
    const apply = () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      let any = false;
      $$('.kind').forEach(kind => {
        let shown = 0;
        $$('.year', kind).forEach(year => {
          let n = 0;
          $$('.paper', year).forEach(p => {
            const text = (p.textContent + ' ' + $('.y', year).textContent).toLowerCase();
            p.hidden = !((type === 'all' || type === kind.dataset.type) && words.every(w => text.includes(w)));
            if (!p.hidden) n++;
          });
          year.hidden = !n; shown += n;
        });
        kind.hidden = !shown; any = any || shown > 0;
      });
      $('#none').hidden = any;
    };
    $$('.tabs button').forEach(b => b.addEventListener('click', () => {
      type = b.dataset.f;
      $$('.tabs button').forEach(o => o.setAttribute('aria-pressed', o === b));
      apply();
    }));
    q.addEventListener('input', apply);
  }

  const openAlbum = id => { const d = document.getElementById('d-' + id); if (d && !d.open) { d.showModal(); d.scrollTop = 0; } };
  $$('[data-album]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openAlbum(a.id); }));
  const fromHash = () => openAlbum(decodeURIComponent(location.hash.slice(1)));
  addEventListener('hashchange', fromHash); fromHash();

  $$('[data-zoom]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const d = document.createElement('dialog'), x = document.createElement('button'), img = $('img', a).cloneNode();
    d.className = 'zoom'; x.className = 'x'; x.textContent = document.documentElement.lang === 'ko' ? '닫기' : 'Close';
    d.append(x, img); document.body.append(d);
    d.addEventListener('close', () => d.remove());
    d.showModal();
  }));
  document.addEventListener('click', e => {
    if (e.target.closest('dialog .x') || e.target.nodeName === 'DIALOG') e.target.closest('dialog').close();
  });
}

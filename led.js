/* NEXOVALİS: piksel piksel toplanır, fareyle ve kaydırınca dağılır. Bazı yerler titrer, bazı pikseller patlak. */
function ledTabela(cv, kelime = 'NEXOVALİS') {
  const c = cv.getContext('2d'), fare = { x: -999, y: -999 };
  const durgun = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kayan = !!cv.closest('.hero');
  let W, H, ara, noktalar = [], tamirBitis = 0, gruplar = [], renk;
  function kur() {
    W = cv.clientWidth; H = cv.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    const g = document.createElement('canvas'); g.width = W; g.height = H;
    const x = g.getContext('2d', { willReadFrequently: true });
    x.font = '800 100px Unbounded, sans-serif';
    const boy = Math.min(W * 90 / x.measureText(kelime).width, H * .7);
    ara = W < 700 ? 3 : 5;
    x.font = `800 ${boy}px Unbounded, sans-serif`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(kelime, W / 2, H / 2);
    const veri = x.getImageData(0, 0, W, H).data;
    const eski = noktalar;
    noktalar = [];
    for (let j = 0; j < H; j += ara) for (let i = 0; i < W; i += ara)
      if (veri[(j * W + i) * 4 + 3] > 128) noktalar.push({
        tx: i, ty: j, vx: 0, vy: 0, r: Math.random(),
        x: durgun ? i : eski.length ? eski[noktalar.length % eski.length].x : Math.random() * W,
        y: durgun ? j : eski.length ? eski[noktalar.length % eski.length].y : Math.random() * H,
        ox: (Math.random() - .5) * W, oy: (Math.random() - .4) * H
      });
    const harita = new Map(noktalar.map(n => [`${n.tx},${n.ty}`, n]));
    gruplar = Array.from({ length: noktalar.length / 45 | 0 }, () => {
      const ilk = noktalar[Math.random() * noktalar.length | 0];
      const g = { yanik: true, patlak: Math.random() < .3, sonraki: performance.now() + Math.random() * 7000 };
      [[0, 0], [1, 0], [0, 1], [1, 1]].slice(0, 3 + (Math.random() * 2 | 0)).forEach(([a, b]) => {
        const n = harita.get(`${ilk.tx + a * ara},${ilk.ty + b * ara}`);
        if (n) n.g = g;
      });
      return g;
    });
  }
  function ciz(t = 0) {
    if (!durgun) requestAnimationFrame(ciz);
    if (cv.getBoundingClientRect().bottom < 0) return;
    const p = kayan && !durgun ? Math.min(1, scrollY / (innerHeight * .8)) : 0;
    const tamir = Date.now() < tamirBitis;
    c.clearRect(0, 0, W, H);
    for (const g of gruplar) if (!g.patlak && t > g.sonraki) {
      g.yanik = !g.yanik;
      g.sonraki = t + (g.yanik ? 1500 + Math.random() * 7000 : 400 + Math.random() * 3000);
    }
    for (const n of noktalar) {
      const dx = n.x - fare.x, dy = n.y - fare.y, u = Math.hypot(dx, dy) || 1;
      if (u < 100) { const f = (100 - u) / 20; n.vx += dx / u * f; n.vy += dy / u * f; }
      n.vx = (n.vx + (n.tx + n.ox * p - n.x) * .02) * .86;
      n.vy = (n.vy + (n.ty + n.oy * p - n.y) * .02) * .86;
      n.x += n.vx; n.y += n.vy;
      const sonuk = !tamir && n.g && (n.g.patlak || !n.g.yanik);
      c.fillStyle = sonuk ? '#2d2466' : renk ? (n.r < .7 ? renk : '#F2F0FF') : n.r < .05 ? '#FF6B5E' : n.r < .3 ? '#4D7CFF' : '#F2F0FF';
      c.fillRect(n.x, n.y, ara * .65, ara * .65);
    }
  }
  const tasi = e => { const r = cv.getBoundingClientRect(); fare.x = e.clientX - r.left; fare.y = e.clientY - r.top; };
  const birak = e => { if (e.pointerType === 'touch') fare.x = fare.y = -999; };
  addEventListener('pointermove', tasi);
  addEventListener('pointerdown', tasi);
  addEventListener('pointerup', birak);
  addEventListener('pointercancel', birak);
  addEventListener('resize', () => { if (W && cv.clientWidth !== W) { kur(); if (durgun) ciz(); } });
  document.fonts.load('800 100px Unbounded', 'NEXOVALİS').finally(() => { kur(); ciz(); });
  return { yaz(k, r) { kelime = k; renk = r; if (W) { kur(); if (durgun) ciz(); } }, onar() { tamirBitis = Date.now() + 6000; if (durgun) { ciz(); setTimeout(ciz, 6100); } } };
}

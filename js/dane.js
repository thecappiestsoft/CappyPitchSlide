/* CappyPitchSlide – kształty do zaśpiewania, trasy i zagadki. Czysta matematyka: u = 0–1 (czas), wynik 0–1 (wysokość). */
(function (g) {
  const PS = g.PS = g.PS || {}, kl = x => Math.min(1, Math.max(0, x)), ea = t => { t = kl(t); return t * t * (3 - 2 * t); }, schody = (n, a, b) => u => a + (b - a) * Math.min(n - 1, Math.floor(u * n)) / (n - 1);
  PS.K = {
    plasko: { t: 'Zamarznięte jezioro|Frozen lake', p: 'Jeden długi, równy dźwięk|One long, steady sound', f: () => .4, s: 4 },
    pod: { t: 'Pod górkę|Uphill', p: 'Zacznij nisko i jedź głosem w górę|Start low and slide up', f: u => .1 + .8 * ea(u), s: 4 },
    dol: { t: 'Zjeżdżalnia|Slide', p: 'Zacznij wysoko i zjedź w dół|Start high and slide down', f: u => .9 - .8 * ea(u), s: 4 },
    gora: { t: 'Góra|Mountain', p: 'W górę, a potem w dół|Up, and then down', f: u => .1 + .8 * Math.sin(Math.PI * u), s: 5 },
    dolina: { t: 'Dolina|Valley', p: 'W dół, a potem w górę|Down, and then up', f: u => .9 - .75 * Math.sin(Math.PI * u), s: 5 },
    schody: { t: 'Schody w górę|Stairs up', p: 'Trzy osobne dźwięki, coraz wyżej|Three separate sounds, higher each time', f: schody(3, .15, .85), s: 5, sk: 3 },
    schodyd: { t: 'Schody w dół|Stairs down', p: 'Trzy osobne dźwięki, coraz niżej|Three separate sounds, lower each time', f: schody(3, .85, .15), s: 5, sk: 3 },
    kuku: { t: 'Kukułka|Cuckoo', p: 'Ku-ku, ku-ku!|Cuck-oo, cuck-oo!', f: u => Math.floor(u * 4) % 2 ? .3 : .72, s: 4, sk: 4 },
    fala: { t: 'Fale|Waves', p: 'W górę i w dół, dwa razy|Up and down, twice', f: u => .5 - .36 * Math.cos(u * Math.PI * 4), s: 6 },
    rakieta: { t: 'Rakieta|Rocket', p: 'Długo nisko i nagle w górę!|Stay low, and then whoosh up!', f: u => u < .55 ? .12 : .12 + .8 * ea((u - .55) / .32), s: 5 },
    lisc: { t: 'Listek|Falling leaf', p: 'Kołysz się coraz niżej|Sway lower and lower', f: u => .86 - .68 * u + .11 * Math.sin(u * Math.PI * 6), s: 6 },
    zamek: { t: 'Zamek|Castle', p: 'Nisko, wysoko, nisko, wysoko, nisko|Low, high, low, high, low', f: u => Math.floor(u * 5) % 2 ? .8 : .22, s: 6, sk: 5 }
  };
  PS.KOL = Object.keys(PS.K);
  /* jak bardzo ślad przypomina kształt. Liczy się droga w górę i w dół, a nie dokładna wysokość. a: próbki { v|null }, zwraca 0–1 */
  PS.podobne = (a, f) => {
    let p = a.findIndex(q => q.v !== null), k = a.length - 1; while (k > p && a[k].v === null) k--; if (p < 0 || k - p < 12) return 0;
    const N = 60, x = [], y = []; for (let i = 0; i < N; i++) { const u = i / (N - 1), q = a[Math.round(p + u * (k - p))]; if (q.v !== null) { x.push(q.v); y.push(f(u)); } } if (x.length < 20) return 0;
    const sr = z => z.reduce((s, q) => s + q, 0) / z.length, mx = sr(x), my = sr(y); let xy = 0, xx = 0, yy = 0; x.forEach((q, i) => { xy += (q - mx) * (y[i] - my); xx += (q - mx) ** 2; yy += (y[i] - my) ** 2; }); const sx = Math.sqrt(xx / x.length), sy = Math.sqrt(yy / x.length);
    if (sy < .03) return kl(1.15 - sx / .13); if (sx < .035) return .1; return kl(xy / Math.sqrt(xx * yy)) * kl(sx / sy / .45);
  };
  PS.ocen = q => q >= .78 ? 2 : q >= .45 ? 1 : 0;
  /* trasy: jeden znak to jedna chwila; 1–5 mandarynka na wysokości, k – kamień, - – odpoczynek */
  PS.TRASY = ['-3--3--3--3--3-', '-1-1-1--5-5-5-', '-1--5--1--5--1-', '-1-2-3-4-5-5-5-', '-5-4-3-2-1-1-1-', '-2--k--2--k--2-', '-1-3-5-3-1-3-5-', '-2-k-4-2-k-4-2-k-', '-5-1-k-5-1-k-3-3-', '-1-2-3-k-5-4-3-k-1-'];
  PS.TT = ['Pierwszy zjazd|First ride', 'Dół i góra|Down and up', 'Hop, hop!|Hop, hop!', 'Na szczyt|To the top', 'Do domu|Going home', 'Kamienie|Rocks', 'Wielka fala|Big wave', 'Skoczek|Jumper', 'Echo gór|Mountain echo', 'Wielka wyprawa|Grand tour'];
  PS.poziom = d => .1 + (d - 1) * .2;
  PS.trasa = i => [...PS.TRASY[i]].map((z, n) => z === '-' ? null : { t: 2.2 + n * .85, typ: z === 'k' ? 'k' : 'm', v: z === 'k' ? 0 : PS.poziom(+z), ok: null }).filter(Boolean);
  PS.losy = z => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  PS.tasuj = (a, f) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* zagadka: trzy wyraźnie różne kształty */
  const ROZNE = [['pod', 'dol', 'plasko'], ['gora', 'dolina', 'plasko'], ['pod', 'dol', 'gora'], ['schody', 'dol', 'kuku'], ['fala', 'pod', 'plasko'], ['gora', 'dolina', 'fala'], ['schody', 'schodyd', 'kuku'], ['rakieta', 'dol', 'zamek'], ['lisc', 'pod', 'gora'], ['fala', 'rakieta', 'dolina']];
  PS.zagadki = (n, f) => { const w = []; for (let i = 0; i < n; i++) { const o = PS.tasuj(ROZNE[i % ROZNE.length], f); w.push({ o, dobra: Math.floor(f() * 3), rodzaj: i % 2 }); } return w; };
  if (typeof module !== 'undefined') module.exports = PS;
})(typeof window !== 'undefined' ? window : globalThis);

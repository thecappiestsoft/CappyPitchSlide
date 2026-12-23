/* KapiPitchSlide – dźwięki: nucenie, które dokładnie śledzi linię, i krótkie odgłosy. */
(function (g) {
  const PS = g.PS = g.PS || {}, U = g.UCHO, D = PS.dz = { ctx: null, glos: .7, cicho: false };
  D.start = () => { if (!D.ctx) { const A = g.AudioContext || g.webkitAudioContext; if (!A) return; D.ctx = new A(); D.out = D.ctx.createGain(); D.out.connect(D.ctx.destination); D.ust(D.glos); } if (D.ctx.state === 'suspended') D.ctx.resume(); };
  D.ust = v => { D.glos = v; if (D.out) D.out.gain.value = v; };
  D.teraz = () => D.ctx ? D.ctx.currentTime : performance.now() / 1000;
  /* głos kapibary: ustaw(półton|null, głośność) w każdej klatce */
  D.nucenie = (barwa = 0) => {
    if (!D.ctx) return { ustaw() { }, stop() { } }; const c = D.ctx, o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), a = c.createGain(), v = c.createOscillator(), va = c.createGain();
    o.type = barwa ? 'square' : 'triangle'; o2.type = 'sine'; v.frequency.value = 5.2; va.gain.value = 9; v.connect(va); va.connect(o.detune); va.connect(o2.detune); f.type = 'lowpass'; f.frequency.value = barwa ? 900 : 1700; a.gain.value = 0; const m = c.createGain(); m.gain.value = barwa ? .3 : .6; o.connect(m); m.connect(f); o2.connect(f); f.connect(a); a.connect(D.out); [o, o2, v].forEach(x => x.start()); let bylo = false;
    return { ustaw(n, gl = 1) { const t = c.currentTime; if (n === null) { a.gain.setTargetAtTime(0, t, .04); bylo = false; return; } const h = U.hz(n); [o, o2].forEach(x => bylo ? x.frequency.setTargetAtTime(h, t, .018) : x.frequency.setValueAtTime(h, t)); a.gain.setTargetAtTime(.2 * gl, t, .03); bylo = true; }, stop() { const t = c.currentTime; a.gain.setTargetAtTime(0, t, .04); [o, o2, v].forEach(x => x.stop(t + .3)); } };
  };
  const ton = (hz, od, dl, gl, typ = 'sine', hz2) => { if (!D.ctx) return; const c = D.ctx, t = c.currentTime + od, o = c.createOscillator(), a = c.createGain(); o.type = typ; o.frequency.setValueAtTime(hz, t); if (hz2) o.frequency.exponentialRampToValueAtTime(hz2, t + dl); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(gl * (D.cicho ? .22 : 1), t + .012); a.gain.exponentialRampToValueAtTime(.0008, t + dl); o.connect(a); a.connect(D.out); o.start(t); o.stop(t + dl + .05); };
  D.szum = (dl, gl, hz) => { if (!D.ctx) return; const c = D.ctx, n = c.sampleRate * dl | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = hz; a.gain.value = gl * (D.cicho ? .4 : 1); s.connect(f); f.connect(a); a.connect(D.out); s.start(); };
  /* przy włączonym mikrofonie odgłosy są ciche i wysokie, żeby nie rysowały linii */
  D.efekt = (n, k = 0) => { const w = D.cicho ? 3 : 1; ({
    chrup: () => { D.szum(.07, .5, 2600); ton(880 * w * Math.pow(1.0595, (k % 8) * 2), .02, .22, .16); },
    hop: () => ton(360 * w, 0, .22, .14, 'sine', 760 * w), puf: () => D.szum(.3, .5, 700), klik: () => ton(660, 0, .09, .13), stuk: () => D.szum(.05, .4, 420),
    brawo: () => [0, 4, 7, 12, 16].forEach((q, i) => ton(U.hz(67 + q), i * .11, .5, .17, 'triangle')), prosze: () => [0, 7].forEach((q, i) => ton(U.hz(69 + q), i * .14, .3, .14, 'triangle')), ojej: () => [4, 0].forEach((q, i) => ton(U.hz(62 + q), i * .16, .3, .13, 'triangle')), dzwonek: () => ton(U.hz(84 + [0, 4, 7, 12][k % 4]) * (D.cicho ? 2 : 1), 0, .7, .12)
  })[n](); };
  /* polecenia czyta głos z komputera; tylko głosy działające bez internetu */
  D.mow = (t, jez, wl, kto, przerwy) => { const l = g.LEKTOR; if (!l) return false; l.cisza(); return !!wl && l.mow(t, jez, D.glos + .2, kto, przerwy); }; D.mowi = () => !!g.LEKTOR && g.LEKTOR.trwa;
  { const e = D.efekt; D.efekt = (n, k) => { if (g.LEKTOR) g.LEKTOR.zajmij({ brawo: 900, prosze: 600, ojej: 600, drzwi: 1300 }[n] || 0); return e(n, k); }; }
})(window);

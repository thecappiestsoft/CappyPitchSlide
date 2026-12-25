/* Kapi-ucho: wysokość głosu z mikrofonu. Bez zależności. Dźwięk jest tylko mierzony w pamięci: nic nie jest nagrywane ani wysyłane.
   Ten sam plik jest w CappyPitchSlide i CappyEchoCave. */
(function (g) {
  const U = g.UCHO = {}, MIN = 85, MAX = 1150;
  const nuta = U.nuta = hz => 69 + 12 * Math.log2(hz / 440), hz = U.hz = n => 440 * Math.pow(2, (n - 69) / 12);

  /* jedna ramka: końcówka bufora -> { hz, pew (0–1), glos (0–1) } */
  U.ramka = (buf, sr) => {
    const k = Math.max(1, Math.round(sr / 16000)), s = sr / k, maxT = Math.ceil(s / MIN), minT = Math.floor(s / MAX), W = 512, n = W + maxT + 2, x = U._x && U._x.length === n ? U._x : (U._x = new Float32Array(n)), start = buf.length - n * k;
    if (start < 0) return { hz: 0, pew: 0, glos: 0 };
    let sr0 = 0, e = 0; for (let i = 0; i < n; i++) { let v = 0; for (let j = 0; j < k; j++) v += buf[start + i * k + j]; x[i] = v / k; sr0 += x[i]; } sr0 /= n; for (let i = 0; i < n; i++) { x[i] -= sr0; e += x[i] * x[i]; }
    const glos = Math.sqrt(e / n); if (glos < 1e-4) return { hz: 0, pew: 0, glos };
    const d = U._d && U._d.length === maxT + 2 ? U._d : (U._d = new Float32Array(maxT + 2)); let sum = 0; d[0] = 1;
    for (let t = 1; t <= maxT + 1; t++) { let q = 0; for (let i = 0; i < W; i++) { const r = x[i] - x[i + t]; q += r * r; } sum += q; d[t] = sum ? q * t / sum : 1; }
    let best = -1, naj = minT; for (let t = minT; t <= maxT; t++) if (d[t] < d[naj]) naj = t;
    const prog = Math.max(.12, d[naj] + .08); for (let t = Math.max(2, minT); t <= maxT; t++) if (d[t] < prog && d[t] <= d[t + 1]) { best = t; break; }
    if (best < 0) best = naj; const a = d[best - 1], b = d[best], c = d[best + 1], m = a + c - 2 * b, p = m > 0 ? (a - c) / (2 * m) : 0;
    return { hz: s / (best + Math.max(-1, Math.min(1, p))), pew: Math.max(0, 1 - b), glos };
  };

  /* wygładzanie: chwiejny głos -> spokojna linia; null = cisza, szept albo hałas */
  U.Linia = class {
    constructor(o = {}) { this.o = { pew: .55, przerwa: .16, ...o }; this.szum = .004; this.czul = 1; this.zeruj(); }
    zeruj() { this.h = []; this.y = null; this.ost = -9; this.pocz = null; }
    /* r – ramka, t – sekundy; zwraca { n: półton | null, glos: 0–1 } */
    daj(r, t) {
      const o = this.o, prog = Math.max(.006, this.szum * 2.2) / this.czul; if (r.glos < this.szum) this.szum = r.glos; else if (r.pew < .4) this.szum += (Math.min(r.glos, .03) - this.szum) * .004;
      const gl = Math.min(1, Math.max(0, Math.log10(Math.max(r.glos, 1e-5) / prog) / 1.5)); let n = r.hz && r.glos > prog && r.pew > o.pew ? nuta(r.hz) : null;
      if (n !== null) {
        const h = this.h; if (h.length >= 3 && t - this.ost < .1) { const m = med(h); if (Math.abs(Math.abs(n - m) - 12) < 1.2) { this.okt = (this.okt || 0) + 1; if (this.okt < 6) n += n > m ? -12 : 12; } else this.okt = 0; } /* chwilowa pomyłka o oktawę */
        if (t - this.ost > o.przerwa) { h.length = 0; this.y = null; this.pocz = t; } h.push(n); if (h.length > 5) h.shift(); this.ost = t;
        const m = med(h); if (h.length < 3) return { n: null, glos: gl, sur: r.glos }; this.y = this.y === null || Math.abs(m - this.y) > 1.6 ? m : this.y + (m - this.y) * .45; return { n: this.y, glos: gl, sur: r.glos };
      }
      if (t - this.ost < o.przerwa && this.y !== null && r.glos > prog * .7) return { n: this.y, glos: gl, sur: r.glos }; /* krótka przerwa jest wybaczana */
      return { n: null, glos: gl, sur: r.glos };
    }
  };
  const med = U.med = a => { const b = [...a].sort((x, y) => x - y), k = b.length >> 1; return b.length % 2 ? b[k] : (b[k - 1] + b[k]) / 2; };

  /* mikrofon: start() po kliknięciu; czytaj(t) w każdej klatce */
  U.Mikrofon = class {
    constructor(ac) { this.ac = ac; this.linia = new U.Linia(); this.wl = false; }
    async start() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('brak');
      this.str = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      this.src = this.ac.createMediaStreamSource(this.str); this.an = this.ac.createAnalyser(); this.an.fftSize = 4096; this.src.connect(this.an); this.buf = new Float32Array(4096); this.wl = true; this.t = -1;
      this.str.getTracks().forEach(q => q.onended = () => { this.wl = false; });
    }
    czytaj() { if (!this.wl) return { n: null, glos: 0 }; const t = this.ac.currentTime; if (t - this.t < .015) return this.w; this.t = t; this.an.getFloatTimeDomainData(this.buf); return this.w = this.linia.daj(U.ramka(this.buf, this.ac.sampleRate), t); }
    stop() { this.wl = false; if (this.str) this.str.getTracks().forEach(q => q.stop()); if (this.src) this.src.disconnect(); this.str = this.src = null; }
  };
  if (typeof module !== 'undefined') module.exports = U;
})(typeof window !== 'undefined' ? window : globalThis);

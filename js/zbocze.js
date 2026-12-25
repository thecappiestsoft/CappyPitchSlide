/* CappyPitchSlide – zbocze z próbek głosu i sanki, które po nim jadą. Bez rysowania. */
(function (g) {
  const PS = g.PS = g.PS || {}, DT = PS.DT = 1 / 50, kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)); PS.PODLOGA = .04;
  PS.Zbocze = class {
    constructor() { this.a = []; this.r = 0; this.z = .2; }
    get T() { return this.a.length * DT; }
    /* v: 0–1 albo null; czas dzielimy na równe próbki */
    dodaj(v, gl, dt, n = null) { this.r += dt; let ile = 0; while (this.r >= DT - 1e-9) { this.r -= DT; const b = this.a.length ? this.a[this.a.length - 1] : null, cel = v === null ? PS.PODLOGA : v, z = b ? b.z + (cel - b.z) * (v === null ? .055 : b.v === null ? .3 : .5) : v === null ? .12 : v; this.a.push({ v, gl, z, n }); ile++; } return ile; }
    teren(t) { const a = this.a; if (!a.length) return .12; const q = kl(t / DT, 0, a.length - 1), i = Math.floor(q), j = Math.min(a.length - 1, i + 1); return a[i].z + (a[j].z - a[i].z) * (q - i); }
    /* wygładzony teren pod sankami */
    pod(t) { return (this.teren(t - .08) + this.teren(t) * 2 + this.teren(t + .08)) / 4; }
    get glosu() { return this.a.reduce((s, q) => s + (q.v !== null), 0) * DT; }
  };
  PS.zFunkcji = (f, s) => { const z = new PS.Zbocze(), n = Math.round(s / DT); for (let i = 0; i < n; i++) z.dodaj(kl(f(i / (n - 1))), .5, DT); return z; };
  /* sanki: t – miejsce na osi czasu, y – wysokość (0–1), w powietrzu działa grawitacja */
  PS.Sanki = class {
    constructor(t = 0, y = .12) { this.t = t; this.y = y; this.v = 0; this.vy = 0; this.rot = 0; this.lot = 0; this.skoki = 0; this.zaraz = 0; }
    /* glowa – dokąd sięga linia; odstep – ile sekund za nią */
    krok(dt, zb, glowa, odstep, jedz = true) {
      const h = .06, y0 = zb.pod(this.t), y1 = zb.pod(this.t + h), nach = (y1 - y0) / h, luz = glowa - this.t; let cel = jedz ? kl(1 - nach * .38, .55, 1.7) + kl((luz - odstep) * 1.1, -1, 2.2) : 0; if (luz < .25) cel = 0; this.v += (kl(cel, 0, 3.2) - this.v) * Math.min(1, dt * 3.2); const dt2 = Math.min(this.v * dt, Math.max(0, glowa - .15 - this.t)); this.t += dt2;
      const z = zb.pod(this.t); this.vy -= 2.6 * dt; this.y += this.vy * dt; this.zaraz = 0;
      if (this.y <= z) { const wz = dt > 0 ? (z - (this.pz ?? z)) / dt : 0; if (this.lot > .22) this.zaraz = 1; this.y = z - this.y > .12 ? this.y + (z - this.y) * Math.min(1, dt * 14) : z; this.vy = kl(wz * .85, -2, 1.5); this.lot = 0; } else { if (this.y - z > .03) { if (this.lot === 0) this.skoki++; this.lot += dt; } } this.pz = z;
      const r = this.lot > .1 ? kl(-this.vy * .35, -.5, .5) : kl(-nach * .55 * Math.min(1, this.v), -.62, .62); this.rot += (r - this.rot) * Math.min(1, dt * 9); return this;
    }
  };
  /* zakres głosu: kalibracja i łagodne poszerzanie, gdy ktoś śpiewa poza ekranem */
  PS.Zakres = class {
    constructor(d = 57, g2 = 77) { this.ust(d, g2); }
    ust(d, u) { if (u < d) [d, u] = [u, d]; const br = Math.max(0, 8 - (u - d)) / 2; this.d = d - br; this.g = u + br; return this; }
    v(n) { const q = (n - this.d) / (this.g - this.d); if (q > 1.02) this.g += (n - this.g) * .04; else if (q < -.02) this.d += (n - this.d) * .04; return kl(q, 0, 1); }
    n(v) { return this.d + v * (this.g - this.d); }
  };
  if (typeof module !== 'undefined') module.exports = PS;
})(typeof window !== 'undefined' ? window : globalThis);

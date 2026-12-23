/* Lektor: czyta polecenia zdanie po zdaniu, z oddechem między zdaniami. Używa tylko głosów zapisanych w komputerze, więc nic nie wysyła. */
(function (g) {
  const s = g.speechSynthesis, L = g.LEKTOR = { trwa: false, zajete: 0 }; let nr = 0, zeg = 0, straz = 0;
  /* najpierw głosy naturalne i ciepłe, na końcu męskie i zabawowe */
  const ocena = v => { const n = v.name; return (/natural|neural|premium|enhanced|ulepszon/i.test(n) ? 40 : 0) + (/zofia|zosia|paulina|agnieszka|ewa|maja|jenny|aria|ava|samantha|libby|sonia|zira|hazel|susan|karen|moira/i.test(n) ? 20 : 0) - (/adam|marek|krzysztof|jacek|jan\b|david|mark|george|guy|ryan|daniel|fred|albert|zarvox|bells|bad news|whisper|trinoids|cellos|bubbles|boing|jester|organ|superstar|wobble/i.test(n) ? 30 : 0); };
  L.glosy = jez => s ? s.getVoices().filter(v => v.localService && v.lang.toLowerCase().startsWith(jez)).map((v, i) => ({ v, i, o: ocena(v) })).sort((a, b) => b.o - a.o || a.i - b.i).map(q => q.v) : [];
  L.imie = v => v.name.replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s*(Desktop|Online|\(.*?\)).*$/i, '').replace(/\s+-\s.*$/, '').trim() || v.name;
  /* „Brawo! Znaleźliście kapibarę!” → dwa zdania, po każdym pauza w ms */
  L.zdania = t => (t.match(/[^.!?…]+[.!?…]*/g) || []).map(x => x.trim()).filter(Boolean).map(x => ({ t: x, p: /[?…]$/.test(x) ? 300 : 180 })); /* sam głos dodaje na końcu zdania jeszcze ok. 0,8 s ciszy */
  /* głosy z komputera zlewają wyrazy; przecinek daje ok. 0,3 s przerwy. Słówka do 3 liter („w”, „a”, „na”) trzymają się następnego wyrazu */
  L.wyrazy = t => { const w = t.split(/\s+/); return w.map((x, i) => i < w.length - 1 && /[\p{L}\d]$/u.test(x) && x.length > 3 ? x + ',' : x).join(' '); };
  L.cisza = () => { nr++; L.trwa = false; clearTimeout(zeg); clearTimeout(straz); if (s) s.cancel(); };
  L.mow = (t, jez, glos = 1, kto = '', przerwy = true) => {
    L.cisza(); if (!s || !t) return false; const G = L.glosy(jez), v = G.find(x => x.name === kto) || G[0]; if (!v) return false; const z = L.zdania(t), ja = nr; let i = 0; L.trwa = true;
    const dalej = () => { if (ja !== nr) return; const q = z[i++], u = L.u = new SpeechSynthesisUtterance(przerwy ? L.wyrazy(q.t) : q.t); let byl = false; u.voice = v; u.lang = v.lang; u.rate = przerwy ? .8 : .9; u.pitch = 1; u.volume = Math.min(1, glos);
      const po = () => { if (byl || ja !== nr) return; byl = true; clearTimeout(straz); zeg = setTimeout(i < z.length ? dalej : () => { if (ja === nr) L.trwa = false; }, i < z.length ? q.p : 500); }; u.onend = u.onerror = po; straz = setTimeout(po, 4000 + q.t.length * 260); s.speak(u); };
    /* czeka, aż wybrzmi dzwonek, i dopiero wtedy mówi */
    zeg = setTimeout(() => { if (ja === nr) zeg = setTimeout(dalej, Math.max(200, L.zajete - performance.now())); }, 40); return true;
  };
  L.zajmij = ms => { L.zajete = Math.max(L.zajete, performance.now() + ms); };
  if (s) s.getVoices();
})(typeof window !== 'undefined' ? window : globalThis);

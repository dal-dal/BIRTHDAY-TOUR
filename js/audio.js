/* =====================================================================
   AUDIO · colonna sonora (un solo lettore) + effetti sintetizzati
   I browser permettono il suono solo dopo un clic: per questo la musica
   parte dal pulsante GET ON THE BUS.
   ===================================================================== */
(function () {
  const VOL = .8;
  const el = new Audio(); el.loop = true; el.preload = "auto";
  let ctx = null, muted = false, current = -1, wanted = false, token = 0;

  function fade(to, ms, done) {            // su iPhone il volume è fisso: qui il cambio è netto
    const id = ++token, from = el.volume, t0 = performance.now();
    (function step() {
      if (id !== token) return;
      const k = Math.min(1, (performance.now() - t0) / ms);
      el.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) setTimeout(step, 40); else if (done) done();
    })();
  }
  const go = () => { const p = el.play(); if (p) p.catch(() => {}); };

  const Sound = {
    /* Da chiamare dentro un clic */
    unlock() {
      if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
      if (ctx && ctx.state !== "running") ctx.resume().catch(() => {});
    },
    track(i) {
      if (i === current && wanted) return;
      const first = current < 0 || !wanted; current = i; wanted = true;
      const swap = () => { el.src = TOUR.tracks[i].src; el.volume = 0; go(); fade(VOL, 900); };
      if (first) swap(); else fade(0, 700, swap);
      const tape = document.querySelector("#tape span");
      tape.textContent = "NOW PLAYING: " + TOUR.tracks[i].title;
      tape.parentNode.classList.remove("in"); void tape.offsetWidth; tape.parentNode.classList.add("in");
    },
    /* Silenzio totale e immediato: usato quando si apre il pacco */
    stop() { token++; wanted = false; current = -1; el.pause(); el.removeAttribute("src"); el.load(); },
    toggleMute() { muted = !muted; el.muted = muted; return muted; },
    get muted() { return muted; },
    get playing() { return wanted && !el.paused; },

    /* Effetti: nessun file, solo oscillatori */
    tone(f, dur, type = "square", vol = .12, slide = 0, delay = 0) {
      if (!ctx || muted) return;
      const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
    },
    noise(dur, vol = .25) {
      if (!ctx || muted) return;
      const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
      const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g).connect(ctx.destination); s.start();
    },
    horn() { [311, 392].forEach(f => this.tone(f, .45, "sawtooth", .1)); },
    pick() { this.tone(880, .09); this.tone(1320, .16, "square", .1, 0, .08); },
    jump() { this.tone(180, .25, "square", .08, 520); },
    doors() { this.noise(.35, .12); },
    boom() { this.tone(110, .7, "sawtooth", .2, 30); this.noise(.8, .3); },
    egg() { [0, 3, 5, 0, 7].forEach((n, i) => { const f = 110 * Math.pow(2, n / 12); this.tone(f, .16, "sawtooth", .11, 0, i * .13); this.tone(f * 1.5, .16, "sawtooth", .08, 0, i * .13); }); }
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) el.pause(); else if (wanted) go(); });
  window.Sound = Sound;
})();

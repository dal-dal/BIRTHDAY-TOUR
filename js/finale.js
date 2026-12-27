/* =====================================================================
   FINALE · arrivo, palco, pacco e finestra video
   ===================================================================== */
(function () {
  const root = document.querySelector("#finale"), wait = ms => new Promise(r => setTimeout(r, ms));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.innerHTML = `
    <div class="fsky" aria-hidden="true">${Array.from({ length: 46 }, (_, i) => `<i style="left:${(i * 37.7) % 100}%;top:${(i * 23.3) % 58}%;animation-delay:${-(i % 7) * .4}s"></i>`).join("")}</div>
    <div class="truss" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<span style="--i:${i}"><i></i></span>`).join("")}</div>
    <div class="banner" aria-hidden="true"><b>BIRTHDAY TOUR</b></div>
    <div class="tagwall" aria-hidden="true"><em>LOUD &amp; PROUD</em><em>PUNK'S NOT OLD</em><em>12 YEARS, NO BRAKES</em></div>
    <div class="deco d1" aria-hidden="true">${ART.bolt("#ffd60a")}</div><div class="deco d2" aria-hidden="true">${ART.bolt("#ffd60a")}</div>
    <div class="floor" aria-hidden="true"></div>
    <div class="stack l" aria-hidden="true">${ART.stack}</div><div class="stack r" aria-hidden="true">${ART.stack}</div>
    <div class="smoke" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map(i => `<i style="--i:${i}"></i>`).join("")}</div>
    <p class="lines" role="status"></p>
    <div id="gift">
      <div class="g back">${ART.gift.back}</div>
      <div id="screen"><video playsinline preload="none"></video><p class="novideo"></p></div>
      <div class="g front">${ART.gift.front}</div><div class="g lidw">${ART.gift.lid}</div>
      <button id="giftHit" aria-label="Open your gift"></button>
    </div>
    <div class="crowd" aria-hidden="true"></div>
    <canvas id="confetti" aria-hidden="true"></canvas>
    <button id="open" class="btn big hot">OPEN YOUR GIFT</button>
    <div class="outro"><h2></h2><p></p><div class="row"><button class="btn" id="again">REPLAY VIDEO</button><button class="btn hot" id="tour">RESTART THE TOUR</button></div></div>`;
  const q = s => root.querySelector(s), video = q("video"), screen = q("#screen"), lines = q(".lines");
  q(".crowd").style.backgroundImage = ART.crowdFront;
  q(".outro h2").textContent = TOUR.finalTitle; q(".outro p").textContent = TOUR.finalText;
  let run = 0;

  /* 1 · L'autobus si ferma, apre le porte, parte il brano 5 */
  async function arrive() {
    const id = ++run; document.body.classList.remove("moving"); document.body.classList.add("arrived");
    video.preload = "auto"; video.src = TOUR.video;
    await wait(500); if (id !== run) return;
    Sound.doors(); document.body.classList.add("doors"); Sound.track(4); World.say(TOUR.arrival, 3400);
    await wait(3600); if (id !== run) return;
    flash(); await wait(260); show(id);
  }
  function flash() { const f = document.querySelector("#flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); Sound.boom(); }

  /* 2 · Il palco */
  async function show(id) {
    root.hidden = false; root.className = "on"; document.body.classList.add("onstage"); document.querySelector("#bubble").classList.remove("on");
    size(); await wait(700);
    for (const t of TOUR.stageLines) { if (id !== run || root.classList.contains("opening")) return; lines.textContent = t; lines.classList.remove("in"); void lines.offsetWidth; lines.classList.add("in"); if (t === TOUR.stageLines[0]) root.classList.add("ready"); await wait(3000); }
  }

  /* 3 · Apertura del pacco */
  async function open() {
    if (root.classList.contains("opening")) return;
    const id = run; root.classList.add("opening");
    /* Autorizza il video dentro il clic, così poi può partire da solo con l'audio */
    video.muted = Sound.muted; const p = video.play(); if (p) p.catch(() => {}); video.pause();
    root.classList.add("untie"); Sound.jump();                       // il fiocco si scioglie
    await wait(900); root.classList.add("lift"); Sound.tone(70, .8, "sawtooth", .15, 160); // il coperchio si solleva
    await wait(700); root.classList.add("opened"); flash(); burst(); // il pacco si apre, coriandoli
    Sound.stop();                                                    // silenzio completo
    await wait(650); if (id !== run) return;

    /* La finestra esce dal pacco (fra il retro e il davanti), poi si espande al centro */
    const g = q("#gift").getBoundingClientRect(), w = Math.min(innerWidth * .94, innerHeight * .66 * 16 / 9, 1200), h = w * 9 / 16;
    Object.assign(screen.style, { width: w + "px", height: h + "px", left: (g.width - w) / 2 + "px", top: g.height * .5 - h / 2 + "px", visibility: "visible" });
    const small = g.width * .62 / w, up = -(g.height * .22 + h * small / 2);
    const fast = calm ? .2 : 1, ease = "cubic-bezier(.3,1.300,.5,1)";
    await screen.animate([{ transform: `translateY(${g.height * .1}px) scale(${small * .6}) rotate(-5deg)` }, { transform: `translateY(${up}px) scale(${small}) rotate(4deg)` }], { duration: 1100 * fast, easing: ease, fill: "forwards" }).finished;
    screen.classList.add("out");
    const cx = innerWidth / 2 - (g.left + g.width / 2), cy = innerHeight * .4 - (g.top + g.height * .5);
    await screen.animate([{ transform: `translateY(${up}px) scale(${small}) rotate(4deg)` }, { transform: `translate(${cx}px,${cy}px) scale(1) rotate(-1deg)` }], { duration: 750 * fast, easing: ease, fill: "forwards" }).finished;
    if (id !== run) return;
    root.classList.add("playing"); play(); burst();
    if (World.allFound) q(".outro p").textContent = TOUR.finalText + " " + TOUR.allEggs;
  }
  function play() {
    video.currentTime = 0; video.controls = true; video.muted = Sound.muted;
    const p = video.play(); if (p) p.catch(() => { if (video.error) missing(); });   // se il browser blocca, restano i comandi
    if (video.error) missing();
  }
  function missing() { screen.classList.add("missing"); q(".novideo").textContent = "MISSING FILE: " + TOUR.video; }
  video.addEventListener("error", () => { if (root.classList.contains("playing")) missing(); });

  function restart() {
    run++; video.pause(); video.currentTime = 0; screen.getAnimations().forEach(a => a.cancel()); screen.className = ""; screen.removeAttribute("style");
    root.className = ""; root.hidden = true; lines.textContent = ""; document.body.classList.remove("onstage", "arrived", "doors"); World.reset(); World.begin();
  }

  /* 4 · Coriandoli, stelle e fulmini */
  const cv = q("canvas"), c = cv.getContext("2d"); let bits = [], raf = 0;
  function size() { const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; c.setTransform(d, 0, 0, d, 0, 0); }
  function burst() {
    const g = q("#gift").getBoundingClientRect(), n = calm ? 30 : innerWidth < 700 ? 130 : 220, col = ["#e3202b", "#ffd60a", "#17b8a6", "#d6337c", "#f3e9d2"];
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 1.900, v = innerHeight * (.5 + Math.random() * .9);
      bits.push({ x: g.left + g.width / 2, y: g.top + g.height * .4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, s: 5 + Math.random() * 9, w: (Math.random() - .5) * 12, k: i % 6 === 0 ? "s" : i % 7 === 0 ? "b" : "c", f: col[i % 5] }); }
    if (!raf) { let t0 = performance.now(); (function loop(t) {
      const dt = Math.min(.04, Math.max(0, (t - t0) / 1000)); t0 = t; c.clearRect(0, 0, innerWidth, innerHeight);
      bits = bits.filter(b => b.y < innerHeight + 40);
      for (const b of bits) { b.vy += innerHeight * 1.1 * dt; b.vx *= 1 - dt; if (b.vy > innerHeight * .35) b.vy = innerHeight * .35; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.w * dt;
        c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.fillStyle = b.f; c.strokeStyle = "#120d14"; c.lineWidth = 2; c.beginPath(); const s = b.s;
        if (b.k === "s") { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? s * .6 : s * 1.5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.stroke(); }
        else if (b.k === "b") { [[4, -16], [-9, 3], [-2, 3], [-6, 16], [9, -4], [2, -4], [10, -16]].forEach(p => c.lineTo(p[0] * s / 9, p[1] * s / 9)); c.closePath(); c.fillStyle = "#ffd60a"; c.fill(); c.stroke(); }
        else c.fillRect(-s / 2, -s / 3, s, s * .65);
        c.restore(); }
      raf = bits.length ? requestAnimationFrame(loop) : 0;
    })(t0); }
  }
  addEventListener("resize", () => {
    if (root.hidden) return; size();
    if (root.classList.contains("playing")) {                        // ricentra il video se si ruota il telefono
      const g = q("#gift").getBoundingClientRect(), w = Math.min(innerWidth * .94, innerHeight * .66 * 16 / 9, 1200), h = w * 9 / 16;
      screen.getAnimations().forEach(a => a.cancel());
      Object.assign(screen.style, { width: w + "px", height: h + "px", left: innerWidth / 2 - g.left - w / 2 + "px", top: innerHeight * .4 - g.top - h / 2 + "px", transform: "rotate(-1deg)" });
    }
  });
  q("#open").onclick = open; q("#giftHit").onclick = open; q("#again").onclick = play; q("#tour").onclick = restart;
  window.Finale = { arrive, video };
})();

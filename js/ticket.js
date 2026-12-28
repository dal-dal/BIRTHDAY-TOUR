/* =====================================================================
   TICKET · apertura: busta chiusa, conto alla rovescia con musica, biglietto
   Si modifica tutto qui sotto.
   ===================================================================== */
(function () {
  const OPTIONS = {
    seconds: 12,                                   // durata del conto alla rovescia
    years: "2012 – 2026",
    waiting: [                                     // frasi durante l'attesa, divise in parti uguali
      "Afinando las guitarras…",
      "Despertando al chófer…",
      "Buscando las llaves del autobús…",
      "¡Ya casi está!"
    ],
    tooSoon: ["¡TODAVÍA NO!", "¡QUIETO!", "¡PACIENCIA!", "¡QUE NO!"]   // se tocca la busta prima del tempo
  };

  const wait = ms => new Promise(r => setTimeout(r, ms));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behind = [document.querySelector("#cover"), document.querySelector("#viewport")];
  const root = document.createElement("section");
  root.id = "ticket"; root.setAttribute("aria-label", "Special delivery");
  root.innerHTML = `
    <div class="rays" aria-hidden="true"></div>
    <div class="top"><h2>SPECIAL DELIVERY</h2><p class="msg" role="status">Tienes correo, ${TOUR.friend}.</p></div>
    <div class="count" aria-hidden="true"><small>DOORS OPEN IN</small><b></b></div>
    <div class="env">
      <div class="part back"></div>
      <div class="tix">
        <div class="main">
          <small>SPECIAL BIRTHDAY EDITION</small><h3>BIRTHDAY <span>TOUR</span></h3><p>THE FRIENDSHIP ROAD TRIP</p>
          <dl><div><dt>PASSENGER</dt><dd>${TOUR.friend}</dd></div><div><dt>YEARS</dt><dd>${OPTIONS.years}</dd></div><div><dt>SEAT</dt><dd>FRONT ROW</dd></div></dl>
        </div>
        <div class="stub"><i>${ART.skull("#17b8a6")}</i><b>ADMIT ONE</b><span class="bars"></span></div>
      </div>
      <svg class="part front" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><path d="M4 40L300 250 596 40V396H4z" fill="#d9a866" stroke="#120d14" stroke-width="7" stroke-linejoin="round"/><path d="M4 396L250 214M596 396L350 214" stroke="#120d14" stroke-width="5" fill="none"/></svg>
      <div class="part addr"><b>${TOUR.friend}</b><em>FRAGILE: ROCK INSIDE</em></div>
      <svg class="part flap" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><path d="M4 4H596L316 238Q300 250 284 238z" fill="#e8bd80" stroke="#120d14" stroke-width="7" stroke-linejoin="round"/></svg>
      <div class="part seal">${ART.bolt("#ffd60a")}</div>
      <button class="hit" aria-label="Open the envelope"></button>
    </div>
    <div class="eq" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="animation-duration:${(.32 + (i * 7 % 5) * .09).toFixed(2)}s;animation-delay:-${(i * 13 % 10) / 10}s"></i>`).join("")}</div>
    <button class="btn big go">OPEN YOUR MAIL</button>`;
  document.body.append(root); behind.forEach(e => e.inert = true);

  const q = s => root.querySelector(s), env = q(".env"), tix = q(".tix"), go = q(".go"), msg = q(".msg"), num = q(".count b");
  let phase = "closed", pokes = 0;

  function poke() {
    const r = env.getBoundingClientRect();
    World.boom(OPTIONS.tooSoon[pokes++ % OPTIONS.tooSoon.length], r.left + r.width / 2, r.top + r.height / 2); Sound.tone(90, .2, "sawtooth", .12, 60);
  }

  /* 1 · Il primo tocco fa partire la musica e il conto alla rovescia */
  async function start() {
    phase = "counting"; Sound.unlock(); Sound.track(0); root.classList.add("counting");
    const n = OPTIONS.seconds;
    for (let left = n; left > 0; left--) {
      if (phase !== "counting") return;
      num.textContent = left; num.classList.remove("beat"); void num.offsetWidth; num.classList.add("beat");
      msg.textContent = OPTIONS.waiting[Math.min(OPTIONS.waiting.length - 1, Math.floor((n - left) / n * OPTIONS.waiting.length))];
      env.style.setProperty("--shake", (.6 + (n - left) / n * 3.4).toFixed(2) + "deg");      // trema sempre di più
      if (left <= 3) Sound.tone(660, .12, "square", .07);
      await wait(1000);
    }
    if (phase === "counting") open();
  }

  /* 2 · Il sigillo salta, la busta si apre, il biglietto esce */
  async function open() {
    phase = "opening"; root.classList.remove("counting"); root.classList.add("opening"); msg.textContent = "";
    Sound.boom(); await wait(450);
    root.classList.add("unflap"); Sound.doors(); await wait(650);
    if (phase !== "opening") return;
    const e = env.getBoundingClientRect(), w = tix.offsetWidth, h = tix.offsetHeight, s = Math.min(env.offsetWidth * .84 / w, env.offsetHeight * .86 / h);
    const up = -(env.offsetHeight * .5 + h * s * .32), k = calm ? .2 : 1, base = "translate(-50%,-50%) ";
    tix.style.visibility = "visible";
    await tix.animate([{ transform: base + `scale(${s})` }, { transform: base + `translateY(${up}px) scale(${s}) rotate(-3deg)` }], { duration: 1000 * k, easing: "cubic-bezier(.3,1.2,.5,1)", fill: "forwards" }).finished;
    if (phase !== "opening") return;
    root.classList.add("out");
    const cy = innerHeight * .44 - (e.top + e.height / 2);
    await tix.animate([{ transform: base + `translateY(${up}px) scale(${s}) rotate(-3deg)` }, { transform: base + `translateY(${cy}px) scale(1) rotate(-2deg)` }], { duration: 700 * k, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "forwards" }).finished;
    if (phase !== "opening") return;
    phase = "ticket"; root.classList.add("ready"); go.textContent = "TEAR YOUR TICKET"; go.focus({ preventScroll: true });
  }

  /* 3 · Si strappa il biglietto e compare la copertina */
  async function tear() {
    phase = "torn"; root.classList.add("torn"); Sound.noise(.4, .3);
    const r = q(".stub").getBoundingClientRect(); World.boom("¡RAAAS!", r.left + r.width / 2, r.top + r.height / 2);
    await wait(1150); root.classList.add("bye"); await wait(700); finish();
  }
  function finish() { phase = "done"; root.remove(); behind.forEach(e => e.inert = false); document.querySelector("#start").focus({ preventScroll: true }); }

  const act = () => { if (phase === "closed") start(); else if (phase === "counting") poke(); else if (phase === "ticket") tear(); };
  go.onclick = act; q(".hit").onclick = act; tix.onclick = act;
  window.Ticket = { skip() { if (phase !== "done") finish(); } };
})();

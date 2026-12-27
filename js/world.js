/* =====================================================================
   WORLD · la strada, le tappe, le foto, i segreti e la guida dell'autobus
   Il mondo è disegnato in unità proprie (altezza 800) e scalato allo schermo.
   ===================================================================== */
(function () {
  const $ = s => document.querySelector(s);
  const el = (cls, html = "", tag = "div") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (tag === "button") e.type = "button"; return e; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const objects = $("#objects"), busEl = $("#bus"), bubble = $("#bubble");

  /* ---------- SEGRETI: dopo quale tappa, a che distanza e altezza ---------- */
  const EGGS = [
    { id: "graffiti", stop: 0, dx: 380, y: 455, w: 170, name: "THE WALL SKULL",   hint: "Una pared que sonríe",       pow: "¡BUUU!",       say: "¡Ese grafiti me ha guiñado un ojo!" },
    { id: "cat",      stop: 1, dx: 380, y: 178, w: 170, name: "METAL CAT",        hint: "Tiene siete solos",          pow: "¡MIAUUU!",     say: "Mejor guitarrista que vosotros dos juntos." },
    { id: "ufo",      stop: 2, dx: 180, y: 430, w: 190, name: "ALIEN GROUPIE",    hint: "Mira hacia arriba",          pow: "¡BZZZT!",      say: "Han venido desde muy lejos y no tienen entrada." },
    { id: "gnome",    stop: 2, dx: 560, y: 178, w: 130, name: "PUNK GNOME",       hint: "Pequeño, pero con cresta",   pow: "¡OI! ¡OI!",    say: "Metro y medio menos, el doble de actitud." },
    { id: "jukebox",  stop: 3, dx: 380, y: 178, w: 170, name: "LOST JUKEBOX",     hint: "¿Quién la dejó en el bosque?", pow: "¡CHUNDA!",   say: "Solo acepta púas y monedas de 1987." },
    { id: "cactus",   stop: 4, dx: 380, y: 178, w: 170, name: "DJ CACTUS",        hint: "Pincha, literalmente",       pow: "¡PUNZ PUNZ!",  say: "El único que pincha de verdad." },
    { id: "duck",     stop: 5, dx: 380, y: 178, w: 150, name: "DUCK OF DOOM",     hint: "Un pato en el desierto",     pow: "¡CUAC!",       say: "No le mires a los ojos." },
    { id: "toilet",   stop: 6, dx: 380, y: 178, w: 170, name: "FESTIVAL TOILET",  hint: "Llama antes de entrar",      pow: "¡OCUPADO!",    say: "Lleva en la cola desde el primer día." },
    { id: "tent",     stop: 7, dx: 380, y: 178, w: 180, name: "THE LAST SLEEPER", hint: "Alguien se perdió el concierto", pow: "¡ZZZZ!",   say: "Cinco minutitos más, dice. Eso fue ayer." },
    { id: "amp",      stop: 8, dx: 380, y: 178, w: 180, name: "THE AMP AT 13",    hint: "Más alto que el máximo",     pow: "¡KRAAANG!",    say: "¿QUÉ? ¡NO TE OIGO!" }
  ];

  /* ---------- COSTRUZIONE ---------- */
  const items = [], picks = [], stops = [], photos = [];
  const put = (e, x, y, w) => { e.style.left = x + "px"; e.style.bottom = y + "px"; e.style.width = w + "px"; objects.append(e); const it = { e, x, w, on: null }; items.push(it); return it; };

  function photoFrame(p) {
    const f = el("pic"); const img = new Image();
    img.alt = p.caption || ""; img.decoding = "async"; img.draggable = false;
    img.onerror = () => { f.classList.add("missing"); f.textContent = p.src.split("/").pop(); };
    f.append(img); f.load = () => { if (!img.src) img.src = p.src; };
    return f;
  }

  let x = 900;
  TOUR.stops.forEach((s, i) => {
    const st = { ...s, i, x }; stops.push(st);
    put(el("sign", `<b>${s.year}</b><i></i>`), x, 180, 150);
    put(el("bill", `<small>TOUR STOP ${String(i + 1).padStart(2, "0")}</small><h2>${s.title}</h2><p>${s.place || "THE FRIENDSHIP ROAD TRIP"}</p><em>ADMIT TWO</em>`), x + 170, 330, 340);
    let px = x + 570;
    s.photos.forEach(p => {
      const idx = photos.length, tall = p.shape === "tall"; photos.push({ ...p, year: s.year, title: s.title });
      const b = el("photo" + (tall ? " tall" : ""), "", "button"), f = photoFrame(p);
      if (p.focus) f.style.setProperty("--focus", p.focus);
      b.append(f, el("cap", p.caption || String(s.year), "span"));
      b.setAttribute("aria-label", `Open photo ${idx + 1}: ${p.caption || s.year}`);
      b.style.setProperty("--r", [-3, 2.5, -2, 3, 1.5][idx % 5] + "deg");
      b.onclick = () => { if (!World.dragged) openPhoto(idx); };
      const it = put(b, px, idx % 2 ? 312 : 328, tall ? 280 : 430); it.load = f.load; px += tall ? 335 : 485;
    });
    st.end = px;
    EGGS.filter(e => e.stop === i).forEach(e => {
      const b = el("egg egg-" + e.id, ART.eggs[e.id], "button"); b.setAttribute("aria-label", "Something strange");
      b.onclick = () => { if (!World.dragged) findEgg(e, b); };
      put(b, px + e.dx, e.y, e.w);
    });
    for (let k = 0; k < 5; k++) {
      const p = el("pick", ART.pick), y = 350 + Math.sin(k / 4 * Math.PI) * 56, pxk = px + 120 + k * 120;
      const it = put(p, pxk, y, 44); it.y = y; p.onclick = () => take(it); picks.push(it);
    }
    x = px + 860;
  });
  put(el("arch", `<b>BACKSTAGE</b><span>${TOUR.friend} ONLY</span>`), x + 40, 180, 620);
  const END = x + 300;                          // dove si ferma il muso dell'autobus
  objects.style.width = END + 3000 + "px";

  busEl.querySelector("#busArt").innerHTML = ART.bus;
  const wheels = busEl.querySelectorAll(".wheel");
  $("#ground").innerHTML = `<div class="verge"></div><div class="road"></div>`;
  const road = $("#ground .road"); road.style.backgroundImage = ART.road;
  const layers = [];
  for (let z = 1; z <= 5; z++) ART.scenery[z].forEach((bg, k) => {
    const d = el(`layer z${z} ${k ? "near" : "far"}`); d.style.backgroundImage = bg; $("#layers").append(d); layers.push({ d, z, f: k ? .45 : .16 });
  });

  /* Mappa in alto */
  stops.forEach(s => {
    const b = el("", `<span>${s.year}</span>`, "button"); b.setAttribute("aria-label", `Drive to ${s.year}`);
    b.onclick = () => World.driveTo(stopPos(s)); $("#map").append(b); s.dot = b;
  });
  const flag = el("", "<span>?</span>", "button"); flag.setAttribute("aria-label", "Drive to the final stage"); flag.onclick = () => World.driveTo(max); $("#map").append(flag);

  /* ---------- STATO ---------- */
  let W, H, VW, scale, lift, busX, busS, max;
  let pos = 0, vel = 0, y = 0, vy = 0, target = null, gas = 0, zone = 0, stopNow = -1, last = 0, active = false, shake = 0;
  const found = new Set(); let got = 0;
  const stopPos = s => s.x - (VW < 900 ? 10 : busX + 420 * busS);

  function resize() {
    W = innerWidth; H = innerHeight; const portrait = W < H * .8;
    scale = Math.min(H / 800, W / 620, 1.6); lift = portrait ? 96 : 0; busS = portrait ? .8 : 1;
    VW = W / scale; busX = portrait ? 14 : Math.min(VW * .09, 190);
    max = END - busX - 400 * busS;
    const r = document.documentElement.style;
    r.setProperty("--s", scale); r.setProperty("--vw", VW + "px"); r.setProperty("--lift", lift + "px");
    r.setProperty("--busx", busX + "px"); r.setProperty("--buss", busS);
    r.setProperty("--bubx", (busX + 425) * scale + "px");
    document.body.classList.toggle("portrait", portrait);
    items.forEach(i => i.on = null); draw();
  }

  function setZone(z) {
    if (z === zone) return; zone = z;
    document.body.className = document.body.className.replace(/zone\d/, "zone" + z);
    if (active && z < 5) Sound.track(z - 1);
  }

  function draw() {
    objects.style.transform = `translate3d(${-pos}px,0,0)`;
    for (const l of layers) if (l.z === zone || l.warm > 0) l.d.style.transform = `translate3d(${-((pos * l.f) % ART.TILE)}px,0,0)`;
    road.style.transform = `translate3d(${-(pos % ART.TILE)}px,0,0)`;
    const bob = calm ? 0 : Math.sin(performance.now() / 90) * Math.min(3, Math.abs(vel) / 250);
    busEl.style.transform = `translate3d(0,${-y + bob}px,0) rotate(${Math.max(-7, Math.min(7, -vy / 130))}deg) scale(${busS})`;
    const a = pos / 31 * 57.3 / busS; wheels.forEach(w => w.setAttribute("transform", `rotate(${a % 360})`));
    for (const i of items) {                    // mostra solo ciò che è vicino; carica le foto in anticipo
      const near = i.x + i.w > pos - 500 && i.x < pos + VW + 700;
      if (near !== i.on) { i.on = near; i.e.style.visibility = near ? "" : "hidden"; }
      if (i.load && i.x < pos + VW * 2 + 1500) { i.load(); i.load = null; }
    }
    /* tappa, zona, anno */
    const nose = pos + VW * .55; let s = -1; for (const q of stops) if (nose >= q.x) s = q.i;
    setZone(nose > stops[stops.length - 1].end + 500 ? 5 : s < 0 ? 1 : (nose > stops[s].end + 500 && stops[s + 1] ? stops[s + 1] : stops[s]).zone);
    if (s !== stopNow) {
      const ahead = s > stopNow; stopNow = s; stops.forEach(q => { q.dot.classList.toggle("done", q.i <= s); q.dot.classList.toggle("now", q.i === s); });
      if (s >= 0 && active) { $("#year").textContent = stops[s].year; if (ahead) say(stops[s].say); }
    }
  }

  function tick(t) {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (t - last) / 1000); last = t; if (!active) { return; }
    if (target !== null) {
      const d = target - pos; vel += (Math.sign(d) * Math.min(1500, Math.abs(d) * 2.2) - vel) * Math.min(1, dt * 5);
      if (Math.abs(d) < 3) { pos = target; target = null; vel = 0; }
    } else if (gas) vel += (gas * 1000 - vel) * Math.min(1, dt * 3);
    else vel *= Math.exp(-dt * 2.6);
    vel = Math.max(-2600, Math.min(2600, vel)); if (Math.abs(vel) < 2 && target === null) vel = 0;
    pos += vel * dt; if (pos < 0) { pos = 0; vel = 0; }
    document.body.classList.toggle("moving", Math.abs(vel) > 40);
    if (y > 0 || vy) { vy -= 2400 * dt; y += vy * dt; if (y <= 0) { y = 0; vy = 0; } }
    const bl = pos + busX + 20, br = pos + busX + 380 * busS, top = 60 + 215 * busS + y;
    for (const p of picks) if (!p.taken && p.x + 40 > bl && p.x < br && p.y < top && p.y > 60 + y) take(p);
    if (pos >= max - 4) { pos = max; vel = 0; active = false; target = null; draw(); Finale.arrive(); return; }
    draw();
  }

  /* ---------- AZIONI ---------- */
  let bt; function say(text, ms = 5200) { bubble.firstElementChild.textContent = text; bubble.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => bubble.classList.remove("on"), ms); }
  function boom(text, cx, cy) {
    const b = el("boom", `<b>${text}</b>`); b.style.left = Math.max(120, Math.min(innerWidth - 120, cx)) + "px"; b.style.top = Math.max(90, cy) + "px"; $("#booms").append(b); setTimeout(() => b.remove(), 1300);
  }
  function take(p) { if (p.taken) return; p.taken = true; p.e.classList.add("got"); got++; $("#picks").textContent = got; Sound.pick(); }
  function findEgg(e, b) {
    const r = b.getBoundingClientRect(); boom(e.pow, r.left + r.width / 2, r.top); Sound.egg(); say(e.say);
    b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit", "found"); b.setAttribute("aria-label", e.name);
    if (e.id === "amp" && !calm) { document.body.classList.add("quake"); setTimeout(() => document.body.classList.remove("quake"), 700); }
    if (!found.has(e.id)) { found.add(e.id); $("#eggs").textContent = found.size; if (found.size === EGGS.length) setTimeout(() => say(TOUR.allEggs, 7000), 2600); }
  }
  function jump() { if (active && y === 0) { vy = 900; y = 1; Sound.jump(); } }
  function honk() { Sound.unlock(); Sound.horn(); const r = busEl.getBoundingClientRect(); boom("¡PIIIII!", r.right - 30, r.top); busEl.classList.add("honk"); setTimeout(() => busEl.classList.remove("honk"), 400); }
  function next() { const s = stops.find(q => stopPos(q) > pos + 60); World.driveTo(s ? stopPos(s) : max); }

  /* ---------- FOTO INGRANDITE ---------- */
  const lb = $("#lightbox"); let cur = 0;
  function openPhoto(i) {
    cur = (i + photos.length) % photos.length; const p = photos[cur], f = photoFrame(p); f.load();
    $("#lbImg").replaceChildren(f); $("#lbCap").textContent = [p.year, p.caption || p.title].join(" · "); if (!lb.open) lb.showModal();
  }
  $("#lbPrev").onclick = () => openPhoto(cur - 1); $("#lbNext").onclick = () => openPhoto(cur + 1); $("#lbClose").onclick = () => lb.close();
  lb.addEventListener("keydown", e => { if (e.key === "ArrowRight") openPhoto(cur + 1); if (e.key === "ArrowLeft") openPhoto(cur - 1); });
  document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

  $("#passBtn").onclick = () => {
    $("#passCount").textContent = `${got} / ${picks.length} PICKS · ${found.size} / ${EGGS.length} SECRETS`;
    $("#eggList").innerHTML = EGGS.map(e => { const ok = found.has(e.id); return `<li class="${ok ? "ok" : ""}">${ok ? ART.eggs[e.id] : "<i>?</i>"}<b>${ok ? e.name : "???"}</b><span>${ok ? e.say : e.hint}</span></li>`; }).join("");
    $("#passDialog").showModal(); $("#passTitle").focus(); $("#passDialog").scrollTop = 0;
  };
  $("#passClose").onclick = () => $("#passDialog").close();

  /* ---------- COMANDI: rotella, dito, mouse, tastiera ---------- */
  const vp = $("#viewport"), busy = () => !!document.querySelector("dialog[open]");
  addEventListener("wheel", e => { if (!active || busy()) return; e.preventDefault(); target = null; const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; vel += d * (e.deltaMode ? 60 : 2.6); }, { passive: false });
  let drag = null;
  vp.addEventListener("pointerdown", e => { World.dragged = false; if (active && e.button === 0) drag = { x: e.clientX, y: e.clientY, t: performance.now(), sum: 0 }; });
  addEventListener("pointermove", e => {
    if (!drag || !active) return;
    let d = drag.x - e.clientX; const dv = drag.y - e.clientY; if (Math.abs(dv) > Math.abs(d)) d = dv;   // va bene in orizzontale o in verticale
    const now = performance.now(); drag.sum += Math.abs(d); drag.x = e.clientX; drag.y = e.clientY;
    if (drag.sum > 8) { World.dragged = true; target = null; const step = d * 1.7 / scale; pos = Math.max(0, pos + step); vel = vel * .5 + step / Math.max(.008, (now - drag.t) / 1000) * .5; }
    drag.t = now;
  });
  ["pointerup", "pointercancel"].forEach(n => addEventListener(n, () => { drag = null; setTimeout(() => World.dragged = false, 0); }));

  addEventListener("keydown", e => {
    if (!active || busy() || e.ctrlKey || e.metaKey || e.altKey) return;
    const onBtn = document.activeElement && document.activeElement.tagName === "BUTTON";
    if (["ArrowRight", "ArrowDown", "d"].includes(e.key)) { target = null; gas = 1; e.preventDefault(); }
    else if (["ArrowLeft", "ArrowUp", "a"].includes(e.key)) { target = null; gas = -1; e.preventDefault(); }
    else if (e.repeat) return;
    else if (e.key === " " && !onBtn) { jump(); e.preventDefault(); }
    else if (e.key === "Enter" && !onBtn) next();
    else if (e.key === "h" || e.key === "H") honk();
  });
  addEventListener("keyup", e => { if (/^Arrow|^[ad]$/.test(e.key)) gas = 0; });
  addEventListener("blur", () => gas = 0);
  const g = $("#gas"); g.addEventListener("pointerdown", () => { target = null; gas = 1; });
  ["pointerup", "pointerleave", "pointercancel"].forEach(n => g.addEventListener(n, () => gas = 0));
  g.addEventListener("click", e => { if (e.detail === 0) vel += 900; });
  g.addEventListener("contextmenu", e => e.preventDefault());
  $("#jump").onclick = jump; $("#horn").onclick = honk; $("#next").onclick = next;
  $("#controls").addEventListener("pointerup", () => setTimeout(() => document.activeElement.blur(), 0));
  busEl.onclick = () => { if (active && !World.dragged) honk(); };
  /* Tab su un oggetto: l'autobus lo raggiunge */
  objects.addEventListener("focusin", e => { vp.scrollLeft = 0; if (active && e.target.matches(":focus-visible")) World.driveTo(Math.max(0, e.target.offsetLeft - VW * .45)); });
  /* Codice segreto da tastiera: su su giù giù sinistra destra sinistra destra */
  const code = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight"; let keys = [];
  addEventListener("keydown", e => { keys = [...keys, e.key].slice(-8); if (keys.join() === code) { document.body.classList.toggle("hell"); Sound.boom(); boom("¡METAL MODE!", innerWidth / 2, innerHeight / 3); } });

  addEventListener("resize", resize);

  window.World = {
    dragged: false, say, boom, resize,
    begin() { active = true; last = performance.now(); Sound.track(0); $("#year").textContent = stops[0].year; say(TOUR.hello, 6500); },
    driveTo(p) { target = Math.max(0, Math.min(max, p)); },
    reset() { pos = 0; vel = 0; target = null; stopNow = -1; zone = 0; draw(); },
    skipTo(p) { pos = p; draw(); }, get max() { return max; }, get pos() { return pos; }, stopPos: i => stopPos(stops[i]),
    get allFound() { return found.size === EGGS.length; }
  };
  layers.forEach(l => l.warm = 1);
  resize(); requestAnimationFrame(tick);
})();

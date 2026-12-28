/* =====================================================================
   MAIN · copertina, partenza, audio on/off e pannello di controllo ?check
   ===================================================================== */
(function () {
  const $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
  document.querySelectorAll("[data-friend]").forEach(e => e.textContent = TOUR.friend);

  async function board() {
    $("#start").disabled = true; Sound.unlock(); Sound.track(0); document.activeElement.blur();
    Sound.doors(); document.body.classList.add("doors"); World.say(TOUR.intro, 3200);   // le porte si aprono
    await wait(700); document.body.classList.add("boarding");                            // il pass VIP sale a bordo
    await wait(1900); document.body.classList.remove("doors"); Sound.doors();
    await wait(500); Sound.horn(); document.body.classList.remove("intro", "boarding");
    $("#cover").inert = true; World.begin();
  }
  $("#start").onclick = board;

  $("#mute").onclick = e => { const m = Sound.toggleMute(); e.currentTarget.textContent = m ? "SOUND OFF" : "SOUND ON"; e.currentTarget.setAttribute("aria-pressed", m); };

  /* ---------- ?check : verifica dei file (solo per te, Ignasi non lo vede) ---------- */
  if (new URLSearchParams(location.search).has("check")) {
    const box = document.createElement("aside"); box.id = "check"; box.innerHTML = "<h2>CONTROLLO FILE</h2><p>Verifica in corso…</p><ul></ul>"; document.body.append(box);
    const test = (kind, src) => new Promise(r => {
      const m = kind === "photo" ? new Image() : document.createElement(kind); const done = ok => { r({ src, ok }); };
      m.onerror = () => done(false); if (kind === "photo") m.onload = () => done(true); else { m.preload = "metadata"; m.onloadedmetadata = () => done(true); } setTimeout(() => done(false), 15000); m.src = src;
    });
    Promise.all([...TOUR.tracks.map(t => test("audio", t.src)), test("video", TOUR.video), ...TOUR.stops.flatMap(s => s.photos.map(p => test("photo", p.src)))]).then(res => {
      const bad = res.filter(r => !r.ok); box.querySelector("p").textContent = bad.length ? `Mancano o non si aprono ${bad.length} file su ${res.length}:` : `Tutto a posto: ${res.length} file su ${res.length}.`;
      box.querySelector("ul").innerHTML = bad.map(b => `<li>${b.src}</li>`).join("");
    });
    const jump = document.createElement("button"); jump.className = "btn"; jump.textContent = "SALTA AL FINALE";
    jump.onclick = async () => { box.remove(); if (window.Ticket) Ticket.skip(); await board(); World.skipTo(World.max - 500); World.driveTo(World.max); }; box.append(jump);
  }
})();

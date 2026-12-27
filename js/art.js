/* =====================================================================
   ART · tutte le illustrazioni SVG, originali, a contorno nero marcato
   ===================================================================== */
(function () {
  const K = "#120d14", R = "#e3202b", Y = "#ffd60a", P = "#f3e9d2", T = "#17b8a6", M = "#d6337c";
  const O = `stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (w, h, s, x = 0, y = 0) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${s}</svg>`;
  const bolt = (x, y, s, f = Y) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M22 0L0 34h14L6 62 36 24H20L34 0z" fill="${f}" stroke="${K}" stroke-width="${5 / s}" stroke-linejoin="round"/>`;
  const star = (x, y, r, f = Y) => {
    let p = "";
    for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; p += (i ? "L" : "M") + (x + Math.cos(a) * q).toFixed(1) + " " + (y + Math.sin(a) * q).toFixed(1); }
    return `<path d="${p}z" fill="${f}" ${O}/>`;
  };
  /* Teschio con cresta: l'autista e il logo del tour */
  const skull = (x, y, s, hair = T) => `<g transform="translate(${x} ${y}) scale(${s})" ${O}>
    <path d="M22 26L14 0l16 12L36-10l12 18L62-8l4 20L84 0 76 28z" fill="${hair}"/>
    <path d="M10 52Q10 20 50 20t40 32q0 20-14 28v18H24V80Q10 72 10 52z" fill="${P}"/>
    <ellipse cx="33" cy="54" rx="11" ry="13" fill="${K}"/><ellipse cx="67" cy="54" rx="11" ry="13" fill="${K}"/>
    <path d="M50 66l-6 11h12z" fill="${K}"/><path d="M38 86v12M50 86v12M62 86v12" fill="none"/></g>`;

  /* ---------- AUTOBUS ---------- */
  const wheel = x => `<g transform="translate(${x} 168)"><circle r="31" fill="${K}"/><g class="wheel"><circle r="19" fill="#c9c2b4" ${O}/><path d="M0-17V17M-17 0H17" ${O}/><circle r="6" fill="${R}" ${O}/></g></g>`;
  const head = (x, d, hair) => `<g class="fan" style="animation-delay:${d}s"><path d="M${x - 15} 98q0-30 15-30t15 30z" fill="${hair}"/><circle cx="${x}" cy="76" r="12" fill="#e9b48d" ${O}/><path d="M${x - 14} 74q2-20 16-18t12 18q-14-8-28 0z" fill="${hair}" ${O}/></g>`;
  const bus = svg(410, 244, `
    <g ${O}><rect x="60" y="-24" width="52" height="40" fill="#2a2430"/><circle cx="86" cy="-4" r="12" fill="#5a5165"/>
      <rect x="118" y="-12" width="70" height="28" rx="4" fill="${M}"/><path d="M200 14l14-30h64l10 30z" fill="#6b4a2b"/><path d="M44 16H300" stroke-width="6"/></g>
    <path d="M12 44Q12 16 40 16H346Q378 16 384 58L398 112V168H12z" fill="${R}" ${O}/>
    <path d="M12 116H398V168H12z" fill="${K}"/>
    <path d="M12 119L70 119 58 134 120 120 106 142 176 122 160 146 232 124 214 150 288 126V168H12z" fill="${Y}" ${O} stroke-width="4"/>
    <g ${O}><rect x="28" y="28" width="250" height="52" rx="6" fill="#8fd6e8"/></g>
    <svg x="30" y="30" width="246" height="48" viewBox="30 48 246 48">${head(64, 0, K)}${head(118, -.2, M)}${head(172, -.35, "#c98a1b")}${head(228, -.1, T)}</svg>
    <path d="M90 28V80M144 28V80M200 28V80" ${O}/>
    <g><rect x="292" y="40" width="50" height="122" fill="#2a1030" ${O}/><path d="M296 160V60h42v100z" fill="#ffb02e"/>
      <g class="door dl"><rect x="292" y="40" width="25" height="122" fill="${P}" ${O}/><rect x="298" y="50" width="13" height="54" fill="#8fd6e8" stroke="${K}" stroke-width="3"/></g>
      <g class="door dr"><rect x="317" y="40" width="25" height="122" fill="${P}" ${O}/><rect x="323" y="50" width="13" height="54" fill="#8fd6e8" stroke="${K}" stroke-width="3"/></g></g>
    <path d="M352 40H366L382 98H352z" fill="#8fd6e8" ${O}/>
    <circle cx="386" cy="130" r="10" fill="#fff6c2" ${O}/><rect x="374" y="156" width="34" height="13" rx="4" fill="#c9c2b4" ${O}/>
    <path class="beam" d="M396 124L410 118V150L396 138z" fill="#fff6c2" opacity=".7"/>
    ${skull(16, 118, .42)}
    <text x="30" y="110" font-family="Metal Mania,Impact,sans-serif" font-size="33" textLength="246" lengthAdjust="spacingAndGlyphs" fill="${P}" stroke="${K}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">IGNASI ON TOUR</text>
    ${wheel(92)}${wheel(258)}`, 0, -44);

  /* ---------- SCENARI: tasselli ripetuti (1600 x 640) ---------- */
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = 1600, H = 640;
  const uri = s => `url("data:image/svg+xml,${encodeURIComponent(svg(W, H, s))}")`;
  const hills = (y, a, f, n = 2, st = "") => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${(y + Math.sin(x / W * Math.PI * 2 * n) * a + Math.sin(x / W * Math.PI * 2 * (n + 3)) * a * .35).toFixed(1)}`; return `<path d="${d}V${H}z" fill="${f}" ${st}/>`; };

  function city(seed, base, vary, fill, lit, line) {
    const r = rnd(seed); let s = "", x = 0;
    while (x < W - 60) {
      const w = Math.min(110 + r() * 110, W - x), h = base + r() * vary, y = H - h;
      s += `<path d="M${x} ${H}V${y}h${w}V${H}" fill="${fill}" ${line}/>`;
      if (r() > .55) s += `<path d="M${x + 24} ${y}v-34h34v34M${x + 18} ${y - 34}l23-20 23 20z" fill="${fill}" ${line}/>`;
      else if (r() > .5) s += `<path d="M${x + w / 2} ${y}v-50M${x + w / 2 - 14} ${y - 36}h28" stroke="${K}" stroke-width="4"/>`;
      for (let wy = y + 26; wy < H - 60; wy += 46) for (let wx = x + 18; wx < x + w - 26; wx += 36) if (r() > .5) s += `<rect x="${wx}" y="${wy}" width="18" height="24" fill="${lit[Math.floor(r() * lit.length)]}"/>`;
      x += w;
    }
    return s;
  }
  function pines(seed, n, base, vary, fill, line) {
    const r = rnd(seed); let s = "";
    for (let i = 0; i < n; i++) { const w = 70 + r() * 70, x = w + (i + r() * .6) / n * (W - 2 * w), h = base + r() * vary, y = H - h;
      s += `<path d="M${x} ${y}l${w * .3} ${h * .3}h-${w * .12}l${w * .26} ${h * .28}h-${w * .14}l${w * .3} ${h * .32}H${x - w * .6}l${w * .3}-${h * .32}h-${w * .14}l${w * .26}-${h * .28}h-${w * .12}z" fill="${fill}" ${line}/><path d="M${x} ${H}v-${h * .11}" stroke="${K}" stroke-width="12"/>`; }
    return s;
  }
  const mesa = (x, w, h, f, f2) => `<path d="M${x} ${H}l${w * .16}-${h * .8} ${w * .05}-${h * .2}h${w * .55}l${w * .08} ${h * .25} ${w * .16} ${h * .75}z" fill="${f}" ${O}/><path d="M${x + w * .6} ${H - h}h${w * .16}l${w * .08} ${h * .25} ${w * .16} ${h * .75}h-${w * .3}z" fill="${f2}"/>`;
  const cactus = (x, h) => `<path d="M${x} ${H}V${H - h}M${x - 34} ${H - h * .75}v${h * .25}h34M${x + 34} ${H - h * .9}v${h * .3}h-34" fill="none" stroke="${K}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} ${H}V${H - h}M${x - 34} ${H - h * .75}v${h * .25}h34M${x + 34} ${H - h * .9}v${h * .3}h-34" fill="none" stroke="#2f7d4f" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pole = x => `<path d="M${x} ${H}V330M${x - 40} 356h80" stroke="${K}" stroke-width="9"/>`;
  const wire = (a, b) => `<path d="M${a} 356Q${(a + b) / 2} 410 ${b} 356" fill="none" stroke="${K}" stroke-width="3"/>`;
  const tent = (x, w, h, f, g) => `<path d="M${x} ${H}L${x + w / 2} ${H - h} ${x + w} ${H}z" fill="${f}" ${O}/><path d="M${x + w * .36} ${H}L${x + w / 2} ${H - h} ${x + w * .64} ${H}z" fill="${g}" ${O}/><path d="M${x + w / 2} ${H - h}v-40l34 12-34 12" fill="${Y}" ${O}/>`;
  const truss = (x, h) => { let s = `<path d="M${x} ${H}V${H - h}h46V${H}" fill="none" stroke="${K}" stroke-width="7"/>`; for (let y = H - h; y < H - 40; y += 46) s += `<path d="M${x} ${y}l46 46M${x + 46} ${y}l-46 46" stroke="${K}" stroke-width="4"/>`; return s; };
  function wheelBig(cx, cy, r) {
    let s = `<path d="M${cx} ${cy}L${cx - 110} ${H}M${cx} ${cy}L${cx + 110} ${H}" stroke="${K}" stroke-width="12"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K}" stroke-width="11"/><circle cx="${cx}" cy="${cy}" r="${r - 24}" fill="none" stroke="${K}" stroke-width="5"/>`;
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; s += `<path d="M${cx} ${cy}L${x} ${y}" stroke="${K}" stroke-width="5"/><rect x="${x - 17}" y="${y}" width="34" height="30" rx="6" fill="${[Y, T, P][i % 3]}" ${O}/>`; }
    return s;
  }
  function crowd(seed, f) {
    const r = rnd(seed); let s = "";
    for (let x = 20; x < W - 20; x += 44) { const y = H - 70 - r() * 50; s += `<circle cx="${x}" cy="${y}" r="20" fill="${f}"/><path d="M${x - 34} ${H}q0-${H - y - 14} 34-${H - y - 14}t34 ${H - y - 14}z" fill="${f}"/>`;
      if (r() > .5) s += `<path d="M${x + 20} ${y + 40}l10-74M${x + 22} ${y - 34}v-20M${x + 38} ${y - 32}v-20" stroke="${f}" stroke-width="10" stroke-linecap="round"/>`; }
    return s;
  }
  const N = `stroke="none"`;
  const scenery = {
    1: [uri(city(7, 260, 260, "#3b2468", ["#7a4fb0", "#ff8ac2"], N)),
        uri(city(21, 130, 150, "#241542", [Y, "#ffb02e", "#2be0d0"], O))],
    2: [uri(hills(250, 60, "#4f9c98", 2) + hills(340, 40, "#2f7a7a", 3) + pines(5, 26, 160, 110, "#256264", N)),
        uri(pines(11, 13, 230, 170, "#134044", O))],
    3: [uri(mesa(60, 420, 300, "#d4552f", "#a83a2a") + mesa(640, 260, 230, "#c74a2c", "#96321f") + mesa(1040, 470, 340, "#d4552f", "#a83a2a") + hills(560, 16, "#e88a3c", 2)),
        uri([200, 733, 1266].map(pole).join("") + wire(160, 693) + wire(240, 773) + wire(693, 1226) + wire(773, 1306) + `<path d="M0 392Q90 400 160 356M0 392Q100 400 240 356M1226 356Q1420 410 1600 392M1306 356Q1450 410 1600 392" fill="none" stroke="${K}" stroke-width="3"/>` + hills(575, 14, "#b9502a", 3, O) + cactus(420, 190) + cactus(960, 150) + cactus(1440, 210))],
    4: [uri(hills(470, 24, "#7a1026", 2) + `<g opacity=".85">${wheelBig(420, 300, 200)}</g>` + truss(980, 440) + truss(1330, 440) + `<path d="M970 200h420v60H970z" fill="#2a0a14" ${O}/>` + bolt(1080, 195, 1.1) + bolt(1240, 195, 1.1)),
        uri(tent(40, 250, 190, T, "#0b4b46") + tent(330, 190, 140, M, "#5b1035") + tent(640, 300, 230, "#ff8a1f", "#7a2c05") + tent(1000, 210, 150, Y, "#8a6a00") + tent(1270, 270, 200, "#6b3fa0", "#2c1450"))],
    5: [uri(truss(300, 560) + truss(1240, 560) + `<path d="M280 60h1030v70H280z" fill="#1c1226" ${O}/>` + [360, 520, 680, 840, 1000, 1160].map(x => `<path d="M${x} 130l-70 420h190l-70-420z" fill="${Y}" opacity=".16"/><rect x="${x - 6}" y="120" width="62" height="34" fill="${Y}" ${O}/>`).join("") + `<path d="M260 500h1070V640H260z" fill="#2b1a3a" ${O}/>`),
        uri(crowd(9, "#0d0812"))]
  };
  const road = uri(`<rect width="${W}" height="${H}" fill="#2a2630"/><path d="M0 4H${W}" stroke="${K}" stroke-width="8"/><path d="M0 14H${W}" stroke="#57505f" stroke-width="10"/>` +
    Array.from({ length: 8 }, (_, i) => `<path d="M${i * 200 + 30} 84h104l-12 14H${i * 200 + 18}z" fill="${Y}"/>`).join("") +
    `<path d="M210 50l40 10 14-8M880 130l50-10 20 12 34-6M1320 44l30 14" fill="none" stroke="${K}" stroke-width="4"/>`);

  /* ---------- EASTER EGG (160 x 160) ---------- */
  const E = s => svg(170, 170, s, -5, -5);
  const eggs = {
    graffiti: E(skull(22, 26, 1.150, M) + `<path d="M24 118q-4 24 0 34M112 126q4 16 0 26" stroke="${M}" stroke-width="7" stroke-linecap="round" fill="none"/>`),
    cat: E(`<g ${O}><path d="M112 130q44 0 36-50" fill="none" stroke-width="14"/><path d="M34 156q-6-70 40-72t44 72z" fill="#2a2430"/><path d="M38 70L34 26l24 16h32l24-16-4 44q-6 26-36 26T38 70z" fill="#2a2430"/><circle cx="60" cy="62" r="8" fill="${Y}"/><circle cx="90" cy="62" r="8" fill="${Y}"/><path d="M68 78q7 6 14 0" stroke="${P}" fill="none"/><g transform="rotate(-24 76 122)"><path d="M84 116h70v10H84z" fill="#c98a1b"/><path d="M20 96l34 12h34v26H54L20 148l14-26z" fill="${R}"/></g></g>`),
    ufo: E(`<path class="ray" d="M54 78L20 158h120L106 78z" fill="${Y}" opacity=".6"/><g ${O}><path d="M48 52q0-36 32-36t32 36z" fill="#8fd6e8"/><circle cx="80" cy="40" r="12" fill="#7ad35a"/><path d="M71 30l-6-12M89 30l6-12" /><ellipse cx="80" cy="62" rx="72" ry="21" fill="#a9a2b8"/></g>${[30, 63, 97, 130].map(x => `<circle cx="${x}" cy="64" r="6" fill="${R}"/>`).join("")}`),
    gnome: E(`<g ${O}><path d="M44 60L56 20l10 14L78 4l12 28 14-14 10 42z" fill="${M}"/><circle cx="80" cy="66" r="28" fill="#f0b088"/><path d="M50 72q30 14 60 0-2 60-30 66-28-6-30-66z" fill="${P}"/><path d="M46 112L36 156h88l-10-44-34 26z" fill="#27539a"/><path d="M66 60h12M84 60h12" stroke-width="7"/><circle cx="80" cy="72" r="6" fill="${R}"/></g>`),
    cactus: E(`<g ${O}><path d="M60 156V50q0-26 22-26t22 26v106z" fill="#2f9a5a"/><path d="M60 110H36V74q0-8 8-8t8 8v18h8M104 96h26V60q0-8-8-8t-8 8v18h-10" fill="#2f9a5a"/><path d="M52 54Q52 10 82 10t30 44" fill="none" stroke-width="9"/><rect x="42" y="44" width="18" height="30" rx="8" fill="${R}"/><rect x="104" y="44" width="18" height="30" rx="8" fill="${R}"/><path d="M70 66l10 4M96 66l-10 4M74 86q8 8 16 0" fill="none"/></g>`),
    jukebox: E(`<g ${O}><path d="M28 156V62q0-52 52-52t52 52v94z" fill="${R}"/><path d="M42 84V64q0-40 38-40t38 40v20z" fill="${Y}"/><path d="M54 84V66q0-28 26-28t26 28v18z" fill="#2a2430"/><circle cx="80" cy="66" r="15" fill="${T}"/><circle cx="80" cy="66" r="4" fill="${K}"/><path d="M42 98h76v44H42z" fill="${P}"/><path d="M54 98v44M67 98v44M80 98v44M93 98v44M106 98v44"/></g>`),
    toilet: E(`<g ${O}><path d="M34 30L80 8l46 22z" fill="${P}"/><rect x="36" y="30" width="88" height="126" fill="#1f6fb5"/><g>${skull(48, 60, .64, R)}</g><g class="wc"><rect x="46" y="44" width="68" height="112" fill="#3a97e0"/><path d="M66 56h28M66 66h28" /><circle cx="102" cy="104" r="5" fill="${Y}"/></g></g>`),
    tent: E(`<g ${O}><path d="M6 156L80 34l74 122z" fill="${T}"/><path d="M54 156L80 34l28 122z" fill="#0b2f2c"/><path d="M62 156v-20q0-8 9-8t9 8v20M84 156v-14q0-8 9-8t9 8v14" fill="${P}"/></g>`),
    amp: E(`<g ${O}><rect x="16" y="20" width="128" height="136" rx="6" fill="#2a2430"/><rect x="26" y="30" width="108" height="26" fill="${Y}"/><circle cx="42" cy="43" r="7" fill="${K}"/><circle cx="64" cy="43" r="7" fill="${K}"/><circle cx="80" cy="106" r="40" fill="#5a5165"/><circle class="cone" cx="80" cy="106" r="20" fill="${K}"/></g><text x="112" y="51" text-anchor="middle" font-family="Anton,Impact" font-size="22" fill="${R}">13</text>`),
    duck: E(`<g ${O}><path d="M56 40l4-26 12 14 10-22 8 22 14-12-2 26z" fill="${R}"/><path d="M18 104q14 12 34-2 8-6 2-20-10-46 28-46t32 38q0 18-10 26 46-8 48 14 0 38-60 38T18 104z" fill="${Y}"/><circle cx="92" cy="62" r="6" fill="${K}"/><path d="M108 66l32 6-30 14z" fill="#ff8a1f"/><path d="M56 104h50" stroke-width="13"/><path d="M62 100l5-10 5 10M78 100l5-10 5 10M94 100l5-10 5 10" fill="${P}" stroke-width="3"/></g>`)
  };
  const pick = svg(60, 66, `<path d="M30 60C16 50 2 24 6 12Q30 0 54 12c4 12-10 38-24 48z" fill="${Y}" ${O}/>${bolt(19, 11, .58, R)}`);

  /* ---------- PALCO ---------- */
  const speaker = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#2a2430" ${O}/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .4}" fill="#5a5165" ${O}/><circle class="cone" cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .2}" fill="${K}"/>`;
  const stack = svg(300, 560, `
    <g ${O}><rect x="10" y="60" width="280" height="80" rx="6" fill="${K}"/><rect x="24" y="74" width="252" height="34" fill="${Y}"/></g>
    ${[44, 74, 104, 134].map(x => `<circle cx="${x}" cy="91" r="9" fill="${K}"/>`).join("")}${bolt(222, 66, .8, R)}
    ${speaker(10, 140, 140, 130)}${speaker(150, 140, 140, 130)}${speaker(10, 270, 140, 130)}${speaker(150, 270, 140, 130)}
    ${speaker(10, 400, 280, 155)}${skull(104, -2 + 14, .62, M)}`, 0, -6);
  const crowdFront = uri(crowd(31, K));

  /* ---------- PACCO REGALO: 3 piani, la finestra video esce fra dietro e davanti ---------- */
  const G = s => svg(400, 460, s);
  const gift = {
    back: G(`<path d="M50 200L80 164H320L350 200V250H50z" fill="#050308" ${O}/><path class="glow" d="M70 200L90 176H310L330 200z" fill="${Y}"/>`),
    front: G(`<path d="M50 200H350V444H50z" fill="#1d1722" ${O} stroke-width="7"/><path d="M300 200H350V444H300z" fill="#0c080f"/>
      <path d="M170 200h60V444h-60z" fill="${R}" ${O}/><path d="M212 200h18V444h-18z" fill="#9d1019"/>
      ${bolt(74, 228, 1.5)}${bolt(276, 330, 1.35)}${skull(256, 226, .68, T)}${star(100, 390, 26)}
      <g fill="#c9c2b4" stroke="${K}" stroke-width="3">${[76, 104, 132, 268, 296, 324].map(x => `<path d="M${x - 9} 214l9-14 9 14z"/>`).join("")}</g>
      <g transform="rotate(-8 200 300)"><rect x="146" y="282" width="108" height="42" fill="${P}" ${O}/><text x="200" y="313" text-anchor="middle" font-family="Permanent Marker,cursive" font-size="26" fill="${K}">IGNASI</text></g>`),
    lid: G(`<g class="lid"><path d="M34 142H366V206H34z" fill="#2a2230" ${O} stroke-width="7"/><path d="M166 142h68v64h-68z" fill="${R}" ${O}/>${bolt(66, 146, .85)}${bolt(300, 146, .85)}
      <g ${O} stroke-width="6"><path class="bow bl" d="M198 130C150 40 60 40 62 92c2 44 90 50 136 38z" fill="${R}"/><path class="bow br" d="M202 130C250 40 340 40 338 92c-2 44-90 50-136 38z" fill="${R}"/>
      <path class="tail tl" d="M194 132l-60 66 34-6 6 22 32-74z" fill="#9d1019"/><path class="tail tr" d="M206 132l60 66-34-6-6 22-32-74z" fill="#9d1019"/>
      <path class="knot" d="M176 108h48v42h-48z" fill="${R}"/></g></g>`)
  };

  window.ART = { bus, scenery, road, eggs, pick, stack, crowdFront, gift, skull: h => svg(100, 116, skull(0, 14, 1, h)), bolt: f => svg(44, 72, bolt(4, 4, 1, f)), TILE: W };
})();

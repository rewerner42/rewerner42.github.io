"use strict";

/* =========================================================================
 * NEON INVADERS
 * A modern, juicy take on Space Invaders.
 * ======================================================================= */

const VIEW_W = 900;    // logical playfield width
const VIEW_H = 1200;   // logical playfield height
const MARGIN = 40;

const COLORS = {
  cyan:   "#6ef7ff",
  pink:   "#ff5cf0",
  purple: "#a46bff",
  yellow: "#ffe86b",
  green:  "#8bffb2",
  red:    "#ff5c7a",
  white:  "#ffffff",
};

// ---------- Canvas & DPR ---------------------------------------------------

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d", { alpha: false });

let cssW = 0, cssH = 0, dpr = 1;
let scale = 1, offsetX = 0, offsetY = 0;

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  cssW = window.innerWidth;
  cssH = window.innerHeight;
  canvas.width = Math.floor(cssW * dpr);
  canvas.height = Math.floor(cssH * dpr);
  canvas.style.width = cssW + "px";
  canvas.style.height = cssH + "px";

  // Fit VIEW_W × VIEW_H into the viewport, letterboxed.
  scale = Math.min(cssW / VIEW_W, cssH / VIEW_H);
  offsetX = (cssW - VIEW_W * scale) * 0.5;
  offsetY = (cssH - VIEW_H * scale) * 0.5;
}
window.addEventListener("resize", resize);
resize();

// ---------- Utilities ------------------------------------------------------

const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max + 1));
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const now = () => performance.now();
const lerp = (a, b, t) => a + (b - a) * t;

function aabb(a, b) {
  return a.x - a.w / 2 < b.x + b.w / 2 &&
         a.x + a.w / 2 > b.x - b.w / 2 &&
         a.y - a.h / 2 < b.y + b.h / 2 &&
         a.y + a.h / 2 > b.y - b.h / 2;
}

// ---------- Audio ----------------------------------------------------------

const Audio = (() => {
  let ctxA = null;
  let master = null;
  let enabled = true;

  function ensure() {
    if (ctxA) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { enabled = false; return; }
    ctxA = new AC();
    master = ctxA.createGain();
    master.gain.value = 0.35;
    master.connect(ctxA.destination);
  }

  function resume() {
    ensure();
    if (ctxA && ctxA.state === "suspended") ctxA.resume();
  }

  function blip({ freq = 440, dur = 0.08, type = "square", vol = 0.3, glide = 0, attack = 0.002, decay = null }) {
    if (!enabled) return;
    ensure();
    if (!ctxA) return;
    const t = ctxA.currentTime;
    const osc = ctxA.createOscillator();
    const gain = ctxA.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (glide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + glide), t + dur);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + (decay ?? dur));
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + (decay ?? dur) + 0.02);
  }

  function noise({ dur = 0.3, vol = 0.35, filterFreq = 1200, filterQ = 0.9 }) {
    if (!enabled) return;
    ensure();
    if (!ctxA) return;
    const t = ctxA.currentTime;
    const len = Math.floor(ctxA.sampleRate * dur);
    const buf = ctxA.createBuffer(1, len, ctxA.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctxA.createBufferSource();
    src.buffer = buf;
    const filter = ctxA.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    filter.Q.value = filterQ;
    const gain = ctxA.createGain();
    gain.gain.value = vol;
    src.connect(filter).connect(gain).connect(master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  // Convenience wrappers ---------------------------------------------------
  return {
    resume,
    shoot: () => blip({ freq: 880, glide: -600, dur: 0.07, type: "square", vol: 0.14 }),
    enemyShoot: () => blip({ freq: 320, glide: -180, dur: 0.09, type: "sawtooth", vol: 0.11 }),
    hit:   () => { blip({ freq: 180, dur: 0.12, type: "square", vol: 0.18, glide: -120 }); noise({ dur: 0.14, vol: 0.18, filterFreq: 2400 }); },
    boom:  () => { noise({ dur: 0.5, vol: 0.38, filterFreq: 600, filterQ: 0.6 }); blip({ freq: 90, dur: 0.35, type: "triangle", vol: 0.3, glide: -60 }); },
    pow:   () => { blip({ freq: 660, dur: 0.1, type: "triangle", vol: 0.2 }); blip({ freq: 990, dur: 0.12, type: "triangle", vol: 0.2 }); blip({ freq: 1320, dur: 0.16, type: "triangle", vol: 0.2 }); },
    death: () => { noise({ dur: 0.9, vol: 0.45, filterFreq: 380, filterQ: 0.3 }); blip({ freq: 220, dur: 0.8, type: "sawtooth", vol: 0.22, glide: -180 }); },
    wave:  () => { blip({ freq: 440, dur: 0.12, type: "triangle", vol: 0.25 }); setTimeout(() => blip({ freq: 660, dur: 0.12, type: "triangle", vol: 0.25 }), 110); setTimeout(() => blip({ freq: 880, dur: 0.2, type: "triangle", vol: 0.3 }), 220); },
    bomb:  () => { blip({ freq: 1500, dur: 0.6, type: "sawtooth", vol: 0.3, glide: -1400 }); noise({ dur: 0.7, vol: 0.5, filterFreq: 400 }); },
    shield:() => blip({ freq: 520, dur: 0.22, type: "sine", vol: 0.25, glide: 400 }),
    click: () => blip({ freq: 720, dur: 0.04, type: "square", vol: 0.1 }),
  };
})();

// ---------- Input ---------------------------------------------------------

const keys = new Set();
const input = { left: false, right: false, fire: false, bombQueued: false, touchFire: false, touchDir: 0 };

window.addEventListener("keydown", (e) => {
  if (["ArrowLeft","ArrowRight","Space"," ","a","A","d","D","p","P","Shift"].includes(e.key)) e.preventDefault();
  keys.add(e.key.toLowerCase());
  if (e.code === "Space") keys.add("space");
  if (e.key === " ") keys.add("space");
  // Queued on the event itself, so one press is one bomb at any frame rate.
  if (e.key === "Shift" && !e.repeat && Game.state === "playing") input.bombQueued = true;
  if (e.key === "p" || e.key === "P") Game.togglePause();
  if (e.key === "Enter" && (Game.state === "menu" || Game.state === "gameover")) Game.start();
});
window.addEventListener("keyup", (e) => {
  keys.delete(e.key.toLowerCase());
  if (e.code === "Space" || e.key === " ") keys.delete("space");
});

function readInput() {
  const left = keys.has("arrowleft") || keys.has("a");
  const right = keys.has("arrowright") || keys.has("d");
  input.left = left;
  input.right = right;
  input.fire = keys.has("space") || input.touchFire;
}

// Touch controls ----------------------------------------------------------
const touchZones = document.querySelectorAll(".touch-zone");
touchZones.forEach((z) => {
  const dir = parseInt(z.dataset.dir, 10);
  const on = (e) => { e.preventDefault(); input.touchDir = dir; Audio.resume(); };
  const off = (e) => { e.preventDefault(); if (input.touchDir === dir) input.touchDir = 0; };
  z.addEventListener("touchstart", on, { passive: false });
  z.addEventListener("touchend", off);
  z.addEventListener("touchcancel", off);
});

const touchFireBtn = document.getElementById("touchFire");
const touchBombBtn = document.getElementById("touchBomb");
["touchstart","mousedown"].forEach((ev) => {
  touchFireBtn.addEventListener(ev, (e) => { e.preventDefault(); input.touchFire = true; Audio.resume(); });
  touchBombBtn.addEventListener(ev, (e) => { e.preventDefault(); Player.tryBomb(); Audio.resume(); });
});
["touchend","mouseup","touchcancel","mouseleave"].forEach((ev) => {
  touchFireBtn.addEventListener(ev, (e) => { e.preventDefault(); input.touchFire = false; });
});

// ---------- Particles -----------------------------------------------------

const particles = [];

function emitParticles(x, y, opts = {}) {
  const count = opts.count ?? 16;
  const color = opts.color ?? COLORS.cyan;
  const speed = opts.speed ?? 260;
  const life = opts.life ?? 0.7;
  const size = opts.size ?? 3;
  const spread = opts.spread ?? Math.PI * 2;
  const angle0 = opts.angle ?? 0;
  for (let i = 0; i < count; i++) {
    const a = angle0 + (Math.random() - 0.5) * spread;
    const s = speed * (0.4 + Math.random() * 0.9);
    particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      life: life * (0.6 + Math.random() * 0.6),
      max: life,
      color,
      size: size * (0.6 + Math.random() * 0.8),
      drag: opts.drag ?? 2.2,
      gravity: opts.gravity ?? 0,
    });
  }
}

function emitScorePopup(x, y, text, color = COLORS.yellow) {
  particles.push({
    x, y, vx: 0, vy: -60, life: 0.9, max: 0.9,
    color, text, size: 18, drag: 0, gravity: 0, isText: true,
  });
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx -= p.vx * Math.min(1, p.drag * dt);
    p.vy -= p.vy * Math.min(1, p.drag * dt);
    p.vy += p.gravity * dt;
  }
}

function drawParticles() {
  ctx.save();
  for (const p of particles) {
    const alpha = clamp(p.life / p.max, 0, 1);
    if (p.isText) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.font = `600 ${p.size}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText(p.text, p.x, p.y);
    } else {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---------- Starfield -----------------------------------------------------

const stars = [];
function initStars() {
  stars.length = 0;
  for (let i = 0; i < 180; i++) {
    stars.push({
      x: Math.random() * VIEW_W,
      y: Math.random() * VIEW_H,
      z: Math.random() * 0.9 + 0.1, // 0.1 far – 1.0 near
      tw: Math.random() * Math.PI * 2,
    });
  }
}
initStars();

function updateStars(dt) {
  for (const s of stars) {
    s.y += 18 * s.z * dt * 60 / 60; // speed with depth
    s.tw += dt * (2 + s.z * 4);
    if (s.y > VIEW_H) { s.y = -2; s.x = Math.random() * VIEW_W; }
  }
}

function drawStars() {
  for (const s of stars) {
    const a = 0.35 + Math.sin(s.tw) * 0.3 + s.z * 0.3;
    const r = 0.4 + s.z * 1.6;
    ctx.globalAlpha = clamp(a, 0.1, 1);
    ctx.fillStyle = s.z > 0.7 ? COLORS.cyan : s.z > 0.45 ? COLORS.white : COLORS.purple;
    ctx.beginPath();
    ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ---------- Player sprite (Reineke-Technik logo) --------------------------
// Natural SVG orientation has the shield tip at -y, which matches the
// player's "up" in Space Invaders, so no rotation is needed.

const SHIP_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132.479 152.196" fill="#fff">' +
  '<defs><style>.r1{fill:#dc0c23}</style></defs>' +
  '<g><path class="r1" d="m126.388412406821772,79.836471533384611c.180023193359375-.270622253417969.222213745117188-.615554809570312.109916687011719-.92041015625.000007629394531,0-13.077323913574219-33.82666015625-13.077323913574219-33.82666015625L121.427047660728022,1.184129690733243c.171066284179688-.831966578960419-.857528686523438-1.532677412033081-1.559623718261719-.996506214141846.000053405761719-.000075802206993-35.946052551269531,25.347092151641846-35.946052551269531,25.347092151641846h-33.8192138671875L14.156536987205072.187547629680921c-.67823314666748-.507212936878204-1.75462818145752.135228961706161-1.560000419616699.996655017137527-.000058174133301-.000072956085205,8.005678176879883,43.906056880950928,8.005678176879883,43.906056880950928l-13.0770263671875,33.825801849365234c-.162660598754883.445625305175781.012001991271973.959846496582031.413119316101074,1.214828491210938-.000033855438232.000015258789062,51.465115547180176,31.282791137695312,51.465115547180176,31.282791137695312.64044189453125.541015625,4.39410400390625,3.60491943359375,7.308292388916016,3.60491943359375,2.767822265625,0,7.23779296875-3.12908935546875,7.86920166015625-3.5814208984375l51.50433349609375-31.3062744140625c.119293212890625-.084091186523438.218032836914062-.185134887695312.30316162109375-.29443359375ZM49.310344627280756,28.048875784483243l16.372074127197266,41.223142623901367c-.673744201660156.242965698242188-16.325759887695312,4.976951599121094-16.512706756591797,5.060630798339844.000011444091797-.000083923339844-26.015064239501953-28.951683044433594-26.015064239501953-28.951683044433594,5.967790603637695-3.955791473388672,20.052452087402344-13.286949157714844,26.155696868896484-17.332090377807617Zm3.6998291015625,57.231138229370117c-.000282287597656-.000747680664062-2.899169921875-9.143424987792969-2.8995361328125-9.1441650390625,2.410144805908203-.738067626953125,13.278728485107422-4.06939697265625,15.901371002197266-4.87261962890625v31.94525146484375l-5.56451416015625,5.526611328125s-7.43731689453125-23.455078125-7.437320709228516-23.455078125Zm15.001834869384766,17.928466796875v-31.94525146484375l15.900390625,4.87255859375-10.336669921875,32.598876953125-5.563720703125-5.52618408203125Zm16.84161376953125-28.87603759765625c-1.923942565917969-.59490966796875-14.303390502929688-4.379524230957031-16.512496948242188-5.060432434082031-.000015258789062.000007629394531,16.371994018554688-41.223075866699219,16.371994018554688-41.223075866699219l26.1552734375,17.33203125-1.3443603515625,1.49615478515625-24.67041015625,27.455322265625Zm-17.8414306640625-7.13116455078125l-15.7542724609375-39.66656494140625h31.5072021484375l-15.7529296875,39.66656494140625Zm-29.55853271484375,10.3514404296875l13.7606201171875,8.68017578125,7.0159912109375,22.12713623046875-46.67364501953125-28.37030029296875,25.89703369140625-2.43701171875Zm45.35540771484375,8.6802978515625l13.76080322265625-8.6802978515625,25.89703369140625,2.43701171875-46.67413330078125,28.37030029296875,7.01629638671875-22.12701416015625Zm4.43426513671875-11.56689453125c1.71600341796875-1.902549743652344,23.692413330078125-26.372043609619141,24.799118041992188-27.598373413085938-.000167846679688.000167846679688,12.007644653320312,31.061203002929688,12.007644653320312,31.061203002929688l-36.8067626953125-3.46282958984375Zm24.4317626953125-31.15008544921875l-25.6650390625-17.0072021484375L119.020797660728022,3.231492971983243l-7.345703125,40.284543991088867Zm-63.66162109375-17.0072021484375l-25.6650390625,17.00732421875L15.002728393455072,3.231492971983243s33.010741233825684,23.27734375,33.010745048522949,23.277341842651367Zm-26.03173828125,20.55908203125l24.798828125,27.59814453125-36.80712890625,3.462890625,12.00830078125-31.06103515625Z"/>' +
  '<g>' +
  '<path d="m16.564214637656733,140.074157690611173c0-1.37109375-1.294921875-2.056640625-3.884765625-2.056640625H1.007574012656733c-1.381320953369141.134613037109375-1.305009841918945-2.048751831054688.00002658367157-1.916000366210938-.00002658367157-.000015258789062,11.30270779132843-.000015258789062,11.30270779132843-.000015258789062,4.40625,0,6.609375,1.37109375,6.609375,4.11328125v1.72265625c0,2.53125-2.02734375,3.796875-6.08203125,3.796875h-6.08203125l10.3359375,4.4296875c.968759536743164.397659301757812.469377517700195,2.01605224609375-.492195129394531,2.00390625-.128898620605469,0-.263664245605469-.03515625-.404289245605469-.10546875l-13.201171875-6.08203125c-.19921875-.08203125-.3515625-.2109375-.45703125-.38671875-.472833395004272-.776580810546875.178740262985229-1.79754638671875,1.125006914138794-1.740203857421875-.000006914138794-.000030517578125,9.404289960861206-.000030517578125,9.404289960861206-.000030517578125,2.33203125,0,3.498046875-.568359375,3.498046875-1.705078125v-2.07421875Z"/>' +
  '<path d="m25.493902137656733,148.124938940611173c0,1.359375,1.294921875,2.0390625,3.884765625,2.0390625h10.142580032348633c1.147193908691406-.132766723632812,1.162155151367188,2.04803466796875-.000026702880859,1.916000366210938.000026702880859.000015258789062-10.230442047119141.000015258789062-10.230442047119141.000015258789062-4.13671875,0-6.205078125-1.283203125-6.205078125-3.849609375v-8.173828125c-.037130355834961-4.100662231445312,5.075309753417969-4.044204711914062,9.210979461669922-3.954971313476562,1.085380554199219-.1339111328125,1.129482269287109,2.046600341796875-.000068664550781,1.9158935546875-2.722555160522461-.064056396484375-6.911613464355469-.04498291015625-6.802648544311523,2.039169311523438-.000059127807617-.000091552734375-.000059127807617,8.068267822265625-.00006103515625,8.068267822265625Zm14.027345657348633-4.921875c1.092342376708984-.133041381835938,1.122611999511719,2.047027587890625-.000026702880859,1.916000366210938.000026702880859.000015258789062-12.076145172119141.000015258789062-12.076145172119141.000015258789062-1.429706573486328.13427734375-1.398128509521484-2.048660278320312.000026702880859-1.916000366210938-.000026702880859-.000015258789062,12.076145172119141-.000015258789062,12.076145172119141-.000015258789062Z"/>' +
  '<path d="m46.2185096053081,151.183532690611173c.146076202392578,1.294357299804688-2.552799224853516,1.310470581054688-2.408191680908203-.000015258789062-.000011444091797.000015258789062-.000011444091797-14.203109741210938-.000011444091797-14.203109741210938-.149284362792969-1.288238525390625,2.550647735595703-1.363739013671875,2.408195495605469.000015258789062.000007629394531-.000015258789062.000007629394531,14.203109741210938.000007629394531,14.203109741210938Z"/>' +
  '<path d="m50.6657752303081,140.390563940611173c0-2.9296875,2.619140625-4.39453125,7.857421875-4.39453125,4.700641632080078-.058486938476562,11.052806854248047-.348236083984375,11.021442413330078,4.394638061523438.000045776367188-.000106811523438.000045776367188,10.687393188476562.000045776367188,10.687393188476562.143348693847656,1.340301513671875-2.554557800292969,1.311859130859375-2.408195495605469-.000015258789062-.000007629394531.000015258789062-.000007629394531-10.494125366210938-.000007629394531-10.494125366210938.101333618164062-3.498733520507812-6.219921112060547-2.540359497070312-9.006389617919922-2.671875-3.405719757080078,0-5.108844757080078.884765625-5.108844757080078,2.654296875v10.51171875c0,.65625-.404296875.984375-1.212890625.984375-.76171875,0-1.142578125-.328125-1.142578125-.984375,0,0,0-10.6875-.000003814697266-10.6875Z"/>' +
  '<path d="m76.558357170005365,148.124938940611173c0,1.359375,1.294921875,2.0390625,3.884765625,2.0390625h10.142578125c1.147193908691406-.132766723632812,1.162155151367188,2.04803466796875-.000030517578125,1.916000366210938.000030517578125.000015258789062-10.230438232421875.000015258789062-10.230438232421875.000015258789062-4.13671875,0-6.205078125-1.283203125-6.205078125-3.849609375v-8.173828125c-.037132263183594-4.100662231445312,5.075309753417969-4.044204711914062,9.210975646972656-3.954971313476562,1.085380554199219-.1339111328125,1.129478454589844,2.046600341796875-.000068664550781,1.9158935546875-2.722557067871094-.064056396484375-6.911613464355469-.04498291015625-6.802650451660156,2.039169311523438-.00006103515625-.000091552734375-.00006103515625,8.068267822265625-.000053405761719,8.068267822265625Zm14.02734375-4.921875c1.09234619140625-.133041381835938,1.122611999511719,2.047027587890625-.000030517578125,1.916000366210938.000030517578125.000015258789062-12.076141357421875.000015258789062-12.076141357421875.000015258789062-1.429710388183594.13427734375-1.398124694824219-2.048660278320312.000030517578125-1.916000366210938-.000030517578125-.000015258789062,12.076148986816406-.000015258789062,12.076141357421875-.000015258789062Z"/>' +
  '<path d="m97.195075920005365,151.183532690611173c.139862060546875,1.364120483398438-2.462181091308594,1.33526611328125-2.320304870605469-.000015258789062-.000007629394531.000015258789062-.000007629394531-14.185531616210938-.000007629394531-14.185531616210938-.143058776855469-1.295440673828125,2.458946228027344-1.356521606445312,2.320304870605469.000015258789062.000007629394531-.000015258789062.000007629394531,14.185531616210938.000007629394531,14.185531616210938Zm3.673828125-7.2421875l9.966796875,6.29296875c.851905822753906.479293823242188.378646850585938,1.904647827148438-.544952392578125,1.8984375-.187469482421875,0-.351531982421875-.046875-.492156982421875-.140625l-11.408203125-7.171875c-.28125-.1640625-.421875-.421875-.421875-.7734375.006782531738281-.380233764648438.075469970703125-.701812744140625.421875-.896484375l10.828132629394531-6.99609375c.1640625-.1171875.33984375-.17578125.52734375-.17578125.900260925292969-.00665283203125,1.748184204101562,1.318222045898438.720680236816406,1.86328125.000022888183594,0-9.597633361816406,6.099609375-9.597640991210938,6.099609375Z"/>' +
  '<path d="m117.585700920005365,148.124938940611173c0,1.359375,1.294921875,2.0390625,3.884765625,2.0390625h10.142570495605469c1.147186279296875-.132766723632812,1.162155151367188,2.04803466796875-.000030517578125,1.916000366210938.000030517578125.000015258789062-10.230438232421875.000015258789062-10.230438232421875.000015258789062-4.13671875,0-6.205078125-1.283203125-6.205078125-3.849609375v-8.173828125c-.037132263183594-4.100662231445312,5.075309753417969-4.044204711914062,9.210975646972656-3.954971313476562,1.085380554199219-.1339111328125,1.129478454589844,2.046600341796875-.000068664550781,1.9158935546875-2.722557067871094-.064056396484375-6.911613464355469-.04498291015625-6.802650451660156,2.039169311523438-.00006103515625-.000091552734375-.00006103515625,8.068267822265625-.00006103515625,8.068267822265625h.000015258789062Zm14.027336120605469-4.921875c1.09234619140625-.133041381835938,1.122604370117188,2.047027587890625-.000030517578125,1.916000366210938.000030517578125.000015258789062-12.076141357421875.000015258789062-12.076141357421875.000015258789062-1.429710388183594.13427734375-1.398124694824219-2.048660278320312.000030517578125-1.916000366210938-.000030517578125-.000015258789062,12.076141357421875-.000015258789062,12.076141357421875-.000015258789062Z"/>' +
  '</g></g></svg>';
const SHIP_ASPECT = 132.479 / 152.196;
const shipImg = new Image();
let shipImgReady = false;
shipImg.onload = () => { shipImgReady = true; };
shipImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SHIP_SVG);

// ---------- Player --------------------------------------------------------

const Player = {
  x: VIEW_W / 2, y: VIEW_H - 140,
  w: 56, h: 36,
  speed: 520,
  alive: true,
  cooldown: 0,
  baseFireRate: 0.22,
  invuln: 0,
  lives: 3,
  bombs: 2,
  thrust: 0,
  hitFlash: 0,
  rapidT: 0, shieldT: 0, tripleT: 0, pierceT: 0,

  reset() {
    this.x = VIEW_W / 2;
    this.y = VIEW_H - 140;
    this.alive = true;
    this.cooldown = 0;
    this.invuln = 2;
    this.lives = 3;
    this.bombs = 2;
    this.rapidT = this.shieldT = this.tripleT = this.pierceT = 0;
    this.hitFlash = 0;
    input.bombQueued = false;
  },

  update(dt) {
    if (!this.alive) return;

    let dir = 0;
    if (input.left) dir -= 1;
    if (input.right) dir += 1;
    if (input.touchDir) dir = input.touchDir;

    this.x += dir * this.speed * dt;
    this.x = clamp(this.x, MARGIN + this.w / 2, VIEW_W - MARGIN - this.w / 2);

    this.cooldown = Math.max(0, this.cooldown - dt);
    if (input.fire && this.cooldown === 0) this.shoot();
    if (input.bombQueued) { input.bombQueued = false; this.tryBomb(); }

    this.invuln = Math.max(0, this.invuln - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.thrust = lerp(this.thrust, dir !== 0 ? 1 : 0.3, Math.min(1, dt * 10));

    this.rapidT = Math.max(0, this.rapidT - dt);
    this.shieldT = Math.max(0, this.shieldT - dt);
    this.tripleT = Math.max(0, this.tripleT - dt);
    this.pierceT = Math.max(0, this.pierceT - dt);

    // Engine particles
    if (Math.random() < 0.7) {
      particles.push({
        x: this.x + (Math.random() - 0.5) * 10,
        y: this.y + this.h / 2 + 4,
        vx: (Math.random() - 0.5) * 30,
        vy: 120 + Math.random() * 100,
        life: 0.35, max: 0.35,
        color: this.shieldT > 0 ? COLORS.cyan : COLORS.pink,
        size: 2 + Math.random() * 2,
        drag: 3, gravity: 0,
      });
    }
  },

  shoot() {
    const rate = this.rapidT > 0 ? 0.09 : this.baseFireRate;
    this.cooldown = rate;
    const pierce = this.pierceT > 0;
    const baseColor = pierce ? COLORS.purple : COLORS.cyan;

    if (this.tripleT > 0) {
      bullets.push(makeBullet(this.x, this.y - 18, 0, -820, baseColor, true, pierce));
      bullets.push(makeBullet(this.x - 12, this.y - 8, -160, -780, baseColor, true, pierce));
      bullets.push(makeBullet(this.x + 12, this.y - 8, 160, -780, baseColor, true, pierce));
    } else {
      bullets.push(makeBullet(this.x, this.y - 18, 0, -880, baseColor, true, pierce));
    }
    Audio.shoot();
  },

  tryBomb() {
    if (this.bombs <= 0) return;
    if (Game.state !== "playing") return;
    this.bombs--;
    Audio.bomb();
    Game.shake(28, 0.6);
    // Nuke all regular enemies + enemy bullets; a boss only loses a chunk of HP.
    // Iterate over a copy: killing removes entries from `enemies`.
    for (const e of [...enemies]) {
      if (e.isBoss) damageEnemy(e, Math.ceil(e.maxHp * BOMB_BOSS_DAMAGE), e);
      else killEnemy(e, true);
    }
    for (let i = bullets.length - 1; i >= 0; i--) {
      if (!bullets[i].friendly) bullets.splice(i, 1);
    }
    emitParticles(this.x, this.y, { count: 60, color: COLORS.yellow, speed: 600, life: 0.9, size: 5 });
    emitParticles(this.x, this.y, { count: 40, color: COLORS.red, speed: 420, life: 1.1, size: 6 });
    Game.updateHUD();
  },

  hit() {
    if (this.invuln > 0 || !this.alive) return;
    if (this.shieldT > 0) {
      this.shieldT = 0;
      this.invuln = 1;
      Audio.shield();
      emitParticles(this.x, this.y, { count: 28, color: COLORS.cyan, speed: 340, life: 0.7, size: 4 });
      Game.shake(10, 0.25);
      return;
    }
    this.lives--;
    Audio.hit();
    Game.shake(18, 0.5);
    this.invuln = 2;
    this.hitFlash = 0.5;
    Game.combo = 0;
    Game.updateHUD();
    emitParticles(this.x, this.y, { count: 30, color: COLORS.red, speed: 420, life: 0.8, size: 4 });
    if (this.lives <= 0) {
      this.alive = false;
      Audio.death();
      emitParticles(this.x, this.y, { count: 80, color: COLORS.pink, speed: 520, life: 1.2, size: 5 });
      emitParticles(this.x, this.y, { count: 40, color: COLORS.cyan, speed: 380, life: 1.4, size: 4 });
      Game.shake(40, 0.9);
      setTimeout(() => Game.gameOver(), 1200);
    }
  },

  draw() {
    if (!this.alive) return;
    const blink = this.invuln > 0 && Math.floor(this.invuln * 16) % 2 === 0;
    if (blink) return;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Glow base
    const glowColor = this.shieldT > 0 ? COLORS.cyan : COLORS.pink;
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 24;

    // Ship: Reineke-Technik logo. Natural SVG orientation has shield tip at
    // -y, which matches the player's "up" in-game.
    if (shipImgReady) {
      const h = this.h * 1.75;
      const w = h * SHIP_ASPECT;
      ctx.drawImage(shipImg, -w / 2, -h / 2, w, h);
    } else {
      // fallback triangle while SVG loads
      ctx.fillStyle = "#0c0424";
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -this.h / 2);
      ctx.lineTo(this.w / 2, this.h / 2 - 4);
      ctx.lineTo(this.w / 2 - 8, this.h / 2);
      ctx.lineTo(10, this.h / 2 - 6);
      ctx.lineTo(-10, this.h / 2 - 6);
      ctx.lineTo(-this.w / 2 + 8, this.h / 2);
      ctx.lineTo(-this.w / 2, this.h / 2 - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // Shield bubble
    if (this.shieldT > 0) {
      ctx.shadowColor = COLORS.cyan;
      ctx.shadowBlur = 24;
      ctx.strokeStyle = `rgba(110,247,255,${0.4 + Math.sin(now() * 0.01) * 0.15})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();

    // Hit flash overlay
    if (this.hitFlash > 0) {
      ctx.save();
      ctx.globalAlpha = this.hitFlash * 0.5;
      ctx.fillStyle = COLORS.red;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.restore();
    }
  },
};

// ---------- Bullets -------------------------------------------------------

const bullets = [];

function makeBullet(x, y, vx, vy, color, friendly, pierce = false) {
  return { x, y, vx, vy, color, friendly, pierce, w: friendly ? 4 : 6, h: friendly ? 14 : 12, life: 3, dead: false };
}

function updateBullets(dt) {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= dt;
    if (b.dead || b.life <= 0 ||
        b.y < -40 || b.y > VIEW_H + 40 ||
        b.x < -40 || b.x > VIEW_W + 40) {
      bullets.splice(i, 1);
    }
  }
}

function drawBullets() {
  ctx.save();
  for (const b of bullets) {
    ctx.shadowColor = b.color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = b.color;
    if (b.friendly) {
      ctx.fillRect(b.x - 1.5, b.y - 10, 3, 20);
      ctx.globalAlpha = 0.5;
      ctx.fillRect(b.x - 3, b.y - 10, 6, 20);
      ctx.globalAlpha = 1;
    } else {
      // Zig energy bolt
      const t = now() * 0.02;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(b.x - 3, b.y - 8);
      ctx.lineTo(b.x + Math.sin(t) * 2, b.y - 2);
      ctx.lineTo(b.x - 3, b.y + 4);
      ctx.lineTo(b.x + 3, b.y + 10);
      ctx.lineWidth = 2;
      ctx.strokeStyle = b.color;
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ---------- Enemies -------------------------------------------------------

const enemies = [];
const enemyBullets = bullets; // unified

const ENEMY_TYPES = {
  grunt:   { w: 40, h: 32, hp: 1, score: 10,  color: COLORS.pink,   shape: "crab" },
  scout:   { w: 44, h: 28, hp: 1, score: 15,  color: COLORS.purple, shape: "squid" },
  elite:   { w: 46, h: 34, hp: 2, score: 25,  color: COLORS.cyan,   shape: "octo" },
  runner:  { w: 34, h: 26, hp: 1, score: 40,  color: COLORS.yellow, shape: "dart" },
};

const BOSS_EVERY = 3;          // every third wave is a boss level
const BOSS_ENTRY_T = 1.6;      // seconds the boss takes to fly in
const BOMB_BOSS_DAMAGE = 0.2;  // share of max HP one bomb removes

// Bosses appear in this order and then repeat with more HP.
const BOSSES = [
  { name: "MOTHERSHIP",  shape: "mothership",  color: COLORS.red,    w: 180, h: 80,  baseY: 300, sway: 0.8, bob: 30, pause: [0.7, 1.1], attack: attackSpread },
  { name: "HIVE QUEEN",  shape: "queen",       color: COLORS.purple, w: 160, h: 100, baseY: 330, sway: 0.6, bob: 60, pause: [1.2, 1.5], attack: attackRing },
  { name: "DREADNOUGHT", shape: "dreadnought", color: COLORS.yellow, w: 220, h: 70,  baseY: 290, sway: 1.1, bob: 12, pause: [1.9, 2.2], attack: attackCurtain },
];

const Formation = {
  x: 0, y: 0,
  dir: 1,
  speed: 30,
  dropY: 28,
  shootRate: 1.1,
  shootT: 0,
  leftBound: 0,
  rightBound: VIEW_W,
};

function spawnWave(n) {
  enemies.length = 0;
  Formation.dir = 1;
  Formation.shootT = 0.8;

  if (n % BOSS_EVERY === 0) {
    const def = BOSSES[(n / BOSS_EVERY - 1) % BOSSES.length];
    const hp = 40 + n * 8;
    enemies.push({
      ...def,
      x: VIEW_W / 2, y: -def.h,
      hp, maxHp: hp,
      type: "boss",
      isBoss: true,
      score: 500 + n * 50,
      phase: 0,
      t: 0,
      reload: 0,
      volley: 0,
      enraged: false,
    });
    return;
  }

  const cols = clamp(8 + Math.floor(n / 2), 8, 12);
  const rows = clamp(4 + Math.floor(n / 3), 4, 6);
  const sx = 68, sy = 58;
  const startX = (VIEW_W - (cols - 1) * sx) / 2;
  const startY = 140;

  for (let r = 0; r < rows; r++) {
    let typeKey;
    if (r === 0) typeKey = "elite";
    else if (r === 1) typeKey = "scout";
    else typeKey = "grunt";
    // occasional runner
    for (let c = 0; c < cols; c++) {
      const useRunner = r >= rows - 2 && Math.random() < 0.08 + n * 0.01;
      const key = useRunner ? "runner" : typeKey;
      const t = ENEMY_TYPES[key];
      enemies.push({
        x: startX + c * sx, y: startY + r * sy,
        ox: startX + c * sx, oy: startY + r * sy, // origin for wobble
        w: t.w, h: t.h,
        hp: t.hp, maxHp: t.hp,
        type: key, score: t.score,
        color: t.color,
        shape: t.shape,
        phase: Math.random() * Math.PI * 2,
        wobble: 0,
        t: 0,
      });
    }
  }

  Formation.speed = 24 + n * 4;
  Formation.shootRate = Math.max(0.35, 1.2 - n * 0.08);
}

function enemyShoot(e) {
  const vx = 0, vy = 380 + Math.random() * 80;
  bullets.push(makeBullet(e.x, e.y + e.h / 2 + 6, vx, vy, COLORS.red, false));
  Audio.enemyShoot();
}

// ---------- Bosses --------------------------------------------------------

function bossBullet(x, y, vx, vy, color) {
  const b = makeBullet(x, y, vx, vy, color, false);
  b.life = 10; // slow boss shots must still reach the player
  bullets.push(b);
}

function aimedShot(e) {
  if (!Player.alive) return;
  const dx = Player.x - e.x;
  const dy = Player.y - e.y;
  const m = Math.hypot(dx, dy) || 1;
  bossBullet(e.x, e.y + e.h / 2, (dx / m) * 300, (dy / m) * 300, COLORS.yellow);
}

// Mothership: fan of shots plus an occasional aimed one.
function attackSpread(e) {
  const half = e.enraged ? 2 : 1;
  for (let i = -half; i <= half; i++) {
    const a = Math.PI / 2 + 0.25 * i;
    bossBullet(e.x + i * 40, e.y + e.h / 2, Math.cos(a) * 280, Math.sin(a) * 280 + 160, COLORS.red);
  }
  if (Math.random() < 0.6) aimedShot(e);
}

// Hive Queen: half ring, shifted on every other volley.
function attackRing(e) {
  const count = e.enraged ? 12 : 9;
  const step = (Math.PI * 0.8) / (count - 1);
  const shift = e.volley % 2 ? step / 2 : 0;
  for (let i = 0; i < count; i++) {
    const a = Math.PI * 0.1 + i * step + shift;
    bossBullet(e.x, e.y + e.h / 4, Math.cos(a) * 230, Math.sin(a) * 230, COLORS.pink);
  }
}

// Dreadnought: a wall of shots with one gap to slip through.
function attackCurtain(e) {
  const gap = e.enraged ? 150 : 190;
  const gapX = clamp(Player.x + rand(-220, 220), MARGIN + gap / 2, VIEW_W - MARGIN - gap / 2);
  for (let x = MARGIN + 10; x <= VIEW_W - MARGIN - 10; x += 52) {
    if (Math.abs(x - gapX) < gap / 2) continue;
    bossBullet(x, e.y + e.h / 2, 0, 250, COLORS.yellow);
  }
  if (e.enraged) aimedShot(e);
}

function updateBoss(boss, dt) {
  boss.t += dt;
  const moveT = boss.t - BOSS_ENTRY_T;
  if (moveT < 0) {
    const eased = 1 - Math.pow(1 - boss.t / BOSS_ENTRY_T, 3);
    boss.y = lerp(-boss.h, boss.baseY, eased);
    return;
  }

  const range = VIEW_W / 2 - MARGIN - boss.w / 2;
  boss.x = VIEW_W / 2 + Math.sin(moveT * boss.sway) * range;
  boss.y = boss.baseY + Math.sin(moveT * 1.2) * boss.bob;

  if (!boss.enraged && boss.hp <= boss.maxHp / 2) {
    boss.enraged = true;
    emitScorePopup(boss.x, boss.y + boss.h, "ENRAGED!", COLORS.red);
    Game.shake(20, 0.5);
    Audio.boom();
  }

  boss.reload -= dt;
  if (boss.reload <= 0) {
    boss.reload = rand(...boss.pause) * (boss.enraged ? 0.7 : 1);
    boss.attack(boss);
    boss.volley++;
    Audio.enemyShoot();
  }
}

function updateEnemies(dt) {
  if (enemies.length === 0) return;

  let drop = false;
  let minX = Infinity, maxX = -Infinity;

  const boss = enemies.find((e) => e.isBoss);

  if (!boss) {
    // Compute aggregate bounds & apply horizontal drift
    const dx = Formation.speed * Formation.dir * dt;
    for (const e of enemies) {
      e.t += dt;
      e.x += dx;
      // subtle vertical wobble
      const w = Math.sin(e.t * 2 + e.phase) * 3;
      e.y = e.oy + w;
      if (e.x - e.w / 2 < MARGIN) { drop = true; }
      if (e.x + e.w / 2 > VIEW_W - MARGIN) { drop = true; }
      minX = Math.min(minX, e.x);
      maxX = Math.max(maxX, e.x);
    }
    if (drop) {
      Formation.dir *= -1;
      for (const e of enemies) {
        e.oy += Formation.dropY;
        e.y += Formation.dropY;
        // sway faster when dropping
      }
      Formation.speed += 4;
    }

    // Shooting: bottom-most enemy per column gets a chance
    Formation.shootT -= dt;
    if (Formation.shootT <= 0) {
      Formation.shootT = Formation.shootRate * (0.5 + Math.random());
      const bottomByCol = new Map();
      for (const e of enemies) {
        const k = Math.round(e.ox / 10);
        const prev = bottomByCol.get(k);
        if (!prev || e.y > prev.y) bottomByCol.set(k, e);
      }
      const candidates = [...bottomByCol.values()];
      const n = Math.min(candidates.length, 1 + Math.floor(Game.wave / 3));
      for (let i = 0; i < n; i++) {
        const e = candidates[randInt(0, candidates.length - 1)];
        if (e) enemyShoot(e);
      }
    }
  } else {
    updateBoss(boss, dt);
  }

  // Check if enemies reached player
  for (const e of [...enemies]) {
    if (e.y + e.h / 2 > Player.y - 24 && Player.alive && !e.isBoss) {
      Player.hit();
      killEnemy(e, false);
    }
  }
}

function drawEnemy(e) {
  const x = e.x, y = e.y;
  const pulse = 0.85 + Math.sin(e.t * 4 + e.phase) * 0.15;
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = e.color;
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#0a0420";
  ctx.strokeStyle = e.color;
  ctx.lineWidth = 2;

  switch (e.shape) {
    case "crab": drawCrab(e, pulse); break;
    case "squid": drawSquid(e, pulse); break;
    case "octo": drawOcto(e, pulse); break;
    case "dart": drawDart(e, pulse); break;
    case "mothership": drawMothership(e); break;
    case "queen": drawQueen(e); break;
    case "dreadnought": drawDreadnought(e); break;
  }

  ctx.restore();

  // Boss HP bar
  if (e.isBoss) {
    const barW = 360, barH = 10;
    // Low enough to stay clear of the HUD and the powerup tray.
    const bx = VIEW_W / 2 - barW / 2, by = 190;
    ctx.save();
    ctx.font = "700 18px 'Orbitron', 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = e.color;
    ctx.shadowColor = e.color;
    ctx.shadowBlur = 10;
    ctx.fillText(e.name, VIEW_W / 2, by - 8);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(bx, by, barW, barH);
    const pct = e.hp / e.maxHp;
    const grad = ctx.createLinearGradient(bx, 0, bx + barW, 0);
    grad.addColorStop(0, COLORS.red);
    grad.addColorStop(1, COLORS.yellow);
    ctx.fillStyle = grad;
    ctx.shadowColor = COLORS.red;
    ctx.shadowBlur = 14;
    ctx.fillRect(bx, by, barW * pct, barH);
    ctx.strokeStyle = "rgba(255,92,122,0.5)";
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, barW, barH);
    ctx.restore();
  }
}

function drawCrab(e, pulse) {
  const w = e.w, h = e.h;
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.lineTo(-w / 2 + 8, -h / 2);
  ctx.lineTo(w / 2 - 8, -h / 2);
  ctx.lineTo(w / 2, 0);
  ctx.lineTo(w / 2 - 4, h / 2 - 4);
  ctx.lineTo(w / 2 - 14, h / 2 - 8);
  ctx.lineTo(w / 2 - 18, h / 2);
  ctx.lineTo(-w / 2 + 18, h / 2);
  ctx.lineTo(-w / 2 + 14, h / 2 - 8);
  ctx.lineTo(-w / 2 + 4, h / 2 - 4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  // eyes
  ctx.shadowBlur = 0;
  ctx.fillStyle = COLORS.white;
  const off = Math.sin(e.t * 5) * 1.2;
  ctx.fillRect(-8 + off, -6, 4, 4);
  ctx.fillRect(4 + off, -6, 4, 4);
}

function drawSquid(e, pulse) {
  const w = e.w, h = e.h;
  ctx.beginPath();
  ctx.moveTo(0, -h / 2);
  ctx.lineTo(w / 2, -h / 4);
  ctx.lineTo(w / 2 - 4, h / 4);
  ctx.lineTo(w / 4, h / 2);
  ctx.lineTo(0, h / 3);
  ctx.lineTo(-w / 4, h / 2);
  ctx.lineTo(-w / 2 + 4, h / 4);
  ctx.lineTo(-w / 2, -h / 4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = COLORS.yellow;
  ctx.beginPath();
  ctx.arc(-6, -2, 2.2 * pulse, 0, Math.PI * 2);
  ctx.arc(6, -2, 2.2 * pulse, 0, Math.PI * 2);
  ctx.fill();
}

function drawOcto(e, pulse) {
  const w = e.w, h = e.h;
  // round top with tentacles
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.quadraticCurveTo(-w / 2, -h / 2, 0, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, 0);
  ctx.lineTo(w / 2 - 4, 6);
  ctx.lineTo(w / 3, h / 2);
  ctx.lineTo(w / 6, 8);
  ctx.lineTo(0, h / 2);
  ctx.lineTo(-w / 6, 8);
  ctx.lineTo(-w / 3, h / 2);
  ctx.lineTo(-w / 2 + 4, 6);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(-8, -6, 4, 4);
  ctx.fillRect(4, -6, 4, 4);
  ctx.fillStyle = e.color;
  ctx.fillRect(-7, -5, 2, 2);
  ctx.fillRect(5, -5, 2, 2);
}

function drawDart(e, pulse) {
  const w = e.w, h = e.h;
  ctx.beginPath();
  ctx.moveTo(0, -h / 2);
  ctx.lineTo(w / 2, h / 4);
  ctx.lineTo(0, h / 6);
  ctx.lineTo(-w / 2, h / 4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = COLORS.pink;
  ctx.beginPath();
  ctx.arc(0, -2, 2.6 * pulse, 0, Math.PI * 2);
  ctx.fill();
}

function drawQueen(e) {
  const w = e.w, h = e.h;
  const flap = Math.sin(e.t * 9) * 8;
  // wings
  ctx.beginPath();
  ctx.moveTo(-w / 6, -h / 8);
  ctx.lineTo(-w / 2, -h / 2 + flap);
  ctx.lineTo(-w / 2 + 12, h / 8 + flap / 2);
  ctx.closePath();
  ctx.moveTo(w / 6, -h / 8);
  ctx.lineTo(w / 2, -h / 2 + flap);
  ctx.lineTo(w / 2 - 12, h / 8 + flap / 2);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  // body
  ctx.beginPath();
  ctx.ellipse(0, 0, w / 5, h / 2 - 6, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  // mandibles
  ctx.beginPath();
  ctx.moveTo(-14, h / 2 - 10);
  ctx.quadraticCurveTo(-34, h / 2 + 8, -8, h / 2 + 12);
  ctx.moveTo(14, h / 2 - 10);
  ctx.quadraticCurveTo(34, h / 2 + 8, 8, h / 2 + 12);
  ctx.stroke();
  // eyes
  ctx.fillStyle = e.enraged ? COLORS.red : COLORS.yellow;
  ctx.shadowColor = ctx.fillStyle;
  ctx.beginPath();
  ctx.arc(-10, 12, 5, 0, Math.PI * 2);
  ctx.moveTo(15, 12);
  ctx.arc(10, 12, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawDreadnought(e) {
  const w = e.w, h = e.h;
  // hull
  ctx.beginPath();
  ctx.moveTo(-w / 2, -h / 4);
  ctx.lineTo(-w / 3, -h / 2);
  ctx.lineTo(w / 3, -h / 2);
  ctx.lineTo(w / 2, -h / 4);
  ctx.lineTo(w / 2 - 16, h / 4);
  ctx.lineTo(w / 5, h / 4);
  ctx.lineTo(0, h / 2);
  ctx.lineTo(-w / 5, h / 4);
  ctx.lineTo(-w / 2 + 16, h / 4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  // turrets
  ctx.beginPath();
  for (const tx of [-w / 3, -w / 5, w / 5, w / 3]) ctx.rect(tx - 6, h / 4, 12, 12);
  ctx.fill(); ctx.stroke();
  // bridge
  ctx.fillStyle = e.enraged ? COLORS.red : COLORS.cyan;
  ctx.shadowColor = ctx.fillStyle;
  ctx.fillRect(-30, -h / 4, 60, 8);
}

function drawMothership(e) {
  const w = e.w, h = e.h;
  const t = e.t;
  // outer hull
  ctx.shadowBlur = 30;
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 4, -h / 2);
  ctx.lineTo(w / 4, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, 0);
  ctx.lineTo(w / 2 - 10, h / 3);
  ctx.lineTo(w / 3, h / 2);
  ctx.lineTo(0, h / 3);
  ctx.lineTo(-w / 3, h / 2);
  ctx.lineTo(-w / 2 + 10, h / 3);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // core
  ctx.shadowColor = e.enraged ? COLORS.red : COLORS.yellow;
  ctx.shadowBlur = 26;
  ctx.fillStyle = e.enraged ? COLORS.red : COLORS.yellow;
  const pulse = 0.8 + Math.sin(t * 6) * 0.2;
  ctx.beginPath();
  ctx.arc(0, 0, 14 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.white;
  ctx.beginPath();
  ctx.arc(0, 0, 6 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // lights
  ctx.shadowColor = COLORS.pink;
  ctx.shadowBlur = 16;
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    ctx.fillStyle = Math.sin(t * 8 + i) > 0 ? COLORS.pink : COLORS.cyan;
    ctx.fillRect(i * 20 - 2, -h / 2 + 8, 4, 4);
  }
}

// ---------- Barriers ------------------------------------------------------

const barriers = []; // blocky destructible

function spawnBarriers() {
  barriers.length = 0;
  const count = 4;
  const gap = VIEW_W / (count + 1);
  const by = VIEW_H - 260;
  for (let i = 0; i < count; i++) {
    const bx = gap * (i + 1);
    barriers.push(makeBarrier(bx, by));
  }
}

function makeBarrier(cx, cy) {
  // 10x6 grid of cells, with the bottom-middle notched out
  const cell = 7;
  const cols = 12, rows = 7;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isNotch = r >= 4 && c >= 4 && c <= 7;
      if (isNotch) continue;
      cells.push({
        x: cx + (c - cols / 2 + 0.5) * cell,
        y: cy + (r - rows / 2 + 0.5) * cell,
        size: cell,
        hp: 2,
      });
    }
  }
  return { cx, cy, cells };
}

function drawBarriers() {
  for (const b of barriers) {
    ctx.save();
    for (const c of b.cells) {
      const alpha = c.hp === 2 ? 1 : 0.6;
      ctx.globalAlpha = alpha;
      ctx.shadowColor = COLORS.green;
      ctx.shadowBlur = 8;
      ctx.fillStyle = c.hp === 2 ? "#2fb57a" : "#1a7a51";
      ctx.fillRect(c.x - c.size / 2, c.y - c.size / 2, c.size - 1, c.size - 1);
    }
    ctx.restore();
  }
}

function hitBarrier(bullet) {
  for (const b of barriers) {
    for (let i = b.cells.length - 1; i >= 0; i--) {
      const c = b.cells[i];
      if (Math.abs(bullet.x - c.x) < c.size / 2 + 2 && Math.abs(bullet.y - c.y) < c.size / 2 + 6) {
        c.hp -= 1;
        if (c.hp <= 0) {
          b.cells.splice(i, 1);
          emitParticles(c.x, c.y, { count: 4, color: COLORS.green, speed: 120, life: 0.4, size: 2 });
        }
        return true;
      }
    }
  }
  return false;
}

// ---------- Powerups ------------------------------------------------------

const powerups = [];

const POWERUP_TYPES = [
  { key: "rapid",  color: COLORS.pink,   label: "RAPID",  dur: 8 },
  { key: "triple", color: COLORS.green,  label: "TRIPLE", dur: 8 },
  { key: "shield", color: COLORS.cyan,   label: "SHIELD", dur: 10 },
  { key: "pierce", color: COLORS.purple, label: "PIERCE", dur: 8 },
  { key: "bomb",   color: COLORS.yellow, label: "+BOMB",  dur: 0 },
  { key: "life",   color: COLORS.red,    label: "1UP",    dur: 0 },
];

function spawnPowerup(x, y, forceType = null) {
  const type = forceType ?? POWERUP_TYPES[randInt(0, POWERUP_TYPES.length - 1)];
  powerups.push({
    x, y, vy: 90, vx: Math.sin(now() * 0.001) * 30,
    type, t: 0, w: 28, h: 28,
  });
}

function updatePowerups(dt) {
  for (let i = powerups.length - 1; i >= 0; i--) {
    const p = powerups[i];
    p.t += dt;
    p.y += p.vy * dt;
    p.x += Math.sin(p.t * 2) * 40 * dt;
    if (p.y > VIEW_H + 30) { powerups.splice(i, 1); continue; }
    if (Player.alive && aabb(p, Player)) {
      applyPowerup(p.type);
      powerups.splice(i, 1);
      Audio.pow();
      emitParticles(p.x, p.y, { count: 24, color: p.type.color, speed: 300, life: 0.7, size: 3 });
    }
  }
}

function applyPowerup(type) {
  switch (type.key) {
    case "rapid": Player.rapidT = type.dur; break;
    case "triple": Player.tripleT = type.dur; break;
    case "shield": Player.shieldT = type.dur; break;
    case "pierce": Player.pierceT = type.dur; break;
    case "bomb": Player.bombs = Math.min(5, Player.bombs + 1); break;
    case "life": Player.lives = Math.min(5, Player.lives + 1); break;
  }
  emitScorePopup(Player.x, Player.y - 30, type.label, type.color);
  Game.updateHUD();
}

function drawPowerups() {
  ctx.save();
  for (const p of powerups) {
    const pulse = 0.8 + Math.sin(p.t * 6) * 0.2;
    ctx.shadowColor = p.type.color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#0a0420";
    ctx.strokeStyle = p.type.color;
    ctx.lineWidth = 2;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.t * 2);
    ctx.beginPath();
    const r = 12 * pulse;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rr = i % 2 === 0 ? r : r * 0.55;
      const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // label beneath
    ctx.shadowBlur = 0;
    ctx.fillStyle = p.type.color;
    ctx.font = "600 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(p.type.label, p.x, p.y + 26);
  }
  ctx.restore();
}

// ---------- Collisions ----------------------------------------------------

function killEnemy(e, silent) {
  const idx = enemies.indexOf(e);
  if (idx === -1) return;
  enemies.splice(idx, 1);
  emitParticles(e.x, e.y, { count: 20, color: e.color, speed: 340, life: 0.8, size: 4 });
  if (e.isBoss) {
    Audio.boom();
    Game.shake(32, 1.0);
    emitParticles(e.x, e.y, { count: 120, color: e.color, speed: 700, life: 1.4, size: 6 });
    emitParticles(e.x, e.y, { count: 80, color: COLORS.yellow, speed: 520, life: 1.6, size: 5 });
    // Flag instead of splice: we may be inside the bullet loop right now.
    for (const b of bullets) if (!b.friendly) b.dead = true;
  } else if (!silent) {
    Audio.hit();
  }
  if (!silent) {
    Game.combo++;
    Game.comboTime = 3;
    const mult = 1 + Math.floor(Game.combo / 5) * 0.5;
    const gained = Math.round(e.score * mult);
    Game.score += gained;
    emitScorePopup(e.x, e.y - 16, `+${gained}`, mult > 1 ? COLORS.yellow : e.color);
    Game.waveKills++;
    const pity = Game.waveDrops === 0 && Game.waveKills >= 8;
    const dropChance = e.isBoss ? 1 : e.type === "runner" ? 0.8 : e.type === "elite" ? 0.35 : 0.2;
    if (pity || Math.random() < dropChance) {
      spawnPowerup(e.x, e.y);
      Game.waveDrops++;
    }
    if (e.isBoss) {
      for (let i = 0; i < 3; i++) spawnPowerup(e.x + rand(-60, 60), e.y + rand(-20, 20));
    }
    Game.updateHUD();
  }
}

function damageEnemy(e, amount, from) {
  e.hp -= amount;
  if (e.hp <= 0) {
    killEnemy(e, false);
    return true;
  } else {
    emitParticles(from.x, from.y, { count: 4, color: e.color, speed: 140, life: 0.3, size: 2 });
    return false;
  }
}

function handleCollisions() {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    if (b.dead) continue;
    if (b.friendly) {
      // vs enemies; a piercing bullet damages each enemy only once
      let hit = false;
      for (const e of [...enemies]) {
        if (b.seen?.has(e) || !aabb(b, e)) continue;
        damageEnemy(e, 1, b);
        hit = true;
        if (!b.pierce) break;
        (b.seen ??= new Set()).add(e);
      }
      if (hit && !b.pierce) { bullets.splice(i, 1); continue; }

      // vs barriers
      if (hitBarrier(b)) { bullets.splice(i, 1); continue; }
    } else {
      // vs player
      if (Player.alive && aabb(b, Player)) {
        Player.hit();
        bullets.splice(i, 1);
        continue;
      }
      if (hitBarrier(b)) { bullets.splice(i, 1); continue; }
    }
  }
}

// ---------- Game State ----------------------------------------------------

const Game = {
  state: "menu", // menu | playing | paused | gameover
  wave: 1,
  score: 0,
  combo: 0,
  comboTime: 0,
  hiscore: 0,
  shakeMag: 0, shakeT: 0, shakeMaxT: 0,
  waveKills: 0, waveDrops: 0,
  waveIntroT: 0,
  flashT: 0,
  waveAnnounce: "",

  init() {
    this.hiscore = parseInt(localStorage.getItem("neon-invaders-hi") || "0", 10) || 0;
    document.getElementById("hiscore").textContent = this.hiscore;
    document.getElementById("overlayHi").textContent = this.hiscore;
  },

  start() {
    Audio.resume();
    this.state = "playing";
    this.wave = 1;
    this.score = 0;
    this.combo = 0;
    Player.reset();
    bullets.length = 0;
    enemies.length = 0;
    particles.length = 0;
    powerups.length = 0;
    spawnBarriers();
    this.startWave();
    this.updateHUD();
    hideOverlay("overlay");
    hideOverlay("gameoverOverlay");
    Audio.click();
  },

  startWave() {
    spawnWave(this.wave);
    this.waveIntroT = 1.6;
    this.waveKills = 0;
    this.waveDrops = 0;
    this.waveAnnounce = this.wave % BOSS_EVERY === 0 ? `BOSS — WAVE ${this.wave}` : `WAVE ${this.wave}`;
    Audio.wave();
  },

  nextWave() {
    this.wave++;
    this.startWave();
    // repair one cell per barrier as a reward
    for (const b of barriers) {
      // light repair: restore hp on any cell
      for (const c of b.cells) {
        if (c.hp < 2 && Math.random() < 0.4) c.hp = 2;
      }
    }
    this.updateHUD();
  },

  togglePause() {
    if (this.state === "playing") {
      this.state = "paused";
      showOverlay("pauseOverlay");
    } else if (this.state === "paused") {
      this.state = "playing";
      hideOverlay("pauseOverlay");
      Audio.resume();
    }
  },

  gameOver() {
    this.state = "gameover";
    const isNew = this.score > this.hiscore;
    if (isNew) {
      this.hiscore = this.score;
      localStorage.setItem("neon-invaders-hi", String(this.hiscore));
    }
    document.getElementById("finalScore").textContent = this.score;
    document.getElementById("newRecord").classList.toggle("hidden", !isNew);
    document.getElementById("hiscore").textContent = this.hiscore;
    document.getElementById("overlayHi").textContent = this.hiscore;
    showOverlay("gameoverOverlay");
  },

  quit() {
    this.state = "menu";
    hideOverlay("pauseOverlay");
    showOverlay("overlay");
    bullets.length = 0;
    enemies.length = 0;
    particles.length = 0;
    powerups.length = 0;
  },

  shake(mag, dur) {
    if (mag > this.shakeMag || this.shakeT <= 0) {
      this.shakeMag = mag;
      this.shakeT = dur;
      this.shakeMaxT = dur;
    }
  },

  updateHUD() {
    document.getElementById("score").textContent = this.score;
    document.getElementById("wave").textContent = this.wave;
    document.getElementById("hiscore").textContent = Math.max(this.hiscore, this.score);
    const hearts = "♥".repeat(Math.max(0, Player.lives)) + "♡".repeat(Math.max(0, 5 - Player.lives));
    document.getElementById("lives").textContent = hearts.slice(0, Math.max(3, Player.lives)) || "—";
    const mult = 1 + Math.floor(this.combo / 5) * 0.5;
    document.getElementById("multiplier").textContent = mult.toFixed(1);
    document.getElementById("comboFill").style.width =
      `${clamp((this.combo % 5) / 5 * 100 + (mult > 1 ? 20 : 0), 0, 100)}%`;

    this.updateTray();
  },

  updateTray() {
    setChip("rapid",  "RAPID",  Player.rapidT / 8);
    setChip("triple", "TRIPLE", Player.tripleT / 8);
    setChip("shield", "SHIELD", Player.shieldT / 10);
    setChip("pierce", "PIERCE", Player.pierceT / 8);
    setChip("bomb", `✦ ×${Player.bombs}`, Player.bombs > 0 ? 1 : 0);
  },
};

const trayChips = new Map();

// Chips stay in the DOM between updates, so their entry animation plays only once.
function setChip(key, label, fraction) {
  let el = trayChips.get(key);
  if (fraction <= 0) {
    if (el) { el.remove(); trayChips.delete(key); }
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.className = `pu-chip ${key}`;
    document.getElementById("powerup-tray").appendChild(el);
    trayChips.set(key, el);
  }
  if (el.textContent !== label) el.textContent = label;
  el.style.setProperty("--pct", `${Math.round(clamp(fraction, 0, 1) * 100)}%`);
}

function showOverlay(id) { document.getElementById(id).classList.add("active"); }
function hideOverlay(id) { document.getElementById(id).classList.remove("active"); }

document.getElementById("startBtn").addEventListener("click", () => Game.start());
document.getElementById("retryBtn").addEventListener("click", () => Game.start());
document.getElementById("resumeBtn").addEventListener("click", () => Game.togglePause());
document.getElementById("quitBtn").addEventListener("click", () => Game.quit());

Game.init();

// ---------- Render --------------------------------------------------------

function applyView() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);
}

function drawWaveIntro() {
  if (Game.waveIntroT <= 0) return;
  const t = Game.waveIntroT;
  const alpha = t > 0.8 ? (1.6 - t) / 0.8 : t / 0.8;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = COLORS.white;
  ctx.shadowColor = COLORS.cyan;
  ctx.shadowBlur = 24;
  ctx.font = "700 56px 'Orbitron', 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(Game.waveAnnounce, VIEW_W / 2, VIEW_H / 2 - 20);
  const boss = enemies.find((e) => e.isBoss);
  if (boss) {
    ctx.fillStyle = boss.color;
    ctx.shadowColor = boss.color;
    ctx.font = "700 34px 'Orbitron', 'Space Grotesk', sans-serif";
    ctx.fillText(boss.name, VIEW_W / 2, VIEW_H / 2 + 34);
  }
  ctx.restore();
}

function drawBackdrop() {
  // clear to deep space bg (filled via CSS; canvas still needs fill)
  ctx.fillStyle = "#06010f";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // horizon glow
  const grd = ctx.createLinearGradient(0, VIEW_H * 0.4, 0, VIEW_H);
  grd.addColorStop(0, "rgba(164,107,255,0.0)");
  grd.addColorStop(0.7, "rgba(255,92,240,0.08)");
  grd.addColorStop(1, "rgba(110,247,255,0.18)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // grid floor
  ctx.save();
  ctx.strokeStyle = "rgba(110,247,255,0.18)";
  ctx.lineWidth = 1;
  const horiz = VIEW_H * 0.72;
  const t = now() * 0.00005;
  const lineCount = 12;
  for (let i = 0; i < lineCount; i++) {
    const tt = ((i / lineCount) + (now() * 0.00018)) % 1;
    const y = horiz + tt * (VIEW_H - horiz);
    ctx.globalAlpha = tt;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
  // vanishing vertical lines
  ctx.globalAlpha = 0.35;
  const vx = VIEW_W / 2;
  for (let i = -10; i <= 10; i++) {
    const span = i * 80;
    ctx.beginPath();
    ctx.moveTo(vx + span, horiz);
    ctx.lineTo(vx + span * 6, VIEW_H);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- Game Loop -----------------------------------------------------

let last = now();
let accumulator = 0;
const FIXED_DT = 1 / 60;

function frame() {
  const t = now();
  let dt = (t - last) / 1000;
  if (dt > 0.1) dt = 0.1; // clamp huge gaps (tab switch)
  last = t;

  readInput();

  if (Game.state === "playing") {
    accumulator += dt;
    while (accumulator >= FIXED_DT) {
      stepLogic(FIXED_DT);
      accumulator -= FIXED_DT;
    }
    Game.updateTray(); // powerup timers run down between HUD events
  } else {
    // Still let cosmetic things breathe (stars, particles)
    updateStars(dt);
    updateParticles(dt);
  }

  render(dt);
  requestAnimationFrame(frame);
}

function stepLogic(dt) {
  updateStars(dt);
  Player.update(dt);
  updateBullets(dt);
  updateEnemies(dt);
  updatePowerups(dt);
  updateParticles(dt);
  handleCollisions();

  // combo decay
  if (Game.comboTime > 0) {
    Game.comboTime -= dt;
    if (Game.comboTime <= 0) { Game.combo = 0; Game.updateHUD(); }
  }

  if (Game.waveIntroT > 0) Game.waveIntroT -= dt;

  if (Game.shakeT > 0) Game.shakeT -= dt;

  // wave clear?
  if (enemies.length === 0 && Player.alive && Game.waveIntroT <= 0) {
    Game.nextWave();
  }
}

function render(dt) {
  applyView();
  // screen shake offset
  if (Game.shakeT > 0) {
    const s = (Game.shakeT / Game.shakeMaxT) * Game.shakeMag;
    ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
  }

  ctx.imageSmoothingEnabled = false;
  drawBackdrop();
  drawStars();
  drawBarriers();
  drawBullets();
  for (const e of enemies) drawEnemy(e);
  drawPowerups();
  Player.draw();
  drawParticles();
  drawWaveIntro();

  // letterbox bars (dark vignette outside logical viewport)
  if (offsetX > 0 || offsetY > 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#06010f";
    if (offsetX > 0) {
      ctx.fillRect(0, 0, offsetX * dpr, canvas.height);
      ctx.fillRect(canvas.width - offsetX * dpr, 0, offsetX * dpr, canvas.height);
    }
    if (offsetY > 0) {
      ctx.fillRect(0, 0, canvas.width, offsetY * dpr);
      ctx.fillRect(0, canvas.height - offsetY * dpr, canvas.width, offsetY * dpr);
    }
  }
}

// Kick off
requestAnimationFrame(frame);

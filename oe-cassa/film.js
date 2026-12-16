// "Sei alla cassa... e la carta viene rifiutata." — mystery-style short: spotlit studio, a gray faceless "persona normale" and the smart one,
// an original 3D wolf in a pinstripe suit. Big word-by-word captions (white + red keywords), props with live screens.
import { THREE, RoundedBoxGeometry, scene, camM, comp, V, M, mesh, canvasTex, rainMesh, coinRain, setCam, FULL, setViews, draw } from './k3d.js';
import { clamp, lerp, eo, back, hash, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { stage, wolf, dummy, screenDev, card, wallet, plastic, capGroups, bigCaps, movimenti, rr, ease } from './wolf.js';
camM.far = 60; camM.near = .03; scene.environmentIntensity = .3;
if (comp.passes[1]) { comp.passes[1].strength = .3; comp.passes[1].threshold = .92; comp.passes[1].radius = .4; }
const ST = stage();
const CODE = 'B2601M2FCQ7OBC';

// ---------- checkout ----------
const CASSA = new THREE.Group(); scene.add(CASSA);
const CX = .62;
mesh(new RoundedBoxGeometry(.62, .86, 2.6, 3, .04), plastic('#3a3e47', { roughness: .6 }), V(CX, .43, -.5), CASSA);
const beltT = canvasTex(64, 512); { const g = beltT.g; g.fillStyle = '#121214'; g.fillRect(0, 0, 64, 512); g.fillStyle = '#1e1e22'; for (let y = 0; y < 512; y += 32) g.fillRect(0, y, 64, 6); beltT.tx.wrapS = beltT.tx.wrapT = THREE.RepeatWrapping; beltT.tx.repeat.set(1, 4); }
const belt = mesh(new THREE.PlaneGeometry(.5, 2.4), M('#ffffff', { map: beltT.tx, roughness: .7 }), V(CX, .865, -.55), CASSA, false); belt.rotation.x = -Math.PI / 2;
mesh(new THREE.BoxGeometry(.04, .06, 2.5), plastic('#c9ccd2', { metalness: .6 }), V(CX - .29, .89, -.5), CASSA); mesh(new THREE.BoxGeometry(.04, .06, 2.5), plastic('#c9ccd2', { metalness: .6 }), V(CX + .29, .89, -.5), CASSA);
mesh(new THREE.CylinderGeometry(.02, .02, .28, 10), plastic('#2a2a2e'), V(CX, 1.0, .72), CASSA);
const POS = screenDev(.3, .44, .07, '#202329', 384); POS.g.position.set(CX - .02, 1.3, .74); POS.g.rotation.set(-.12, -.35, 0); CASSA.add(POS.g);
const ITEMS = []; const itemM = (c) => plastic(c, { roughness: .45 });
function boxItem(w, h, d, c, label) { const T = canvasTex(128, 192), g = T.g; g.fillStyle = c; g.fillRect(0, 0, 128, 192); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = "34px 'Lilita One'"; g.textAlign = 'center'; g.fillText(label, 64, 80); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(20, 110, 88, 50);
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, .01), [itemM(c), itemM(c), itemM(c), itemM(c), new THREE.MeshStandardMaterial({ map: T.tx, roughness: .5 }), itemM(c)]); m.castShadow = true; return m; }
[[() => boxItem(.16, .26, .07, '#e0662a', 'CORN'), .13], [() => boxItem(.1, .22, .1, '#f2f2f2', 'LATTE'), .11], [() => { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(.045, .05, .26, 18), plastic('#2f8a4a', { transparent: true, opacity: .85 }), V(0, 0, 0), g); mesh(new THREE.CylinderGeometry(.02, .02, .06, 12), plastic('#d0d0d0'), V(0, .16, 0), g); return g; }, .13],
 [() => { const g = new THREE.Group(); for (let k = 0; k < 3; k++) mesh(new THREE.SphereGeometry(.045, 16, 12), plastic('#d22b2b', { clearcoat: .9 }), V((k - 1) * .07, -.07, (k % 2) * .04), g); return g; }, .045], [() => boxItem(.2, .14, .12, '#c79a4a', 'PANE'), .07],
 [() => boxItem(.12, .2, .06, '#3a6fd8', 'PASTA'), .1], [() => boxItem(.14, .1, .14, '#f0c33c', 'BURRO'), .05], [() => { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(.04, .04, .12, 16), plastic('#b22222'), V(0, 0, 0), g); return g; }, .06]]
  .forEach(([f, hh], k) => { const m = f(); m.position.set(CX + (hash(k) - .5) * .12, .87 + hh, .45 - k * .26); m.rotation.y = (hash(k + 3) - .5) * .6; CASSA.add(m); ITEMS.push({ m, z0: .45 - k * .26, y: .87 + hh }); });
let posMode = ''; function drawPOS(mode, t) { const key = mode + (mode === 'wait' ? Math.floor(t * 3) % 2 : ''); if (key === posMode) return; posMode = key; const g = POS.T.g, w = POS.T.c.width, h = POS.T.c.height;
  g.fillStyle = mode === 'no' ? '#c4121c' : mode === 'ok' ? '#16a34a' : '#0f1720'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  if (mode === 'no') { g.lineWidth = 26; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.beginPath(); g.moveTo(130, 140); g.lineTo(254, 264); g.moveTo(254, 140); g.lineTo(130, 264); g.stroke(); g.font = "62px 'Lilita One'"; g.fillText('RIFIUTATA', w / 2, 380); g.font = "30px 'Lilita One'"; g.fillText('fondi insufficienti', w / 2, 440); }
  else if (mode === 'ok') { g.lineWidth = 26; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(115, 210); g.lineTo(170, 270); g.lineTo(275, 140); g.stroke(); g.font = "66px 'Lilita One'"; g.fillText('PAGATO', w / 2, 380); g.font = "40px 'JB Mono'"; g.fillText('10,00 €', w / 2, 450); }
  else { const tot = mode === 'wait10' ? '10,00 €' : '23,40 €'; g.font = "34px 'Lilita One'"; g.fillStyle = '#9fb3c8'; g.fillText('TOTALE', w / 2, 90); g.fillStyle = '#fff'; g.font = "700 74px 'JB Mono'"; g.fillText(tot, w / 2, 170);
    g.strokeStyle = '#fff'; g.lineWidth = 8; [40, 70, 100].forEach(r => { g.beginPath(); g.arc(w / 2 - 20, 330, r, -.7, .7); g.stroke(); }); g.font = "28px 'Lilita One'"; g.fillText('avvicina la carta', w / 2, 470); }
  POS.T.tx.needsUpdate = true; }

// ---------- characters ----------
const WF = wolf(); scene.add(WF.root);
const DM = dummy(); scene.add(DM.root);
const cGray = card('gray'), cBud = card('buddy'); [cGray, cBud].forEach(c => { WF.AR.wr.add(c); c.position.set(0, -.13, .05); c.rotation.set(-Math.PI / 2 + .3, 0, Math.PI / 2); c.visible = false; });
const WAL = wallet(); WF.AR.wr.add(WAL.g); WAL.g.position.set(0, -.12, .06); WAL.g.rotation.set(-1.25, 0, 0); WAL.g.scale.setScalar(1.6);
const DNOTE = (() => { const w = wallet(); return w.note; })(); DM.AR.wr.add(DNOTE); DNOTE.position.set(0, -.14, .05); DNOTE.rotation.set(-1.2, 0, 0);
// smart phone panel (big floating phone)
const PH = screenDev(.42, .84, .035, '#18181c', 420); scene.add(PH.g);
function drawPhone(t, tc) { const g = PH.T.g, w = PH.T.c.width, h = PH.T.c.height; g.fillStyle = '#f4f4f6'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4c518'; g.fillRect(0, 0, w, 190);
  g.fillStyle = '#1d1d24'; g.beginPath(); g.arc(70, 110, 34, 0, 7); g.fill(); g.fillStyle = '#f4c518'; g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B', 70, 113);
  g.fillStyle = '#1d1d24'; g.textAlign = 'left'; g.font = "58px 'Lilita One'"; g.fillText('Buddy', 122, 112); g.font = "46px 'Lilita One'"; g.fillText('APRI IL CONTO', 40, 280);
  g.font = "28px 'Lilita One'"; g.fillStyle = '#6a6a78'; g.fillText('Codice amico', 40, 370); g.lineWidth = 5; g.strokeStyle = t > tc ? '#ee1d25' : '#b8b8c4'; g.strokeRect(40, 400, w - 80, 90);
  const n = clamp(Math.floor((t - tc) / .055), 0, CODE.length); g.fillStyle = '#1d1d24'; g.font = "700 40px 'JB Mono'"; g.fillText(CODE.slice(0, n) + (t > tc && n < CODE.length && Math.floor(t * 4) % 2 ? '|' : ''), 58, 447);
  const ok = n >= CODE.length; g.fillStyle = ok ? '#16a34a' : '#c9c9d2'; g.beginPath(); g.roundRect(40, 560, w - 80, 100, 50); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = "42px 'Lilita One'"; g.fillText(ok ? 'CONTINUA ✓' : 'CONTINUA', w / 2, 612);
  g.textAlign = 'left'; g.fillStyle = '#6a6a78'; g.font = "28px 'Lilita One'"; g.fillText('Acquisto ≥ 10 € entro 30 giorni', 40, 730); PH.T.tx.needsUpdate = true; }
// bag + coins for the payoff
const BAG = new THREE.Group(); scene.add(BAG); mesh(new RoundedBoxGeometry(.34, .4, .2, 3, .03), plastic('#e9dcc0', { roughness: .9 }), V(0, .2, 0), BAG);
[['#e0662a', -.08, .46], ['#2f8a4a', .06, .48], ['#c79a4a', .1, .43]].forEach(([c, x, y]) => mesh(new RoundedBoxGeometry(.09, .2, .06, 2, .01), plastic(c), V(x, y - .05, 0), BAG)); BAG.position.set(.55, 0, .25);
const rain = rainMesh(camM);

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(cassa|supermercato|rifiutata|portafoglio|soltanto|dieci|normale|metà|nastro|furba|Buddy|UniCredit|codice|amico|paga|direttamente|carta|succede|cinquanta|bonus|benvenuto|spesa|guadagna|schermo|link)$/i;
  const T = { car: wt(L[0], /carta/), rif: wt(L[0], /rifiutata/), por: wt(L[1], /portafoglio/), die: wt(L[1], /dieci/), met: wt(L[2], /metà/), sen: wt(L[2], /^se$/), fur: wt(L[3], /furba/), apr: wt(L[3], /apre/), cod: wt(L[3], /codice/), pag: wt(L[3], /paga/),
    d10: wt(L[3], /dieci/), dir: wt(L[3], /direttamente/), cb: wt(L[3], /carta/), sai: wt(L[4], /sai/), ric: wt(L[4], /riceve/i), c50: wt(L[4], /cinquanta/), pra: wt(L[5], /praticamente/i), gua: wt(L[5], /guadagna/), code: wt(L[6], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PAY = T.pag - .15, CUT_POS = T.dir - .1, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT6 = L[6].t0 - .1;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    // ---- scene state
    const atCassa = t < CUT1 || (t >= CUT2 && t < CUT3) || (t >= CUT_PAY && t < CUT4);
    CASSA.visible = atCassa; PH.g.visible = t >= T.apr - .3 && t < CUT_PAY; BAG.visible = t >= CUT5;
    const light = t < CUT1 ? 0 : t < CUT2 ? .85 : t < CUT3 ? 0 : t < CUT4 ? 1 : t < CUT5 ? 0 : 1; ST.set(light, t >= CUT4 && t < CUT5 ? .8 : 1);
    drawPOS(t < CUT1 ? (t > T.rif - .05 ? 'no' : 'wait') : t < CUT3 ? 'wait' : (t > T.dir + .35 ? 'ok' : 'wait10'), t);
    // belt items: in L2 half the shopping goes back; in the pay shot only half remains
    ITEMS.forEach((it, k) => { let z = it.z0, vis = true; if (t < CUT1) z = it.z0 - .35 + .35 * ease(clamp(t / 1.2));
      if (t >= CUT2 && t < CUT3 && k % 2 === 1) z = it.z0 - 1.4 * ease(clamp((t - T.met) / .9)); if (t >= CUT_PAY) vis = k % 2 === 0 && k < 6; it.m.visible = vis; it.m.position.z = z; });
    beltT.tx.offset.y = -t * .3;
    // ---- wolf
    WF.root.visible = !(t >= CUT2 && t < CUT3); WF.rest(); WF.face({}); cGray.visible = cBud.visible = false; WAL.g.visible = false; WF.root.position.set(-.02, 0, .35); WF.root.rotation.set(0, .25, 0); WF.fingers.forEach(f => f.visible = false);
    if (t < CUT1) { const reach = ease(clamp((t - T.car + .6) / .5)) * (1 - ease(clamp((t - T.rif - .25) / .35))); WF.P.point(reach, 'R', -.05); cGray.visible = true; WF.fingers[1].visible = false; WF.root.rotation.y = .45;
      if (t > T.rif - .05) { WF.face({ shock: 1 }); WF.head.rotation.x = -.08; WF.spine.rotation.x = -.06; } else { WF.head.rotation.y = .3; } }
    else if (t < CUT2) { WF.root.position.set(-.1, 0, .6); WF.root.rotation.y = -.1; WF.P.hold(1); WAL.g.visible = true; WAL.open(ease(clamp((t - T.por) / .4))); WF.head.rotation.x = .28; WF.face({ sad: 1 });
      const pop = back(clamp((t - T.die + .1) / .35), 2); WAL.note.scale.setScalar(.6 + .35 * pop); WAL.note.position.set(.06, .025 + .05 * pop, .01 + .03 * pop); if (t > T.die) WF.face({ shock: 1 }); }
    else if (t < CUT3) { }
    else if (t < CUT_PAY) { WF.root.position.set(-.28, 0, .3); WF.root.rotation.y = .12; const ch = 1 - ease(clamp((t - T.apr + .2) / .4)); WF.P.chin(ch); WF.face({}); if (t > T.apr - .2) WF.P.point(ease(clamp((t - T.apr + .2) / .35)), 'R', .25); WF.head.rotation.y = t > T.apr ? .35 : 0; }
    else if (t < CUT4) { const reach = ease(clamp((t - T.d10 + .3) / .45)) * (1 - ease(clamp((t - T.cb - .4) / .4))); WF.P.point(reach, 'R', -.05); WF.fingers[1].visible = false; cBud.visible = true; WF.root.rotation.y = .45; WF.head.rotation.y = .3; WF.face({ grin: t > T.dir + .4 }); }
    else if (t < CUT5) { WF.root.position.set(0, 0, .3); WF.root.rotation.y = 0; WF.P.finger(ease(clamp((t - CUT4) / .35))); WF.face(t > T.ric ? { wide: 1 } : {}); WF.head.rotation.x = -.05; }
    else { WF.root.position.set(-.12, 0, .3); WF.root.rotation.y = .1; WF.P.hips(ease(clamp((t - CUT5) / .4))); WF.face({ grin: 1 }); WF.head.rotation.z = Math.sin(t * 3) * .04; }
    // ---- dummy
    DM.root.visible = t >= CUT2 && t < CUT3; DM.rest(); DNOTE.visible = false;
    if (DM.root.visible) { const go = clamp((t - T.sen + .1) / 1.6); if (go <= 0) { DM.root.position.set(-.18, 0, .35); DM.root.rotation.y = .4; DNOTE.visible = t > T.met - .4 && t < T.sen; DM.P = null; if (DNOTE.visible) { DM.AR.sh.rotation.z = 1.0; DM.AR.sh.rotation.x = -.3; } DM.head.rotation.x = .35; }
      else { DM.root.position.set(-.18 - go * 2.4, 0, .35 - go * .2); DM.root.rotation.y = -Math.PI / 2 + .3; DM.walk(t * 9, 1); DM.head.rotation.x = .4; } }
    // ---- phone panel
    if (PH.g.visible) { const a = ease(clamp((t - T.apr + .3) / .45)); PH.g.position.set(lerp(1.6, .4, a), 1.42 + Math.sin(t * 1.4) * .015, .55); PH.g.rotation.set(0, -.25 + Math.sin(t) * .03, 0); drawPhone(t, T.cod); }
    // ---- camera
    let cam;
    if (t < CUT1) { const u = ease(clamp(t / 3.2)); cam = [V(lerp(.5, .35, u), lerp(1.5, 1.4, u), lerp(3.9, 3.1, u)), V(.22, 1.18, .35), 40]; if (t > T.rif) { const s = Math.max(0, 1 - (t - T.rif) / .5) * .03; cam[0].x += Math.sin(t * 90) * s; cam[0].y += Math.cos(t * 77) * s; } }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.6)); cam = [V(.15, 1.5, lerp(3.3, 2.8, u)), V(.02, 1.25, .5), 40]; }
    else if (t < CUT3) cam = [V(.3, 1.35, 4.0), V(-.2, 1.0, 0), 42];
    else if (t < CUT_PAY) { const u = ease(clamp((t - CUT3) / 4)); cam = [V(.1, 1.45, lerp(3.6, 3.1, u)), V(.06, 1.2, 0), 42]; }
    else if (t < CUT_POS) cam = [V(.45, 1.45, 3.4), V(.22, 1.15, .3), 40];
    else { const u = ease(clamp((t - CUT_POS) / .5)); cam = [V(lerp(.45, .5, u), lerp(1.45, 1.38, u), lerp(3.4, 1.8, u)), V(lerp(.22, .58, u), lerp(1.15, 1.28, u), lerp(.3, .74, u)), 40]; }
    if (t >= CUT4 && t < CUT5) { const u = ease(clamp((t - CUT4) / 1.2)), r = ease(clamp((t - T.ric + .1) / .5)); cam = [V(0, lerp(1.6, 1.9, r), lerp(2.3, 3.2, r)), V(0, lerp(1.55, 2.0, r), 0), 40 - u * 2]; }
    if (t >= CUT5) { const u = ease(clamp((t - CUT5) / 3)); cam = [V(.25, 1.35, lerp(3.6, 3.2, u)), V(.15, 1.05, 0), 42]; }
    setCam(camM, cam, 1, t); setViews([{ cam: camM, ...FULL }]);
    if (t > T.gua - .2 && t < CUT6 + .5) coinRain(rain, t, T.gua - .2, A(t, T.gua - .2, .3), W / H); else rain.visible = false;
    draw();
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (t > T.rif - .05 && t < T.rif + .4) { X.fillStyle = `rgba(230,20,30,${.35 * (1 - (t - T.rif) / .45)})`; X.fillRect(0, 0, W, H); }
    if (i === 4 && t > T.ric - .1) movimenti(t, T.ric, T.c50 + .25, A(t, T.ric - .1, .35), 300);
    if (i === 5 && t > T.gua - .3) { tag('SPESA: 10 €', 540, 420, A(t, T.pra, .3), OUT, 64, '#fff'); tag('BONUS: +50 €', 540, 560, A(t, T.gua - .2, .3), GREEN, 76); }
    if (t > T.dir + .35 && t < CUT4) confetti(t, T.dir + .35, 30);
    if (i < 6) bigCaps(t, G, KEY, (i === 4 && t > T.ric) || (t > CUT_POS && t < CUT4) ? 1560 : 1180);
    if (i === 6) codeEnd(t, { ...L[6], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.car - .1, 'click'); at(T.rif - .05, 'buzz'); at(T.rif, 'thud'); at(CUT1, 'whoosh'); at(T.por, 'pop'); at(T.die, 'snap'); at(CUT2, 'whoosh'); at(T.met, 'whoosh'); at(CUT3, 'whoosh'); at(T.apr - .2, 'pop');
  for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PAY, 'whoosh'); at(T.d10, 'click'); at(T.dir + .35, 'ok'); at(T.dir + .4, 'cash');
  at(CUT4, 'thud'); at(T.ric - .1, 'whoosh'); at(T.c50 + .25, 'cash'); at(CUT5, 'whoosh'); at(T.gua - .2, 'coin'); at(T.gua, 'coin'); at(L[6].t0, 'whoosh'); at(wt(L[6], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => {
    [cGray, cBud].forEach(c => { c.material[4].map.needsUpdate = true; }); posMode = ''; render(0); window.READY = true; });
});

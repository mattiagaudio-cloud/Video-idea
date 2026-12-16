// "È il ventisette del mese... e sul conto ti sono rimasti dieci euro." — mystery-style short with the gray "persona normale"
// and the smart one, an original 3D wolf in a pinstripe suit. Calendar 27 → payday in 4 days; the normal one counts coins in the dark;
// the wolf opens Buddy with a friend code, orders a pizza and pays with the Buddy card; +50 € bonus; friends light up one by one; code.
import { THREE, RoundedBoxGeometry, scene, camM, comp, V, M, mesh, canvasTex, rainMesh, coinRain, setCam, FULL, setViews, draw } from './k3d.js';
import { clamp, lerp, eo, back, hash, W, H, X, SC, A, wt, OUT, GREEN, RED, tag, confetti, codeCard } from './kit.js';
import { codeEnd } from './common.js';
import { stage, wolf, dummy, screenDev, card, plastic, coinsPile, capGroups, bigCaps, movimenti, ease } from './wolf.js';
camM.far = 60; camM.near = .03; scene.environmentIntensity = .3;
if (comp.passes[1]) { comp.passes[1].strength = .3; comp.passes[1].threshold = .92; comp.passes[1].radius = .4; }
const ST = stage();
const CODE = 'B2601M2FCQ7OBC';

// ---------- calendar ----------
const CAL = screenDev(.9, 1.15, .04, '#f2f2f2', 512); CAL.g.position.set(-.55, 1.75, -1.6); CAL.g.rotation.y = .15; scene.add(CAL.g);
function drawCal(t, xs, ring) { const g = CAL.T.g, w = CAL.T.c.width, h = CAL.T.c.height; g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h); g.fillStyle = '#d32027'; g.fillRect(0, 0, w, 110);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = "56px 'Anton'"; g.fillText('FINE MESE', w / 2, 58); g.fillStyle = '#16161c'; g.font = "300px 'Anton'"; g.fillText('27', w / 2, 300);
  if (ring > 0) { g.strokeStyle = '#d32027'; g.lineWidth = 12; g.beginPath(); g.ellipse(w / 2, 300, 200, 150, -.1, -1.4, -1.4 + ring * 6.5); g.stroke(); }
  const days = [27, 28, 29, 30, 31]; days.forEach((d, k) => { const x = 58 + k * 99, y = 535; g.fillStyle = d === 31 ? '#16a34a' : '#e9e9ee'; g.beginPath(); g.roundRect(x - 44, y - 44, 88, 88, 12); g.fill();
    g.fillStyle = d === 31 ? '#fff' : '#16161c'; g.font = "46px 'Anton'"; g.fillText(String(d), x, y + 2); if (k < xs) { g.strokeStyle = '#d32027'; g.lineWidth = 9; g.beginPath(); g.moveTo(x - 30, y - 30); g.lineTo(x + 30, y + 30); g.moveTo(x + 30, y - 30); g.lineTo(x - 30, y + 30); g.stroke(); } });
  g.fillStyle = '#16a34a'; g.font = "34px 'Anton'"; g.fillText('STIPENDIO →', 300, 620); g.fillText('', 0, 0); CAL.T.tx.needsUpdate = true; }

// ---------- characters & props ----------
const WF = wolf(); scene.add(WF.root);
const DM = dummy(); scene.add(DM.root);
const FR = [0, 1, 2, 3, 4].map(k => { const d = dummy(['#8d9096', '#9a9da3', '#83868c', '#a0a3a9', '#8a8d93'][k]); scene.add(d.root); return d; });
const ringM = new THREE.MeshBasicMaterial({ color: '#f4c518', toneMapped: false, transparent: true }); const RINGS = FR.map(d => { const r = mesh(new THREE.RingGeometry(.28, .36, 40), ringM, V(0, .012, 0), scene, false); r.rotation.x = -Math.PI / 2; return r; });
const cBud = card('buddy'); WF.AR.wr.add(cBud); cBud.position.set(0, -.13, .05); cBud.rotation.set(-Math.PI / 2 + .3, 0, Math.PI / 2);
const PH = screenDev(.42, .84, .035, '#18181c', 420); scene.add(PH.g);
function drawPhone(t, mode, tc) { const g = PH.T.g, w = PH.T.c.width, h = PH.T.c.height; g.fillStyle = '#f4f4f6'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4c518'; g.fillRect(0, 0, w, 190);
  g.fillStyle = '#1d1d24'; g.beginPath(); g.arc(70, 110, 34, 0, 7); g.fill(); g.fillStyle = '#f4c518'; g.font = "44px 'Lilita One'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('B', 70, 113);
  g.fillStyle = '#1d1d24'; g.textAlign = 'left'; g.font = "58px 'Lilita One'"; g.fillText(mode === 'saldo' ? 'Conto' : 'Buddy', 122, 112);
  if (mode === 'saldo') { g.fillStyle = '#1d1d24'; g.textAlign = 'center'; g.font = "34px 'Lilita One'"; g.fillText('Saldo disponibile', w / 2, 300); g.fillStyle = '#d32027'; g.font = "700 88px 'JB Mono'"; g.fillText('10,00 €', w / 2, 410);
    g.fillStyle = '#6a6a78'; g.font = "30px 'Lilita One'"; g.fillText('Prossimo accredito: tra 4 giorni', w / 2, 520); g.fillStyle = '#e9e9ee'; for (let k = 0; k < 3; k++) { g.beginPath(); g.roundRect(40, 590 + k * 70, w - 80, 52, 14); g.fill(); } }
  else if (mode === 'code') { g.font = "46px 'Lilita One'"; g.fillText('APRI IL CONTO', 40, 280); g.font = "28px 'Lilita One'"; g.fillStyle = '#6a6a78'; g.fillText('Codice amico', 40, 370); g.lineWidth = 5; g.strokeStyle = t > tc ? '#ee1d25' : '#b8b8c4'; g.strokeRect(40, 400, w - 80, 90);
    const n = clamp(Math.floor((t - tc) / .055), 0, CODE.length); g.fillStyle = '#1d1d24'; g.font = "700 40px 'JB Mono'"; g.fillText(CODE.slice(0, n) + (t > tc && n < CODE.length && Math.floor(t * 4) % 2 ? '|' : ''), 58, 447);
    const ok = n >= CODE.length; g.fillStyle = ok ? '#16a34a' : '#c9c9d2'; g.beginPath(); g.roundRect(40, 560, w - 80, 100, 50); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = "42px 'Lilita One'"; g.fillText(ok ? 'CONTINUA ✓' : 'CONTINUA', w / 2, 612);
    g.textAlign = 'left'; g.fillStyle = '#6a6a78'; g.font = "28px 'Lilita One'"; g.fillText('Acquisto ≥ 10 € entro 30 giorni', 40, 730); }
  else { g.font = "44px 'Lilita One'"; g.fillText('Invita amici', 40, 280); g.font = "28px 'Lilita One'"; g.fillStyle = '#6a6a78'; g.fillText('Il tuo codice', 40, 360); g.fillStyle = '#1d1d24'; g.font = "700 38px 'JB Mono'"; g.fillText(CODE, 48, 420);
    g.fillStyle = '#16a34a'; g.beginPath(); g.roundRect(40, 480, w - 80, 100, 50); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = "42px 'Lilita One'"; g.fillText('CONDIVIDI', w / 2, 532); }
  PH.T.tx.needsUpdate = true; }
// pizza box + delivery POS
const PIZ = new THREE.Group(); scene.add(PIZ); const boxM = plastic('#f1ece2', { roughness: .85, clearcoat: 0 });
mesh(new RoundedBoxGeometry(.5, .06, .5, 2, .01), boxM, V(0, .03, 0), PIZ); const lid = new THREE.Group(); lid.position.set(0, .06, -.25); PIZ.add(lid);
const lidT = canvasTex(256, 256); { const g = lidT.g; g.fillStyle = '#f1ece2'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#d32027'; g.font = "64px 'Anton'"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PIZZA', 128, 128); g.strokeStyle = '#d32027'; g.lineWidth = 6; g.strokeRect(24, 24, 208, 208); }
mesh(new RoundedBoxGeometry(.5, .012, .5, 2, .005), [boxM, boxM, new THREE.MeshStandardMaterial({ map: lidT.tx, roughness: .85 }), boxM, boxM, boxM], V(0, 0, .25), lid);
mesh(new THREE.CylinderGeometry(.22, .22, .02, 40), plastic('#e9b04a', { roughness: .7, clearcoat: 0 }), V(0, .07, 0), PIZ); mesh(new THREE.CylinderGeometry(.19, .19, .022, 40), plastic('#d23a22', { roughness: .6, clearcoat: .2 }), V(0, .072, 0), PIZ);
for (let k = 0; k < 9; k++) { const a = k * 2.4, r = .05 + (k % 3) * .045; mesh(new THREE.CylinderGeometry(.03, .03, .012, 16), plastic(k % 2 ? '#f6f0dc' : '#3c8a3a', { roughness: .6 }), V(Math.cos(a) * r, .085, Math.sin(a) * r), PIZ); }
const POS = screenDev(.24, .36, .05, '#202329', 320); scene.add(POS.g);
let posMode = ''; function drawPOS(mode) { if (mode === posMode) return; posMode = mode; const g = POS.T.g, w = POS.T.c.width, h = POS.T.c.height; g.fillStyle = mode === 'ok' ? '#16a34a' : '#0f1720'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  if (mode === 'ok') { g.lineWidth = 22; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(95, 190); g.lineTo(140, 240); g.lineTo(228, 130); g.stroke(); g.font = "56px 'Lilita One'"; g.fillText('PAGATO', w / 2, 340); g.font = "34px 'JB Mono'"; g.fillText('10,00 €', w / 2, 400); }
  else { g.font = "30px 'Lilita One'"; g.fillStyle = '#9fb3c8'; g.fillText('PIZZA', w / 2, 80); g.fillStyle = '#fff'; g.font = "700 62px 'JB Mono'"; g.fillText('10,00 €', w / 2, 150); g.strokeStyle = '#fff'; g.lineWidth = 7; [34, 60, 86].forEach(r => { g.beginPath(); g.arc(w / 2 - 16, 290, r, -.7, .7); g.stroke(); }); g.font = "24px 'Lilita One'"; g.fillText('avvicina la carta', w / 2, 400); }
  POS.T.tx.needsUpdate = true; }
const COINS = coinsPile(14, .35); COINS.position.set(.05, 0, .55); scene.add(COINS);
const BULB = new THREE.PointLight('#ffd9a0', 0, 4, 1.6); BULB.position.set(0, 2.2, .6); scene.add(BULB);
const bulbM = mesh(new THREE.SphereGeometry(.05, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffe2b0', toneMapped: false }), V(0, 2.25, .6), scene, false); const cord = mesh(new THREE.CylinderGeometry(.004, .004, 1.2, 6), plastic('#111'), V(0, 2.9, .6), scene, false);
// sunglasses + armchair for "lo stipendio può aspettare"
const SUN = new THREE.Group(); WF.WH.add(SUN); [-1, 1].forEach(d => mesh(new RoundedBoxGeometry(.09, .05, .02, 2, .012), plastic('#0c0c10', { roughness: .1, clearcoat: 1 }), V(d * .068, .27, .16), SUN, false)); mesh(new THREE.BoxGeometry(.06, .01, .01), plastic('#0c0c10'), V(0, .28, .165), SUN, false); SUN.visible = false;
const CHAIR = new THREE.Group(); scene.add(CHAIR); const chM = plastic('#7a1e24', { roughness: .7, clearcoat: .1 });
mesh(new RoundedBoxGeometry(.8, .42, .7, 3, .08), chM, V(0, .21, 0), CHAIR); mesh(new RoundedBoxGeometry(.8, .7, .18, 3, .08), chM, V(0, .6, -.3), CHAIR); [-1, 1].forEach(d => mesh(new RoundedBoxGeometry(.14, .55, .7, 3, .06), chM, V(d * .42, .3, 0), CHAIR));
const SLICE = mesh(new THREE.ConeGeometry(.09, .2, 3), plastic('#e9b04a', { roughness: .7 }), V(0, -.14, .05), WF.AR.wr, false); SLICE.rotation.set(Math.PI / 2, 0, 0); SLICE.scale.set(1, 1, .15); SLICE.visible = false;
const rain = rainMesh(camM);

fetch('timeline.json').then(r => r.json()).then(TL => {
  const L = TL.lines, G = capGroups(TL);
  const KEY = /^(ventisette|mese|conto|dieci|stipendio|quattro|giorni|normale|casa|spiccioli|furba|Buddy|UniCredit|codice|amico|pizza|carta|succede|cinquanta|bonus|amici|ognuno|registra|aspettare|schermo|link)$/i;
  const T = { ven: wt(L[0], /ventisette/), con: wt(L[0], /conto/), die: wt(L[0], /dieci/), sti: wt(L[1], /stipendio/), qua: wt(L[1], /quattro/), chi: wt(L[2], /chiude/), cnt: wt(L[2], /conta/), fur: wt(L[3], /furba/), apr: wt(L[3], /apre/),
    cod: wt(L[3], /codice/), ord: wt(L[3], /ordina/), piz: wt(L[3], /pizza/), pag: wt(L[3], /pagando/), cb: wt(L[3], /carta/), sai: wt(L[4], /sai/), arr: wt(L[4], /arrivano/), c50: wt(L[4], /cinquanta/), gir: wt(L[5], /gira/), ami: wt(L[5], /amici/),
    c50b: wt(L[5], /cinquanta/), ogn: wt(L[5], /ognuno/), ora: wt(L[6], /ora/i), asp: wt(L[6], /aspettare/), code: wt(L[7], /codice/) };
  const CUT1 = L[1].t0 - .1, CUT2 = L[2].t0 - .1, CUT3 = L[3].t0 - .1, CUT_PIZ = T.ord - .2, CUT4 = L[4].t0 - .1, CUT5 = L[5].t0 - .1, CUT6 = L[6].t0 - .1, CUT7 = L[7].t0 - .1;
  const FT = k => T.c50b + .1 + k * .38;
  function render(t) {
    let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0 - .15) i = k;
    const light = t < CUT3 ? (t < CUT2 ? .12 : 0) : t < CUT4 ? 1 : t < CUT5 ? 0 : 1; ST.set(light, t >= CUT2 && t < CUT3 ? .15 : t >= CUT4 && t < CUT5 ? .8 : 1);
    BULB.intensity = t >= CUT2 && t < CUT3 ? 3.5 : 0; bulbM.visible = cord.visible = t >= CUT2 && t < CUT3;
    CAL.g.visible = t < CUT2 || t >= CUT6; drawCal(t, t < CUT1 ? 0 : Math.min(4, Math.floor((t - T.qua) / .12) + 1) * (t > T.qua ? 1 : 0) || (t >= CUT6 ? 0 : 0), t < CUT2 ? clamp((t - T.ven) / .5) : 1);
    // ---- wolf
    WF.root.visible = !(t >= CUT2 && t < CUT3); WF.rest(); WF.face({}); cBud.visible = false; SUN.visible = false; SLICE.visible = false; WF.fingers.forEach(f => f.visible = false); WF.root.position.set(.05, 0, .3); WF.root.rotation.set(0, -.1, 0);
    PH.g.visible = false; PIZ.visible = false; POS.g.visible = false; CHAIR.visible = false;
    if (t < CUT2) { WF.P.hold(1, 'R'); WF.head.rotation.set(.25, .2, 0); WF.face(t > T.die - .1 ? { shock: 1 } : { sad: 1 }); PH.g.visible = t > T.con - .4; drawPhone(t, 'saldo');
      const a = ease(clamp((t - T.con + .4) / .4)); PH.g.position.set(lerp(1.3, .42, a), 1.35, .65); PH.g.rotation.set(-.05, -.35, 0); if (t >= CUT1) { WF.head.rotation.set(-.05, -.4, 0); WF.face({ sad: 1 }); } }
    else if (t < CUT3) { }
    else if (t < CUT_PIZ) { WF.root.position.set(-.22, 0, .3); WF.root.rotation.y = .12; WF.P.chin(1 - ease(clamp((t - T.apr + .2) / .4))); if (t > T.apr - .2) WF.P.point(ease(clamp((t - T.apr + .2) / .35)), 'R', .25); WF.head.rotation.y = t > T.apr ? .35 : 0;
      PH.g.visible = t > T.apr - .3; const a = ease(clamp((t - T.apr + .3) / .45)); PH.g.position.set(lerp(1.6, .45, a), 1.42 + Math.sin(t * 1.4) * .015, .55); PH.g.rotation.set(0, -.25, 0); drawPhone(t, 'code', T.cod); }
    else if (t < CUT4) { WF.root.position.set(-.25, 0, .3); WF.root.rotation.y = .4; PIZ.visible = true; PIZ.position.set(.45, .95 + Math.sin(t * 1.5) * .01, .5); PIZ.rotation.set(.35, -.3, 0); lid.rotation.x = -ease(clamp((t - T.piz + .1) / .4)) * 1.9;
      POS.g.visible = t > T.pag - .5; POS.g.position.set(.5, 1.45, .75); POS.g.rotation.set(-.1, -.4, 0); drawPOS(t > T.cb + .1 ? 'ok' : 'wait'); const reach = ease(clamp((t - T.pag + .2) / .45)); WF.P.point(reach, 'R', -.2); cBud.visible = reach > .1; WF.head.rotation.y = .3; WF.face({ grin: t > T.cb + .2 }); }
    else if (t < CUT5) { WF.root.position.set(0, 0, .3); WF.root.rotation.y = 0; WF.P.finger(ease(clamp((t - CUT4) / .35))); WF.face(t > T.arr ? { wide: 1 } : {}); WF.head.rotation.x = -.05; }
    else if (t < CUT6) { WF.root.position.set(0, 0, .6); WF.root.rotation.y = 0; WF.P.hold(1, 'R'); PH.g.visible = t < T.c50b; PH.g.position.set(.38, 1.4, .95); PH.g.rotation.set(0, -.2, 0); drawPhone(t, 'invite'); WF.face({ grin: t > FT(0) }); if (t > T.c50b) WF.P.hips(ease(clamp((t - T.c50b) / .4))); }
    else { CHAIR.visible = true; CHAIR.position.set(.05, 0, .1); WF.root.position.set(.05, 0, .2); WF.sit(1, .47); WF.spine.rotation.x = -.12; WF.P.hold(.8, 'R'); SLICE.visible = true; SUN.visible = t > T.ora - .1; WF.face({ grin: 1 }); WF.head.rotation.z = Math.sin(t * 2) * .04;
      WF.AL.sh.rotation.z = -.9; WF.AL.el.rotation.x = -1.6; WF.AL.el.rotation.y = -1; }
    // ---- dummy in the dark (normal person)
    DM.root.visible = t >= CUT2 && t < CUT3; COINS.visible = DM.root.visible; DM.rest();
    if (DM.root.visible) { DM.root.position.set(.05, 0, .1); DM.root.rotation.y = 0; DM.sit(1, .12); DM.spine.rotation.x = .3; DM.head.rotation.x = .45; DM.LL.hip.rotation.y = .5; DM.LR.hip.rotation.y = -.5;
      const tap = Math.max(0, Math.sin((t - T.cnt) * 9)) * (t > T.cnt ? 1 : 0); DM.AR.sh.rotation.x = -.7 - tap * .15; DM.AR.el.rotation.x = -.6; DM.AL.sh.rotation.x = -.6; DM.AL.el.rotation.x = -.7; }
    // ---- friends
    FR.forEach((d, k) => { const on = t >= CUT5 && t < CUT6; d.root.visible = on; RINGS[k].visible = on && t > FT(k); if (!on) return; d.rest(); const x = [-1.45, -.8, .8, 1.45, 0][k], z = [-.3, -1.1, -1.1, -.3, -1.9][k]; d.root.position.set(x, 0, z); d.root.rotation.y = -x * .25;
      const lit = t > FT(k); if (lit) { const j = back(clamp((t - FT(k)) / .35), 2); d.AR.sh.rotation.z = j * 2.4; d.AR.el.rotation.x = -.2; } RINGS[k].position.set(x, .012, z); RINGS[k].scale.setScalar(back(clamp((t - FT(k)) / .35), 2)); });
    // ---- camera
    let cam;
    if (t < T.con - .3) { const u = ease(clamp(t / 1.8)); cam = [V(lerp(-.45, -.3, u), lerp(1.8, 1.7, u), lerp(.2, .9, u)), V(-.55, 1.75, -1.6), 40]; }
    else if (t < CUT1) { const u = ease(clamp((t - T.con + .3) / .5)); cam = [V(lerp(-.3, .3, u), lerp(1.7, 1.5, u), lerp(.9, 3.2, u)), V(lerp(-.55, .2, u), lerp(1.75, 1.3, u), lerp(-1.6, .3, u)), 40]; }
    else if (t < CUT2) { const u = ease(clamp((t - CUT1) / 2.4)); cam = [V(-.4, 1.6, lerp(.6, .3, u)), V(-.55, 1.6, -1.6), 40]; }
    else if (t < CUT3) { const u = ease(clamp((t - CUT2) / 3.2)); cam = [V(.1, lerp(1.35, 1.25, u), lerp(3.6, 3.1, u)), V(.05, .55, 0), 42]; }
    else if (t < CUT_PIZ) { const u = ease(clamp((t - CUT3) / 4)); cam = [V(.1, 1.45, lerp(3.6, 3.1, u)), V(.06, 1.2, 0), 42]; }
    else if (t < CUT4) { const u = ease(clamp((t - CUT_PIZ) / 2.5)); cam = [V(.2, 1.5, lerp(3.5, 3.0, u)), V(.12, 1.2, .3), 40]; }
    else if (t < CUT5) { const r = ease(clamp((t - T.arr + .1) / .5)); cam = [V(0, lerp(1.6, 1.9, r), lerp(2.3, 3.2, r)), V(0, lerp(1.55, 2.0, r), 0), 40]; }
    else if (t < CUT6) { const u = ease(clamp((t - CUT5) / 1.5)), w = ease(clamp((t - T.c50b + .2) / .8)); cam = [V(lerp(.15, 0, w), lerp(1.5, 2.1, w), lerp(2.8, 5.6, w)), V(lerp(.15, 0, w), lerp(1.3, .95, w), -.4 * w), 42]; }
    else if (t < CUT7) { const u = ease(clamp((t - CUT6) / 2)); cam = [V(.1, 1.3, lerp(3.4, 2.9, u)), V(-.1, 1.15, -.3), 42]; }
    else cam = [V(.1, 1.3, 3.0), V(-.1, 1.15, -.3), 42];
    setCam(camM, cam, 1, t); setViews([{ cam: camM, ...FULL }]);
    if (i === 5 && t > FT(4) + .3) coinRain(rain, t, FT(4) + .3, 1, W / H); else rain.visible = false;
    draw();
    // ---------- overlay ----------
    X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
    if (i === 1 && t > T.qua - .1) tag('-4 GIORNI', 540, 420, A(t, T.qua - .1, .3), RED, 80);
    if (i === 4 && t > T.arr - .1) movimenti(t, T.arr, T.c50 + .25, A(t, T.arr - .1, .35), 300, 'Bonus benvenuto', '+50,00 €', 'Pizza');
    if (t > T.cb + .1 && t < CUT4) confetti(t, T.cb + .1, 30);
    if (i === 5) { const n = FR.filter((d, k) => t > FT(k)).length; if (n) tag('+' + (n * 50) + ' €', 540, 420, A(t, FT(0), .3), GREEN, 96); }
    if (i < 7) bigCaps(t, G, KEY, (i === 4 && t > T.arr) ? 1560 : 1180);
    if (i === 7) codeEnd(t, { ...L[7], t0: T.code - .1 }, codeCard);
    const g = X.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  }
  const EV = []; const at = (t, type) => EV.push({ t, type });
  at(.05, 'whoosh'); at(T.ven + .1, 'thud'); at(T.con - .3, 'whoosh'); at(T.die - .1, 'buzz'); at(T.die, 'thud'); at(CUT1, 'whoosh'); for (let k = 0; k < 4; k++) at(T.qua + k * .12, 'click'); at(CUT2, 'thud'); at(T.cnt, 'coin'); at(T.cnt + .3, 'coin');
  at(CUT3, 'whoosh'); at(T.apr - .2, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .055, 'click'); at(T.cod + CODE.length * .055, 'ding'); at(CUT_PIZ, 'whoosh'); at(T.piz, 'pop'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash');
  at(CUT4, 'thud'); at(T.arr - .1, 'whoosh'); at(T.c50 + .25, 'cash'); at(CUT5, 'whoosh'); FR.forEach((d, k) => { at(FT(k), 'pop'); at(FT(k) + .1, 'coin'); }); at(CUT6, 'whoosh'); at(T.ora - .1, 'snap'); at(L[7].t0, 'whoosh'); at(wt(L[7], /link/i), 'ding');
  EV.sort((a, b) => a.t - b.t);
  Object.assign(window, { DUR: TL.dur, render, EV, TEXTS: () => [] });
  Promise.all(["40px 'Lilita One'", "700 40px 'JB Mono'", "40px 'Anton'"].map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { posMode = ''; render(0); window.READY = true; });
});

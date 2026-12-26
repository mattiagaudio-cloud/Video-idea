// "Lupo furbo" template — the structure of the trip video that worked:
// 1) hook: relatable group situation + counter-intuitive move ("pago io!") + open loop ("ti spiego perché")
// 2) Buddy UniCredit with a friend code (phone typing the code)
// 3) pay the shared expense with the Buddy card → it's your ≥10 € purchase → +50 €
// 4) friends pay back their share (counter fills up) → "+50 € IN PIÙ"
// 5) group chat: share your code, every reply = +50
// 6) code + comment CTA. All key elements inside the TikTok safe zone.
import { clamp, lerp, back, A, X, SC, W, H, tag } from './kit.js';
import { capGroups, bigCaps } from './caps.js';
import { ease, rr, phone, codeScreen, cardShape, pos } from './flat.js';
import { CODE } from './shots.js';
import { wolf as wolf0, rays, shake, coinBurst } from './fx.js';
import { chatScreen, billNote } from './more.js';
import { CX, cam, room, pill, bigNum, sayBubble, endCTA, vig, finish } from './duo.js';
export function payScreen(cfg) { return (w, h, t, tPay) => { const paid = t > tPay; X.fillStyle = '#f4f6fb'; X.fillRect(0, 0, w, h); X.fillStyle = cfg.head || '#1e40af'; X.fillRect(0, 0, w, 150); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(cfg.title, w / 2, 85);
  rr(24, 190, w - 48, 300, 20, '#fff', 3); X.fillStyle = '#1d1d24'; X.font = "58px 'Lilita One'"; X.fillText(cfg.icon, w / 2, 260); X.font = "34px 'Lilita One'"; X.fillText(cfg.rows[0], w / 2, 340); X.fillStyle = '#6a6a78'; X.font = "30px 'Lilita One'"; (cfg.rows.slice(1)).forEach((r, k) => X.fillText(r, w / 2, 400 + k * 50));
  X.fillStyle = '#6a6a78'; X.font = "30px 'Lilita One'"; X.fillText('Totale', w / 2, 560); X.fillStyle = '#1d1d24'; X.font = "700 62px 'JB Mono'"; X.fillText(cfg.total, w / 2, 625);
  rr(30, 700, w - 60, 110, 55, paid ? '#16a34a' : '#6d4bff', 0); X.fillStyle = '#fff'; X.font = "34px 'Lilita One'"; X.fillText(paid ? 'PAGATO ✓' : 'PAGA CON CARTA BUDDY', w / 2, 757); }; }
// cfg: { KEY, hookTag, hookCol, bubble, bg:[top,bot,floor], props(t,T), pay:{title,icon,rows,total,head}, payMode:'phone'|'pos', posLabel, payTag, quote, nq, backTag, backPill, chatTitle, chatSub, chatMsg, replies:[[name,text,col]] }
export function furbo(cfg) {
  const wolf = (x, y, s, P) => P.kind ? wolf0(x, y, s, P) : wolf0(x, y, s * (cfg.hero === 'ferret' ? 1.22 : 1), { ...P, kind: cfg.hero || 'wolf' });
  fetch('timeline.json').then(r => r.json()).then(TL => {
    const L = TL.lines, G = capGroups(TL), w = (i, re, k = 0) => { const m = L[i].words.filter(x => re.test(x.w)); return (m[k] || m[0] || L[i].words[0]).t0; };
    const T = { mot: w(0, /perch/i), gen: w(0, cfg.genRe || /generoso/), gno: w(0, /guadagni/), intro: L[1].t0, spi: w(1, /spiego/), bud: w(2, /Buddy/), cod: w(2, /codice/), poi: w(2, /Poi/), cb: w(2, /carta/), g50: w(2, /cinquanta/), back: L[3].t0, h50: w(3, /cinquanta/), pas: w(4, /passi/), ami: w(4, /amico/), alt: w(4, /altri/), end: L[5].t0, info: w(5, /INFO/) };
    const C = [0, T.intro - .08, L[2].t0 - .08, T.poi - .1, T.back - .08, L[4].t0 - .08, T.end - .08];
    const SHK = [[T.gno, 10, .3], [T.intro, 14, .3], [T.cb + .1, 12], [T.g50, 16, .4], [T.h50, 16, .4]];
    const RE = [T.ami - .1, T.ami + .25, T.alt - .1, T.alt + .2].slice(0, cfg.replies.length);
    const msgs = t => [{ t: T.pas - .1, text: cfg.chatMsg + ' ' + CODE, me: true }, ...cfg.replies.map(([n, s, col], k) => ({ t: RE[k], text: s, from: n, col }))];
    const scr = payScreen(cfg.pay), nq = cfg.nq || 3;

    // dark, cinematic cold open: spotlit table, the receipt, the Buddy card, friends in the shadows, heartbeat; the phone lights up "+50 €" on "ci guadagno"
    const dust = Array.from({ length: 40 }, (_, k) => [Math.sin(k * 12.9898) * 43758.5453 % 1, Math.sin(k * 78.233) * 12345.678 % 1]);
    function hookScene(t) { X.fillStyle = '#07060c'; X.fillRect(-500, -500, 2080, 2920); X.save(); X.translate(0, -190);
      [[300, 0], [540, 1], [780, 2]].forEach(([x, k]) => wolf(x, 1330, .36, { t: t + k, kind: 'gray', armR: [14, 8, 'open'], tilt: t > T.gen ? (k - 1) * 6 : 0 }));
      X.fillStyle = 'rgba(7,6,12,.62)'; X.fillRect(-500, -500, 2080, 2920);
      const lit = t > T.gno - .05, fl = lit ? Math.exp(-(t - T.gno) * 3) : 0;
      // light cone + table
      X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createLinearGradient(0, -100, 0, 1050); g.addColorStop(0, 'rgba(255,214,150,.22)'); g.addColorStop(1, 'rgba(255,214,150,.04)'); X.fillStyle = g; X.beginPath(); X.moveTo(470, -100); X.lineTo(610, -100); X.lineTo(980, 1000); X.lineTo(100, 1000); X.closePath(); X.fill();
      dust.forEach(([a, b], k) => { const y = ((Math.abs(b) * 1100 + t * (14 + k % 5 * 6)) % 1100) - 80, x = 540 + (Math.abs(a) - .5) * (180 + y * .75) + Math.sin(t + k) * 10; X.fillStyle = `rgba(255,230,190,${.25 + .35 * Math.abs(Math.sin(t * 1.3 + k))})`; X.beginPath(); X.arc(x, y, 2 + k % 3, 0, 7); X.fill(); }); X.restore();
      X.fillStyle = '#2b1a10'; X.beginPath(); X.ellipse(540, 1080, 520, 150, 0, 0, 7); X.fill(); const tg = X.createRadialGradient(540, 1040, 20, 540, 1060, 480); tg.addColorStop(0, '#8a5a34'); tg.addColorStop(1, '#3a2414'); X.fillStyle = tg; X.beginPath(); X.ellipse(540, 1050, 500, 130, 0, 0, 7); X.fill();
      // receipt with the group total
      X.save(); X.translate(330, 1030); X.rotate(-.18); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-82, -118, 170, 240); X.fillStyle = '#f7f3ea'; X.fillRect(-90, -128, 170, 240); X.fillStyle = '#1d1d24'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.font = "54px 'Lilita One'"; X.fillText(cfg.pay.icon, -5, -70); X.font = "22px 'Lilita One'"; X.fillStyle = '#6a6a78'; X.fillText('TOTALE', -5, 0); X.fillStyle = '#1d1d24'; X.font = "700 30px 'JB Mono'"; X.fillText(cfg.pay.total, -5, 40); X.restore();
      // Buddy card
      X.save(); X.translate(560, 1050); X.rotate(.12); X.scale(1, .8); cardShape('buddy', 1.1); X.restore();
      // phone face-up, lights up
      X.save(); X.translate(760, 1040); X.rotate(.2); X.scale(1, .82); rr(-58, -105, 116, 210, 18, '#121216', 5); X.fillStyle = lit ? '#163d26' : '#050507'; X.fillRect(-48, -94, 96, 188); if (lit) { X.fillStyle = '#4ade80'; X.font = "28px 'Lilita One'"; X.textAlign = 'center'; X.fillText('+50 €', 0, 0); } X.restore();
      if (lit) { X.save(); X.globalCompositeOperation = 'lighter'; const r = X.createRadialGradient(760, 1030, 10, 760, 1030, 420); r.addColorStop(0, `rgba(80,255,150,${.35 + fl * .4})`); r.addColorStop(1, 'rgba(80,255,150,0)'); X.fillStyle = r; X.fillRect(300, 600, 900, 900); X.restore(); }
      X.restore(); X.setTransform(SC, 0, 0, SC, 0, 0);
      // typed headline + notification
      const head = cfg.head || "C'È UN MOTIVO…", n = Math.floor(clamp((t - Math.max(.05, T.mot - .5)) / .5) * head.length);
      X.save(); X.textAlign = 'center'; X.textBaseline = 'middle'; X.font = "96px 'Anton'"; X.shadowColor = 'rgba(255,214,150,.6)'; X.shadowBlur = 24; X.fillStyle = '#fff3dc'; X.fillText(head.slice(0, n), CX, 300); X.restore();
      if (t > T.gen - .1 && !lit) { X.save(); X.globalAlpha = clamp((t - T.gen + .1) / .2); X.textAlign = 'center'; X.font = "66px 'Lilita One'"; X.fillStyle = '#ff6b6b'; X.fillText(cfg.sub || '…E NON SONO GENEROSO', CX, 430); X.restore(); }
      if (lit) { const k = back(clamp((t - T.gno) / .3), 2.2); X.save(); X.translate(CX, 470); X.scale(k, k); rr(-330, -70, 660, 140, 34, 'rgba(255,255,255,.96)', 0); X.fillStyle = '#6d4bff'; X.beginPath(); X.arc(-260, 0, 38, 0, 7); X.fill(); X.fillStyle = '#fff'; X.font = "40px 'Lilita One'"; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('€', -260, 2);
        X.textAlign = 'left'; X.fillStyle = '#6a6a78'; X.font = "28px 'Lilita One'"; X.fillText('Accredito ricevuto', -200, -24); X.fillStyle = '#16a34a'; X.font = "700 54px 'JB Mono'"; X.fillText('+50,00 €', -200, 22); X.restore(); }
      if (fl > .02) { X.fillStyle = `rgba(200,255,220,${fl * .35})`; X.fillRect(0, 0, W, H); }
    }
    function render(t) {
      let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
      X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
      let c = i === 0 ? [540, lerp(960, 1010, ease(clamp(t / 4.5))), lerp(1, 1.16, ease(clamp(t / 4.5)))] : [540, 960, 1 + u * .012]; L.forEach(l => { const q = t - (l.t0 - .1); if (i > 0 && q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
      const [sx, sy] = shake(t, SHK); c[0] -= sx / c[2]; c[1] -= sy / c[2]; cam(...c);
      if (i === 0) hookScene(t);
      else if (i === 1) { const on = clamp(u / .25); room(...cfg.bg); cfg.props && cfg.props(t, T); X.fillStyle = `rgba(6,5,12,${.75 * (1 - on)})`; X.fillRect(-500, -500, 2080, 2920);
        [[560], [700], [840]].forEach(([x], k) => wolf(x, 1440, .34, { t: t + k, kind: 'gray', armR: [20, 10, 'open'], tilt: -4 }));
        const en = ease(clamp(u / .45)); wolf(lerp(-260, 250, en), 1440, .48, { t, armR: [lerp(10, 82, en), lerp(6, -4, en), 'point'], face: { grin: 1, shades: 1 }, hop: en < 1 ? .3 : 0, gest: .2 });
        X.setTransform(SC, 0, 0, SC, 0, 0); pill(cfg.introPill || 'E CI GUADAGNI ANCHE TU 💰', CX, 300, back(clamp((u - .05) / .3), 2.2), '#16a34a', 56); rays(CX, 300, .35 * on, t, '120,255,160');
        if (t > T.spi - .1) sayBubble('FIDATI 😏', 360, 560, (t - T.spi + .1) / .3, 60, -60); }
      else if (i === 2) { room('#ececf2', '#c9c9d6'); const ph = ease(clamp((u - .1) / .4)); phone(lerp(1200, 600, ph), 880, .62, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
        wolf(240, 1440, .5, { t, armR: [lerp(8, 70, ph), lerp(6, 4, ph), 'point'], face: { grin: 1 }, gest: .3 }); X.setTransform(SC, 0, 0, SC, 0, 0); tag('COME FUNZIONA', CX, 250, A(t, C[2], .25), '#1d1d24', 64); if (t > T.bud - .1) tag('CONTO BUDDY UNICREDIT', CX, 360, A(t, T.bud - .1, .25), '#6d4bff', 46); }
      else if (i === 3) { room('#f4f4f6', '#d6d6de'); const reach = ease(clamp((t - T.cb + .5) / .45)) * (1 - ease(clamp((t - T.cb - .3) / .3))), got = t > T.g50 - .05, ok = t > T.cb + .1;
        if (cfg.payMode === 'pos') { pos(640, 920, 1.1, ok ? 'ok' : 'wait', cfg.pay.total, cfg.posLabel || 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(632, 1180, 16, 300); }
        else phone(610, 860, .7, (w_, h_) => scr(w_, h_, t, T.cb + .1), .03);
        wolf(240, 1440, .5, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 70, reach), 4, 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: { grin: 1 }, hop: got ? .35 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
        if (ok) coinBurst(t, T.cb + .1, 620, 880, 14); X.setTransform(SC, 0, 0, SC, 0, 0); tag(cfg.payTag, CX, 250, A(t, C[3], .25), '#1d1d24', 44);
        if (got) pill('+50 €', CX, 420, back(clamp((t - T.g50 + .05) / .3), 2.2), '#16a34a', 120); }
      else if (i === 4) { room(...cfg.bg); const xs = [560, 700, 840].slice(0, nq); xs.forEach((x, k) => { const tk = T.back + .15 + k * .2, q = clamp((t - tk) / .6); wolf(x - 40, 1440, .34, { t: t + k, kind: 'gray', armR: [lerp(10, 80, Math.min(1, q * 3)), 0, 'open'] });
          if (q > 0 && q < 1) billNote(lerp(x - 40, 300, ease(q)), lerp(1000, 900, q) - Math.sin(q * Math.PI) * 160, .5, q * 4, String(cfg.quote)); });
        wolf(240, 1440, .48, { t, armR: [60, -30, 'open'], face: { grin: 1, shades: t > T.h50 }, gest: .2 });
        X.setTransform(SC, 0, 0, SC, 0, 0); const nb = xs.filter((x, k) => t > T.back + .15 + k * .2 + .6).length; tag((cfg.backTag || 'LE QUOTE') + ': ' + (nb * cfg.quote) + ' / ' + (nq * cfg.quote) + ' €', CX, 250, A(t, C[4], .25), '#1d1d24', 48);
        if (t > T.h50 - .05) { pill(cfg.backPill || '+50 € IN PIÙ', CX, 420, back(clamp((t - T.h50 + .05) / .3), 2.2), '#16a34a', 84); rays(CX, 420, .5, t, '120,255,160'); } }
      else if (i === 5) { room('#e9f7ef', '#bfe6cf'); phone(500, 900, 1.3, (w_, h_) => chatScreen(w_, h_, t, cfg.chatTitle, cfg.chatSub, msgs(t)), 0);
        const n = RE.filter(x => t > x).length; X.setTransform(SC, 0, 0, SC, 0, 0); tag('PASSA IL CODICE NEL GRUPPO', CX, 230, A(t, C[5], .25), '#6d4bff', 46); if (n > 0) bigNum('+' + (n * 50) + ' €', CX, 360, 96, '#16a34a', 30, back(clamp((t - RE[n - 1]) / .25), 2.4));
        cam(540, 960, 1); wolf(150, 1460, .36, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: 1 } }); }
      else { room('#2a1f4a', '#120c24', 1440, 'rgba(255,255,255,.05)'); wolf(200, 1440, .45, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 }, gest: .4 }); X.setTransform(SC, 0, 0, SC, 0, 0); endCTA(t, C[6], T.info, 470, 760); }
      X.setTransform(SC, 0, 0, SC, 0, 0); bigCaps(t, G, cfg.KEY, 1250, 104); vig(.3);
      const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .3})`; X.fillRect(0, 0, W, H); }
    }
    const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
    at(0, 'drone', .7); for (let k = .15; k < T.gno - .2; k += .78) at(k, 'heart', .8); at(T.mot - .5, 'type'); at(T.gen - .1, 'sting', .5); at(T.gno - .6, 'riser', .6); at(T.gno, 'notif'); at(T.gno + .05, 'cash'); at(T.gno + .05, 'boom', .6); at(T.intro, 'boing', .6); at(T.spi - .1, 'pop'); C.slice(1).forEach(x => at(x, 'whoosh'));
    at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50 - .05, 'boom'); at(T.g50, 'cash');
    [0, 1, 2].slice(0, nq).forEach(k => { at(T.back + .15 + k * .2, 'swoosh'); at(T.back + .75 + k * .2, 'coin'); }); at(T.h50 - .05, 'cash'); at(T.h50, 'boom');
    at(T.pas - .1, 'notif'); RE.forEach(x => { at(x, 'notif', .6); at(x + .05, 'coin'); });
    at(C[6] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
    finish(TL.dur, render, EV);
  });
}

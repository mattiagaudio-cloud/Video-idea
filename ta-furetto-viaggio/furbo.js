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
    const T = { move: w(0, cfg.moveRe), spi: w(0, /spiego/), gua: w(0, /guadagnerai/), bud: w(1, /Buddy/), cod: w(1, /codice/), poi: w(1, /Poi/), cb: w(1, /carta/), g50: w(1, /cinquanta/), back: L[2].t0, h50: w(2, /cinquanta/), pas: w(3, /passi/), ami: w(3, /amico/), alt: w(3, /altri/), end: L[4].t0, info: w(4, /INFO/) };
    const C = [0, L[1].t0 - .08, T.poi - .1, T.back - .08, L[3].t0 - .08, T.end - .08];
    const SHK = [[T.cb + .1, 12], [T.g50, 16, .4], [T.h50, 16, .4]];
    const RE = [T.ami - .1, T.ami + .25, T.alt - .1, T.alt + .2].slice(0, cfg.replies.length);
    const msgs = t => [{ t: T.pas - .1, text: cfg.chatMsg + ' ' + CODE, me: true }, ...cfg.replies.map(([n, s, col], k) => ({ t: RE[k], text: s, from: n, col }))];
    const scr = payScreen(cfg.pay), nq = cfg.nq || 3;
    function render(t) {
      let i = 0; for (let k = 0; k < C.length; k++) if (t >= C[k]) i = k; const u = t - C[i];
      X.setTransform(SC, 0, 0, SC, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
      let c = [540, 960, 1 + u * .012]; L.forEach(l => { const q = t - (l.t0 - .1); if (q > 0 && q < .5) c[2] *= 1 + .05 * Math.exp(-q * 8); });
      const [sx, sy] = shake(t, SHK); c[0] -= sx / c[2]; c[1] -= sy / c[2]; cam(...c);
      if (i === 0) { room(...cfg.bg); cfg.props && cfg.props(t, T);
        [[540, '#e0232c'], [680, '#16a34a'], [820, '#f59e0b']].forEach(([x], k) => wolf(x, 1440, .34, { t: t + k, kind: 'gray', armR: t > T.move ? [40, -20, 'open'] : [20, 10, 'open'], tilt: t > T.move ? -6 : 0 }));
        const up = t > T.move - .1; wolf(230, 1440, .48, { t, armR: up ? [175, -10, 'open'] : [8, 6, 'open'], face: { grin: 1, shades: 1 }, hop: up ? .25 : 0 });
        X.setTransform(SC, 0, 0, SC, 0, 0); tag(cfg.hookTag, CX, 250, A(t, .05, .25), cfg.hookCol || '#1e40af', 54); if (up) sayBubble(cfg.bubble, 330, 560, (t - T.move + .1) / .3, 56, -60); if (t > T.spi - .1) pill('ECCO PERCHÉ 👇', CX, 380, back(clamp((t - T.spi + .1) / .3), 2.2), '#e0232c', 48); else if (t > T.gua - .1) pill('E CI GUADAGNI 💰', CX, 380, back(clamp((t - T.gua + .1) / .3), 2.2), '#16a34a', 56); }
      else if (i === 1) { room('#ececf2', '#c9c9d6'); const ph = ease(clamp((u - .1) / .4)); phone(lerp(1200, 600, ph), 880, .62, (w_, h_) => codeScreen(w_, h_, t, T.cod, CODE), -.04);
        wolf(240, 1440, .5, { t, armR: [lerp(8, 70, ph), lerp(6, 4, ph), 'point'], face: { grin: 1 }, gest: .3 }); X.setTransform(SC, 0, 0, SC, 0, 0); tag('PRIMA', CX, 250, A(t, C[1], .25), '#1d1d24', 64); if (t > T.bud - .1) tag('CONTO BUDDY UNICREDIT', CX, 360, A(t, T.bud - .1, .25), '#6d4bff', 46); }
      else if (i === 2) { room('#f4f4f6', '#d6d6de'); const reach = ease(clamp((t - T.cb + .5) / .45)) * (1 - ease(clamp((t - T.cb - .3) / .3))), got = t > T.g50 - .05, ok = t > T.cb + .1;
        if (cfg.payMode === 'pos') { pos(640, 920, 1.1, ok ? 'ok' : 'wait', cfg.pay.total, cfg.posLabel || 'TOTALE'); X.fillStyle = '#2a2a2e'; X.fillRect(632, 1180, 16, 300); }
        else phone(610, 860, .7, (w_, h_) => scr(w_, h_, t, T.cb + .1), .03);
        wolf(240, 1440, .5, { t, armR: got ? [150, 20, 'fist'] : [lerp(8, 70, reach), 4, 'fist'], armL: got ? [150, 20, 'fist'] : undefined, face: { grin: 1 }, hop: got ? .35 : 0, hold: reach > .05 ? () => { X.rotate(-1.4); X.translate(0, 70); cardShape('buddy', .8); } : null });
        if (ok) coinBurst(t, T.cb + .1, 620, 880, 14); X.setTransform(SC, 0, 0, SC, 0, 0); tag(cfg.payTag, CX, 250, A(t, C[2], .25), '#1d1d24', 44);
        if (got) pill('+50 €', CX, 420, back(clamp((t - T.g50 + .05) / .3), 2.2), '#16a34a', 120); }
      else if (i === 3) { room(...cfg.bg); const xs = [560, 700, 840].slice(0, nq); xs.forEach((x, k) => { const tk = T.back + .15 + k * .2, q = clamp((t - tk) / .6); wolf(x - 40, 1440, .34, { t: t + k, kind: 'gray', armR: [lerp(10, 80, Math.min(1, q * 3)), 0, 'open'] });
          if (q > 0 && q < 1) billNote(lerp(x - 40, 300, ease(q)), lerp(1000, 900, q) - Math.sin(q * Math.PI) * 160, .5, q * 4, String(cfg.quote)); });
        wolf(240, 1440, .48, { t, armR: [60, -30, 'open'], face: { grin: 1, shades: t > T.h50 }, gest: .2 });
        X.setTransform(SC, 0, 0, SC, 0, 0); const nb = xs.filter((x, k) => t > T.back + .15 + k * .2 + .6).length; tag((cfg.backTag || 'LE QUOTE') + ': ' + (nb * cfg.quote) + ' / ' + (nq * cfg.quote) + ' €', CX, 250, A(t, C[3], .25), '#1d1d24', 48);
        if (t > T.h50 - .05) { pill(cfg.backPill || '+50 € IN PIÙ', CX, 420, back(clamp((t - T.h50 + .05) / .3), 2.2), '#16a34a', 84); rays(CX, 420, .5, t, '120,255,160'); } }
      else if (i === 4) { room('#e9f7ef', '#bfe6cf'); phone(500, 900, 1.3, (w_, h_) => chatScreen(w_, h_, t, cfg.chatTitle, cfg.chatSub, msgs(t)), 0);
        const n = RE.filter(x => t > x).length; X.setTransform(SC, 0, 0, SC, 0, 0); tag('PASSA IL CODICE NEL GRUPPO', CX, 230, A(t, C[4], .25), '#6d4bff', 46); if (n > 0) bigNum('+' + (n * 50) + ' €', CX, 360, 96, '#16a34a', 30, back(clamp((t - RE[n - 1]) / .25), 2.4));
        cam(540, 960, 1); wolf(150, 1460, .36, { t, armR: [42, -84, 'fist'], armL: [42, -84, 'fist'], face: { grin: 1, shades: 1 } }); }
      else { room('#2a1f4a', '#120c24', 1440, 'rgba(255,255,255,.05)'); wolf(200, 1440, .45, { t, armR: [80, 6, 'point'], face: { grin: 1, shades: 1 }, gest: .4 }); X.setTransform(SC, 0, 0, SC, 0, 0); endCTA(t, C[5], T.info, 470, 760); }
      X.setTransform(SC, 0, 0, SC, 0, 0); bigCaps(t, G, cfg.KEY, 1250, 104); vig(.3);
      const tr = t - C[i]; if (i > 0 && tr < .1) { X.fillStyle = `rgba(255,255,255,${(1 - tr / .1) * .3})`; X.fillRect(0, 0, W, H); }
    }
    const EV = [], at = (t, type, v) => EV.push({ t: +t.toFixed(3), type, ...(v !== undefined ? { v } : {}) });
    at(0, 'whoosh'); at(.05, 'pop'); at(T.move - .1, 'boing', .6); at(T.gua - .1, 'cash'); at(T.spi - .1, 'pop'); C.slice(1).forEach(x => at(x, 'whoosh'));
    at(T.bud - .1, 'pop'); for (let k = 0; k < CODE.length; k += 2) at(T.cod + k * .04, 'click'); at(T.cod + CODE.length * .04, 'ding'); at(T.cb + .1, 'ok'); at(T.cb + .15, 'cash'); at(T.g50 - .05, 'boom'); at(T.g50, 'cash');
    [0, 1, 2].slice(0, nq).forEach(k => { at(T.back + .15 + k * .2, 'swoosh'); at(T.back + .75 + k * .2, 'coin'); }); at(T.h50 - .05, 'cash'); at(T.h50, 'boom');
    at(T.pas - .1, 'notif'); RE.forEach(x => { at(x, 'notif', .6); at(x + .05, 'coin'); });
    at(C[5] + .1, 'pop'); at(T.info - .25, 'pop'); for (let k = 0; k < 4; k++) at(T.info + k * .08, 'click'); at(T.info + .45, 'notif');
    finish(TL.dur, render, EV);
  });
}

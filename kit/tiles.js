// Finished tiles on the base map: loads each one's data when you come near, swaps the old ground, buildings, trees and
// street items inside it for the detailed ones, and puts the old ones back when you leave. Needs the kit (kit/*.js).
(function (L) {
  'use strict';
  const MAX = 12, T = L.tileMap = { list: [], on: new Map(), busy: null, ready: false, boot: false, bytes: 0, raw: new Map() };
  // ---- the old ground and roads are not drawn inside a loaded tile
  for (const k of ['GROUND_FRAG', 'ROAD_FRAG']) {
    const cut = `for (int i = 0; i < ${MAX}; i++) { vec4 c = l3cuts[i]; if (vWorld.x > c.x && vWorld.x < c.z && vWorld.z > c.y && vWorld.z < c.w) discard; }`;
    L[k] = L[k].replace('void main() {', `uniform vec4 l3cuts[${MAX}];\nvoid main() {\n` + (k === 'GROUND_FRAG' ? '#ifdef TERRAIN\n' + cut + '\n#endif\n' : cut + '\n'));
  }
  const none = () => new THREE.Vector4(1e9, 1e9, -1e9, -1e9), cuts = Array.from({ length: MAX }, none), init = L.initRenderer;
  L.initRenderer = meta => { init(meta); L.U.l3cuts = { value: cuts }; };
  const inR = (x, z, c, m = 0) => x >= c[0] - m && x <= c[2] + m && z >= c[1] - m && z <= c[3] + m;      // the border itself counts: an old tree exactly on it belonged to neither tile and stayed
  const isTile = o => { for (; o; o = o.parent) if (o.name && o.name.startsWith('tile ')) return true; return false; };
  const boxOf = m => { const u = m.userData; if (!u.l3box) { const p = m.geometry.attributes.position, s = m.scale, b = [1e9, 1e9, -1e9, -1e9]; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * s.x, z = p.getZ(i) * s.z; if (x < b[0]) b[0] = x; if (z < b[1]) b[1] = z; if (x > b[2]) b[2] = x; if (z > b[3]) b[3] = z; } u.l3box = b; } return u.l3box; };
  // which triangles of a base mesh to hide: listed now, taken out when `acts` run; `undo` puts them back
  // Only the changed stretches of a list go to the graphics card again: these lists are up to 100 MB long and sending one whole stops the page.
  const resend = (o, at, idx, n) => { idx.sort((a, b) => a - b); let from = -1, to = 0; const go = () => { if (from < 0) return; at.updateRange.offset = from; at.updateRange.count = to - from; at.needsUpdate = true; prime(o, true); if (at.updateRange.count !== -1) { at.updateRange.offset = 0; at.updateRange.count = -1; at.needsUpdate = true; } }; for (const i of idx) { if (from >= 0 && i - to > 60000) { go(); from = -1; } if (from < 0) from = i; to = i + n; } go(); };
  const drop = (m, area, test, undo, acts) => {
    const bb = boxOf(m); if (bb[0] > area[2] || bb[2] < area[0] || bb[1] > area[3] || bb[3] < area[1]) return;
    const p = m.geometry.attributes.position, ix = m.geometry.index, s = m.scale, keep = [];
    if (!ix) {
      for (let i = 0; i < p.count; i += 3) if (test(p.getX(i) * s.x, p.getZ(i) * s.z)) for (let q = 0; q < 3; q++) keep.push(i + q, p.getX(i + q), p.getY(i + q), p.getZ(i + q));
      if (keep.length) acts.push(() => { const all = []; for (let k = 0; k < keep.length; k += 4) { p.setXYZ(keep[k], 0, -99, 0); all.push(keep[k] * 3); } resend(m, p, all, 3); undo.push(() => { for (let k = 0; k < keep.length; k += 4) p.setXYZ(keep[k], keep[k + 1], keep[k + 2], keep[k + 3]); resend(m, p, all, 3); }); });
      return;
    }
    const a = ix.array;
    for (let i = 0; i < a.length; i += 3) {
      const u = a[i], v = a[i + 1], w = a[i + 2]; if (u === v) continue;
      if (test((p.getX(u) + p.getX(v) + p.getX(w)) / 3 * s.x, (p.getZ(u) + p.getZ(v) + p.getZ(w)) / 3 * s.z)) keep.push(i, v, w);
    }
    if (keep.length) acts.push(() => { const all = []; for (let k = 0; k < keep.length; k += 3) { a[keep[k] + 1] = a[keep[k] + 2] = a[keep[k]]; all.push(keep[k]); } resend(m, ix, all, 3); undo.push(() => { for (let k = 0; k < keep.length; k += 3) { a[keep[k] + 1] = keep[k + 1]; a[keep[k] + 2] = keep[k + 2]; } resend(m, ix, all, 3); }); });
  };
  const clearBase = async (spec, undo, rest) => { const acts = [];
    const c = spec.cut, IP = L.kitParts.inPoly, near = [c[0] - 60, c[1] - 60, c[2] + 60, c[3] + 60], inC = (x, z) => inR(x, z, c), gone = (x, z) => inR(x, z, near) && spec.remove.some(r => IP(x, z, r));
    for (const m of L.bMeshes) { drop(m, near, gone, undo, acts); await rest(); }
    // the old deck stays: the shader hides it inside the block, and its pieces across the border are what carries you out of the block (taking them away left a hole 2.5 m wide)
    for (const m of [L.fenceMesh, L.bridgeMesh]) if (m && m.geometry.index) { drop(m, c, inC, undo, acts); await rest(); }
    if (L.streetGroup) L.streetGroup.traverse(o => { if (o.isMesh && !o.isInstancedMesh) drop(o, c, inC, undo, acts); });
    return () => { for (const f of acts) f();
    const seen = new Set();
    L.scene.traverse(o => {
      if (!o.isInstancedMesh || o === L.carMesh || o.userData.nearCopy || seen.has(o.instanceMatrix) || isTile(o)) return; seen.add(o.instanceMatrix);
      const a = o.instanceMatrix.array, keep = [];
      for (let i = 0; i < a.length; i += 16) if (a[i + 13] > -90 && inR(a[i + 12], a[i + 14], c)) { keep.push([i, a.slice(i, i + 16)]); a.fill(0, i, i + 12); a[i + 13] = -99; }
      if (keep.length) { const at = o.instanceMatrix, all = keep.map(q => q[0]); resend(o, at, all.slice(), 16); undo.push(() => { for (const [i, m] of keep) a.set(m, i); resend(o, at, all.slice(), 16); }); }
    });
    }; };

  // ---- what your feet and shoulders meet inside a tile: ground sheets, ramps, walls, posts and trunks, in 4 m cells
  const CELL = 4, POST = { tree: t => Math.min((t.tr || .14) * 1.15, .5), power: () => .2, lamp: () => .13, bollard: () => .12, post: () => .07, drum: t => t.r || .42, pot: t => t.r || .5, planter: t => Math.min(t.w || 1.9, t.d || 1.9) / 2, wbin: () => .32, binbox: () => .55, postbox: () => .4, booth: () => .55, table: () => .5, hightable: () => .35, mbox: t => Math.min(.45, Math.max(t.w || .4, t.d || .2) / 2 + .03), sbox: () => .4, kiosk: () => .5 };
  const KIND = m => /grass|mulch|verge|soil|lawn/.test(m) ? 0 : /gravel/.test(m) ? 2 : /^concrete|^paver|^herring|^brick/.test(m) ? 4 : 1;      // what the car's tyres are on (site/base.html, KIND_GRIP); 6 = a bridge deck
  const footing = spec => {
    const c = spec.cut, w = Math.ceil((c[2] - c[0]) / CELL), h = Math.ceil((c[3] - c[1]) / CELL), G = Array.from({ length: w * h }, () => ({ s: [], w: [], p: [] })), H = spec.height;
    const span = (x0, z0, x1, z1, f) => { const cl = (v, m) => Math.max(0, Math.min(m - 1, v)); if (x1 < c[0] || x0 > c[2] || z1 < c[1] || z0 > c[3]) return; for (let j = cl(Math.floor((z0 - c[1]) / CELL), h); j <= cl(Math.floor((z1 - c[1]) / CELL), h); j++) for (let i = cl(Math.floor((x0 - c[0]) / CELL), w); i <= cl(Math.floor((x1 - c[0]) / CELL), w); i++) f(G[j * w + i]); };
    const level = (x, z) => { const fx = Math.min(H.w - 1.001, Math.max(0, (x - H.x0) / H.s)), fz = Math.min(H.h - 1.001, Math.max(0, (z - H.z0) / H.s)), i = fx | 0, j = fz | 0, a = fx - i, b = fz - j, v = H.v, k = j * H.w + i; return (v[k] * (1 - a) + v[k + 1] * a) * (1 - b) + (v[k + H.w] * (1 - a) + v[k + H.w + 1] * a) * b; };
    const sheet = (poly, holes, lift, m) => { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const p of poly) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } const s = { poly, holes, lift, k: KIND(m) }; span(x0, z0, x1, z1, q => q.s.push(s)); };
    for (const g of spec.ground) sheet(g.poly, g.holes || [], g.lift || 0, g.m);
    for (const t of spec.things) {
      if (t.k === 'slab' && t.p && t.p.length > 2) {                       // ramps and steps: walkable where they are not steep
        const [a, b, d] = t.p, ux = b[0] - a[0], uy = b[2] - a[2], uz = b[1] - a[1], vx = d[0] - a[0], vy = d[2] - a[2], vz = d[1] - a[1], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz);
        if (l > 1e-6 && Math.abs(ny) / l > .7) sheet(t.p.map(q => [q[0], q[1]]), [], { x: a[0], z: a[1], y: a[2], gx: -nx / ny, gz: -nz / ny });
      // covers and low boxes under .35 m are stepped over
      } else if (POST[t.k] && t.x !== undefined && !(t.h < .35) && !(t.k === 'mbox' && t.v > 2.2)) {      // boxes hung high on a pole do not stop anyone below
        const r = POST[t.k](t); span(t.x - r - .5, t.z - r - .5, t.x + r + .5, t.z + r + .5, q => q.p.push([t.x, t.z, r])); }
    }
    // walls stop you by their height above the ground where you stand; open gateways and dark openings (garages, undercrofts) let you in as far as they are drawn
    const seg = (a, e, y0, y1) => span(Math.min(a[0], e[0]) - .5, Math.min(a[1], e[1]) - .5, Math.max(a[0], e[0]) + .5, Math.max(a[1], e[1]) + .5, q => q.w.push([a[0], a[1], e[0], e[1], y0, y1]));
    for (const b of spec.buildings) for (const W of b.walls || []) {
      const top = Array.isArray(W.top) ? Math.max(...W.top.map(q => q[1])) : W.top, y0 = W.y0 === undefined ? b.y0 : W.y0, a = W.a, e = W.b, len = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1, ux = (e[0] - a[0]) / len, uz = (e[1] - a[1]) / len, p = (u, w) => [a[0] + ux * u - uz * w, a[1] + uz * u + ux * w], lo = y0 + (W.bot || 0), hi = y0 + top;
      const ways = (W.items || []).filter(i => { if (i.k !== 'open' && i.k !== 'void' || i.r[1] - i.r[0] < .8) return false; const m = p((i.r[0] + i.r[1]) / 2, .3), g = level(m[0], m[1]) - y0; return i.r[2] < g + .6 && i.r[3] > g + 1.75; }).sort((q, w) => q.r[0] - w.r[0]);
      let u = 0; for (const i of ways) { if (i.r[0] > u + .02) seg(p(u, 0), p(i.r[0], 0), lo, hi); u = Math.max(u, i.r[1]);
        if (i.k === 'void') { const d = -Math.max(.5, !i.inside || i.inside === 'dark' ? (i.deep || 4) - .1 : .7), h = y0 + i.r[3] + .5; seg(p(i.r[0], 0), p(i.r[0], d), lo, h); seg(p(i.r[0], d), p(i.r[1], d), lo, h); seg(p(i.r[1], d), p(i.r[1], 0), lo, h); } }
      if (len > u + .02) seg(p(u, 0), e, lo, hi);
    }
    // bridge decks and raised paths: `walk` names the materials you can stand on, `rails` the barriers and fences that hold you
    for (const b of spec.buildings) {
      for (const r of b.rails || []) seg([r[0], r[1]], [r[2], r[3]], r[4], r[5]);
      if (b.walk) for (const r of b.roofs || []) if (r.tris && b.walk.includes(r.m)) for (const t of r.tris) { const [p, q, o] = t, ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = o[0] - p[0], vy = o[1] - p[1], vz = o[2] - p[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < 1e-4 || Math.abs(ny) / l < .7) continue;
        const d = [p[0], p[2], q[0], q[2], o[0], o[2], p[1], -nx / ny, -nz / ny]; span(Math.min(p[0], q[0], o[0]) - .03, Math.min(p[2], q[2], o[2]) - .03, Math.max(p[0], q[0], o[0]) + .03, Math.max(p[2], q[2], o[2]) + .03, g => (g.d = g.d || []).push(d)); }
    }
    const inT = (x, z, d) => { let pos = 0, neg = 0; for (let i = 0; i < 6; i += 2) { const j = (i + 2) % 6, ex = d[j] - d[i], ez = d[j + 1] - d[i + 1], c = (ex * (z - d[i + 1]) - ez * (x - d[i])) / (Math.hypot(ex, ez) || 1); if (c > .02) pos = 1; else if (c < -.02) neg = 1; } return !(pos && neg); };      // 2 cm of grace, so no hairline between two pieces lets you through
    const deck = (x, z, yRef, y) => { for (const d of at(x, z).d || []) { const h = d[6] + (x - d[0]) * d[7] + (z - d[1]) * d[8]; if (h > y && h < yRef + .55 && inT(x, z, d)) y = h; } return y; };
    const IP = L.kitParts.inPoly, at = (x, z) => G[Math.max(0, Math.min(h - 1, Math.floor((z - c[1]) / CELL))) * w + Math.max(0, Math.min(w - 1, Math.floor((x - c[0]) / CELL)))];
    const F = { at, level, k: 0, y: (x, z, yRef) => { const y0 = level(x, z); let best = -1; F.k = 0; for (const s of at(x, z).s) { const l = typeof s.lift === 'number' ? s.lift : s.lift.y + (x - s.lift.x) * s.lift.gx + (z - s.lift.z) * s.lift.gz; if (l > best && y0 + l < yRef + .55 && IP(x, z, s.poly) && !s.holes.some(o => IP(x, z, o))) { best = l; F.k = s.k; } } const g = y0 + Math.max(best, 0), t = deck(x, z, yRef, g); if (t > g) F.k = 6; return t; } }; return F;
  };

  // ---- loading and unloading
  const gap = (t, x, z) => Math.hypot(Math.max(t.cut[0] - x, 0, x - t.cut[2]), Math.max(t.cut[1] - z, 0, z - t.cut[3]));
  const recut = () => { if (L.drive && L.drive.regrid) L.drive.regrid(); let i = 0; for (const t of T.on.values()) cuts[i++].set(t.cut[0], t.cut[1], t.cut[2], t.cut[3]); for (; i < MAX; i++) cuts[i].copy(none()); };
  const note = s => { const n = L.$('wkMsg'); if (n) { n.textContent = s || ''; n.hidden = !s; } };
  // A tile is built in pieces of 40 m, nearest first, with a pause after each, so the view keeps moving; pieces out of sight are not drawn.
  const P = 40, UNCUT = /^(power|wire|cable|lamp|street|dummy)$/, mid = q => { const a = q.poly || q.line || q.p || (q.walls && q.walls.map(w => w.a)); if (q.x !== undefined) return [q.x, q.z]; if (!a || !a.length || !Array.isArray(a[0])) return null; let x = 0, z = 0; for (const p of a) { x += p[0]; z += p[1]; } return [x / a.length, z / a.length]; };
  const piecesOf = spec => {
    const c = spec.cut, M = new Map(), put = (kind, list, q, m) => { const i = m ? Math.max(0, Math.min(3, Math.floor((m[0] - c[0]) / P))) : 1, j = m ? Math.max(0, Math.min(3, Math.floor((m[1] - c[1]) / P))) : 1, k = m ? kind + i + j : kind + 'all'; let e = M.get(k); if (!e) M.set(k, e = { kind, c: m ? [c[0] + (i + .5) * P, c[1] + (j + .5) * P] : [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2], s: { tile: spec.tile, cut: spec.cut, height: spec.height, buildings: [], ground: [], kerbs: [], lines: [], things: [], remove: [] } }); e.s[list].push(q); };
    for (const b of spec.buildings) put('b', 'buildings', b, mid(b)); for (const k of ['ground', 'kerbs', 'lines']) for (const q of spec[k]) put('g', k, q, mid(q));
    for (const t of spec.things) put(t.k === 'tree' || t.k === 'sapling' ? 't' : t.k === 'slab' || t.k === 'course' ? 'g' : UNCUT.test(t.k) ? 'w' : 'o', 'things', t, UNCUT.test(t.k) ? null : mid(t));
    const out = [], heavy = { b: b => 6 + (b.walls || []).reduce((n, w) => n + 3 + (w.items || []).length, 0), t: () => 60 };       // split heavy pieces, so no single one holds the page up for long
    for (const e of M.values()) { const list = e.kind === 'b' ? 'buildings' : 'things', f = heavy[e.kind]; if (!f) { out.push(e); continue; } let cur = null, n = 0; for (const q of e.s[list]) { const w = f(q); if (!cur || n + w > 180) { cur = { kind: e.kind, c: e.c, s: Object.assign({}, e.s, { [list]: [] }) }; out.push(cur); n = 0; } cur.s[list].push(q); n += w; } }
    return out;
  };
  const REACH = { b: 1e9, g: 420, w: 260, t: 420, o: 130 }, box = new THREE.Box3(), bb = new THREE.Box3(), mx = new THREE.Matrix4(), v = new THREE.Vector3();
  const finish = (g, e) => {                                             // where the piece is, and leaves in mixed order so a far crown can be drawn with fewer
    box.makeEmpty(); g.traverse(o => { if (!o.isMesh) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      if (o.isInstancedMesh) { const a = o.instanceMatrix.array, n = o.count, N = a.length / 16; for (let i = 0; i < n; i += 7) box.expandByPoint(v.set(a[i * 16 + 12], a[i * 16 + 13], a[i * 16 + 14]));
        const sets = [[a, 16]]; if (o.instanceColor) sets.push([o.instanceColor.array, 3]); for (const k in o.geometry.attributes) { const q = o.geometry.attributes[k]; if (q.isInstancedBufferAttribute) sets.push([q.array, q.itemSize]); }
        let r = 12345; for (let i = n - 1; i > 0; i--) { r = (r * 1103515245 + 12345) & 0x7fffffff; const j = r % (i + 1); for (const [q, w] of sets) for (let k = 0; k < w; k++) { const t = q[i * w + k]; q[i * w + k] = q[j * w + k]; q[j * w + k] = t; } }
        o.userData.full = n; (e.leaf = e.leaf || []).push(o); void N;
      } else box.union(bb.copy(o.geometry.boundingBox)); });
    const s = box.getBoundingSphere(new THREE.Sphere()); s.radius += 2; g.traverse(o => { if (o.isMesh) patient(o); }); e.sphere = s; e.group = g; e.bytes = weigh(g); T.bytes += e.bytes; };
  const pause = () => new Promise(f => { const c = new MessageChannel(); c.port1.onmessage = f; if (T.boot) return c.port2.postMessage(0); requestAnimationFrame(() => c.port2.postMessage(0)); setTimeout(f, 250); });
  let since = 0; const rest = async () => { if (performance.now() - since > (T.boot ? 40 : 6)) { await pause(); since = performance.now(); } };      // behind the loading screen longer steps are fine
  // memory: what a piece holds on the graphics card; the page's own copy goes once it is there
  const weigh = g => { let n = 0; g.traverse(o => { if (!o.isMesh) return; const G = o.geometry; if (!G.boundingSphere) G.computeBoundingSphere(); for (const a of [G.index, o.instanceMatrix, o.instanceColor, ...Object.values(G.attributes)]) if (a && !a.l3n) { a.l3n = 1; n += a.array.byteLength; if (!window.__keepShapes) a.onUpload(function () { this.array = null; }); } }); return n; };
  // Sent to the graphics card before it is seen: shapes, pictures and shaders of a mesh, by drawing one triangle of it on a hidden point
  let pf = -1, ms = 0, mb = 0; const patient = o => { const P = o.userData.pics, own = o.onBeforeRender, live = L.kitPics && L.kitPics.live; if (!P || !live || !P[0].own) return; o.userData.sign = true;
    o.onBeforeRender = (r, sc, cam, g, used, gr) => { if (used !== o.material) return; const f = r.info.render.frame, cold = P.filter(t => !live.has(t)); if (f !== pf) { pf = f; ms = mb = 0; } if (cold.length && !T.boot && (ms > 5 || mb > 8)) { g.drawRange.count = 0; T.wait = true; return; } const t0 = performance.now(); own.call(o, r, sc, cam, g, used, gr); if (cold.length) { ms += performance.now() - t0; for (const t of cold) mb += t.mb; } g.drawRange.count = Infinity; }; };
  let stage = null; const quiet = () => {}, prime = (o, far) => { const own = Object.prototype.hasOwnProperty.call(o, 'onBeforeRender') ? o.onBeforeRender : null; if (far) o.onBeforeRender = quiet; const r = L.renderer, g = o.geometry, c = o.frustumCulled, n = g.drawRange.count; if (!stage) { const s = new THREE.Scene(), t = new THREE.WebGLRenderTarget(4, 4); t.texture.encoding = r.outputEncoding; s.fog = L.scene.fog; const lights = L.scene.children.filter(q => q.isLight).map(q => q.clone()); for (const q of lights) s.add(q); stage = { s, t, lights, cam: new THREE.PerspectiveCamera(60, 1, .1, 10) }; stage.cam.layers.enable(1); }
    const info = r.info, keep = Object.assign({}, info.render); info.autoReset = false; const old = r.getRenderTarget(), ic = o.isInstancedMesh ? o.count : 0; o.frustumCulled = false; g.drawRange.count = 3; if (ic) o.count = 1; stage.s.children = stage.lights.concat(o); r.setRenderTarget(stage.t); try { r.render(stage.s, stage.cam); } finally { info.autoReset = true; keep.frame = info.render.frame; Object.assign(info.render, keep); r.setRenderTarget(old); o.frustumCulled = c; g.drawRange.count = n; if (ic) o.count = ic; if (far) { if (own) o.onBeforeRender = own; else delete o.onBeforeRender; } stage.s.children = stage.lights.slice(); } };
  const mem = navigator.deviceMemory || 0, LIMIT = () => window.__limit || (L.light ? 330e6 : mem >= 8 ? 1000e6 : mem >= 4 ? 600e6 : mem ? 330e6 : 700e6);      // what this device may hold of the detailed blocks
  const fr = new THREE.Frustum();
  // which pieces are drawn: 'eye' for the picture, 'sun' for the shadow map, 'sky' for the light from above
  T.show = (how, x, z, R) => {
    if (how === 'eye') { mx.multiplyMatrices(L.camera.projectionMatrix, L.camera.matrixWorldInverse); fr.setFromProjectionMatrix(mx); }
    if (T.lost) return; if (T.wait) { T.wait = false; setTimeout(L.draw, 0); } const cam = L.camera.position, far = T.far || 1;
    for (const t of T.on.values()) for (const e of t.pieces) { if (!e.group) continue; if (!t.live) { e.group.visible = false; continue; } const s = e.sphere, d = how === 'eye' ? Math.max(0, s.center.distanceTo(cam) - s.radius) : Math.max(0, Math.hypot(s.center.x - x, s.center.z - z) - s.radius);
      e.group.visible = how === 'eye' ? d < REACH[e.kind] * far && fr.intersectsSphere(s) : d < R; if (e.leaf) for (const o of e.leaf) o.count = Math.ceil(o.userData.full * (how !== 'eye' || d < 45 ? 1 : d < 110 ? .7 : .42)); } };
  // a tile file is a grey picture whose pixels are the letters of its description (tools/packtile.py): read exactly, not through a canvas, which some browsers blur on purpose
  const unpack = async buf => {
    const v = new DataView(buf), parts = []; let i = 8, w = 0, h = 0;
    while (i < buf.byteLength) { const n = v.getUint32(i), k = v.getUint32(i + 4); if (k === 0x49484452) { w = v.getUint32(i + 8); h = v.getUint32(i + 12); } if (k === 0x49444154) parts.push(new Uint8Array(buf, i + 8, n)); i += 12 + n; }
    let raw; if (typeof DecompressionStream !== 'undefined') raw = new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
    else { let n = 0; for (const q of parts) n += q.length; const all = new Uint8Array(n); n = 0; for (const q of parts) { all.set(q, n); n += q.length; } raw = L.inflateJS(all, (w + 1) * h); }      // older browsers: the page unpacks it itself
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) out.set(raw.subarray(y * (w + 1) + 1, (y + 1) * (w + 1)), y * w);
    return new TextDecoder().decode(out);
  };
  // every description is fetched once, before the first step, and kept packed
  const get = async (t, say) => { if (T.raw.has(t.id)) return T.raw.get(t.id); const r = await fetch(t.file); if (!r.ok) throw new Error('HTTP ' + r.status); const b = await r.arrayBuffer(); T.raw.set(t.id, b); if (say) say(); return b; };
  // A block is built out of sight, in small steps; when it is complete the old ground and houses go and it appears, in one frame.
  const load = async t => {
    T.busy = t.id; if (!T.boot) note('Loading ' + t.name); since = performance.now(); const undo = [];
    try {
      const text = await unpack(await get(t)); await pause(); const spec = JSON.parse(text); await pause(); since = performance.now();
      const pieces = piecesOf(spec); await rest(); const foot = footing(spec); await rest(); const swap = await clearBase(spec, undo, rest);
      const at = () => L.walk && L.walk.on ? L.walk.S : L.controls.target, bake = L.bakeSky, near = () => { const a = at(); pieces.sort((q, w) => Math.hypot(q.c[0] - a.x, q.c[1] - a.z) - Math.hypot(w.c[0] - a.x, w.c[1] - a.z)); return pieces.find(q => !q.group && !q.bad); };
      const me = { cut: spec.cut, spec, undo, pieces, foot, live: false }; T.on.set(t.id, me); let n = 0;
      for (let e; (e = near());) { L.bakeSky = () => {}; const dirty = L.shadowDirty; try { const g = L.buildTile(e.s); finish(g, e); g.visible = false; } catch (x) { e.bad = true; if (L.diag && L.diag.problem) L.diag.problem('Tile ' + t.id + ', a piece failed: ' + x.message); } finally { L.bakeSky = bake; L.shadowDirty = dirty; } e.s = null; n++; if (T.said) T.said(t, .7 * n / pieces.length); else note('Building ' + t.name + ' ' + Math.round(100 * n / pieces.length) + '%'); await rest(); if (!T.boot) L.draw(); }
      { const all = [], a = at(); for (const e of pieces) if (e.group) e.group.traverse(o => { if (o.isMesh) all.push([o.isInstancedMesh || !o.geometry.boundingSphere ? 0 : Math.hypot(o.geometry.boundingSphere.center.x - a.x, o.geometry.boundingSphere.center.z - a.z), o]); }); all.sort((p, q) => p[0] - q[0]); let n = 0; for (const [d, o] of all) { prime(o, d > 90 && o.userData.sign); if (T.said) T.said(t, .7 + .3 * ++n / all.length); await rest(); } }
      if (T.trees) T.trees.reset(); swap(); if (T.trees) T.trees.last = null; T.near.dirty(); me.live = true; T.sky = null;
    } catch (e) { t.failed = (t.failed || 0) + 1; T.on.delete(t.id); if (L.diag && L.diag.problem) L.diag.problem('Tile ' + t.id + ' did not load: ' + (e && e.message || e)); }
    T.busy = null; note(''); recut(); L.shadowDirty = true; if (L.draw) L.draw();
  };
  const unload = id => { const t = T.on.get(id); T.on.delete(id); if (T.trees) T.trees.reset(); for (const f of t.undo.reverse()) f();
    for (const e of t.pieces) if (e.group) { T.bytes -= e.bytes; L.scene.remove(e.group); e.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); const m = o.material && o.material.map; if (m && m.own) m.dispose(); }); }      // signs belong to their tile: free them with it
    if (T.trees) T.trees.last = null; T.near.dirty(); recut(); T.sky = null; L.shadowDirty = true; };
  // Behind the loading screen: all descriptions, then the block you start in, then its neighbours, as many as the device can hold.
  T.first = async (x, z, say, only) => {
    if (!T.ready || !T.list.length) return; while (T.busy) await new Promise(f => setTimeout(f, 50)); T.busy = 'start';      // T.update keeps out while the first blocks are fetched: it used to build the start block a second time
    let got = 0; const n = T.list.length, list = T.list.slice().sort((a, b) => gap(a, x, z) - gap(b, x, z));
    await Promise.all(list.map(t => get(t, () => say('Fetching the detailed streets', ++got / n * .2)).catch(() => {})));      // one that fails is asked for again when it is needed
    if (only) { T.busy = null; return; } if (L.restBuildings) await Promise.race([L.restBuildings, new Promise(f => setTimeout(f, 30000))]);
    const want = list.filter((t, i) => i === 0 || !L.light && gap(t, x, z) < 200); T.boot = true; let k = 0;
    try { for (const t of want) { if (T.on.has(t.id)) { k++; continue; } if (k && T.bytes > LIMIT() * .8) break; T.said = (q, f) => say('Building ' + q.name, .2 + .7 * (k + f) / want.length); await load(t); k++; } } finally { T.boot = false; T.said = null; T.busy = null; }
  };
  // Shaders and the pictures near the start are made ready before the screen goes: one look in each direction.
  T.warm = async say => { const c = L.camera, q = c.quaternion.clone(), at = c.position, r = L.renderer, gl = r.getContext(), px = new Uint8Array(4); try { r.compile(L.scene, c); } catch (e) { /* made when first drawn */ }
    for (let i = 0; i < 6; i++) { c.rotation.set(0, i * Math.PI / 3, 0); c.updateMatrixWorld(true); T.show('eye'); r.render(L.scene, c); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); say('Getting the view ready', .96 + .04 * (i + 1) / 6); await new Promise(f => setTimeout(f, 0)); }
    c.quaternion.copy(q); c.updateMatrixWorld(true); };
  // the old map's blocked squares count only where its building still stands: any loaded tile may have taken it away, also across its border
  const MARGIN = [[0, 0], [.6, 0], [-.6, 0], [0, .6], [0, -.6]];      // the old squares reach a little past the walls
  T.cleared = (x, z) => { for (const t of T.on.values()) if (t.live && inR(x, z, t.cut, 60) && t.spec.remove.some(r => MARGIN.some(o => L.kitParts.inPoly(x + o[0], z + o[1], r)))) return true; return false; };
  T.at = (x, z) => { for (const t of T.on.values()) if (t.live && inR(x, z, t.cut)) return t; return null; };
  // called while the view moves: x, z = where you are; high = metres above the ground
  T.update = (x, z, high) => {
    if (!T.ready || T.busy) return;
    const near = L.light ? 25 : 200; if (high > 900) return;                 // built blocks stay: nothing is thrown away and built again while there is room
    const next = T.list.filter(t => !T.on.has(t.id) && (t.failed || 0) < 3 && gap(t, x, z) < near).sort((a, b) => gap(a, x, z) - gap(b, x, z))[0];
    if (next) {
      if (T.on.size && (T.bytes > LIMIT() * .8 || L.light)) { const far = T.list.filter(t => T.on.has(t.id)).sort((a, b) => gap(b, x, z) - gap(a, x, z))[0]; if (gap(far, x, z) <= gap(next, x, z) + 40) return sky(x, z); unload(far.id); }
      load(next).then(() => T.update(x, z, high)); return;
    }
    sky(x, z);
  };
  const sky = (x, z) => { if (!T.on.size || T.sky && Math.hypot(x - T.sky[0], z - T.sky[1]) < 45) return; T.sky = [x, z]; T.show('sky', x, z, 125); L.bakeSky([x - 80, z - 80, x + 80, z + 80]); };
  // ---- the older map's trees: the full shape only for those within 85 m, a simple one for the rest
  T.trees = (() => { let mesh = null, saved = []; const RANGE = 85, MOST = 900, me = { last: null };
    me.reset = () => { for (const [at, i, m] of saved) { at.array.set(m, i); at.needsUpdate = true; } saved = []; if (mesh) mesh.count = 0; };
    me.update = (x, z) => { if (!L.treeCells || !L.treeCells.length || me.last && Math.hypot(x - me.last[0], z - me.last[1]) < 25) return; me.reset(); me.last = [x, z];
      if (!mesh) { const c = L.treeCells[0].near; mesh = new THREE.InstancedMesh(c.geometry, c.material, MOST); mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MOST * 3), 3); mesh.frustumCulled = false; mesh.renderOrder = 3; L.scene.add(L.casts(mesh)); }
      let n = 0; for (const c of L.treeCells) { if (Math.hypot(c.cx - x, c.cz - z) > 900) continue; const at = c.mid.instanceMatrix, a = at.array, col = c.mid.instanceColor.array; let any = false;
        for (let i = 0; i < a.length && n < MOST; i += 16) if (a[i + 13] > -90 && Math.abs(a[i + 12] - x) < RANGE && Math.abs(a[i + 14] - z) < RANGE) { const m = a.slice(i, i + 16); mesh.instanceMatrix.array.set(m, n * 16); mesh.instanceColor.array.set(col.subarray(i / 16 * 3, i / 16 * 3 + 3), n * 3); saved.push([at, i, m]); a.fill(0, i, i + 12); a[i + 13] = -99; n++; any = true; } if (any) at.needsUpdate = true; }
      mesh.count = n; mesh.visible = L.$('tT').checked; mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true; L.shadowDirty = true; };
    return me; })();
  // ---- on foot, only the older map's roads, poles, signs and lights within reach are drawn, not those of the whole town
  T.near = (() => { let on = false, road = null, last = null; const REACH_R = 750, REACH_P = 420, copies = new Map(), me = {};
    me.dirty = () => { last = null; };
    me.stop = () => { if (!on) return; on = false; last = null; for (const [o, c] of copies) { o.visible = c.was; c.mesh.visible = false; } if (road) { road.mesh.visible = false; L.roadMesh.visible = L.$('tR').checked; } L.shadowDirty = true; };
    me.update = (x, z) => { if (on && last && Math.hypot(x - last[0], z - last[1]) < 60) return; on = true; last = [x, z];
      if (L.roadMesh) { const g = L.roadMesh.geometry, p = g.attributes.position, a = g.index.array, s = L.roadMesh.scale;
        if (!road) { const cells = new Map(); for (let i = 0; i < a.length; i += 3) { const k = Math.floor(p.getX(a[i]) * s.x / 256) + ',' + Math.floor(p.getZ(a[i]) * s.z / 256); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i); }
          const all = new Uint32Array(a.length), at = new THREE.BufferAttribute(all, 1), group = new THREE.Group(), list = []; let n = 0; for (const [k, c] of cells) { const [i, j] = k.split(',').map(Number), from = n, bx = new THREE.Box3(); for (const t of c) for (let q = 0; q < 3; q++) { all[n++] = a[t + q]; bx.expandByPoint(v.set(p.getX(a[t + q]), p.getY(a[t + q]), p.getZ(a[t + q]))); }
            const q = new THREE.BufferGeometry(); for (const w in g.attributes) q.setAttribute(w, g.attributes[w]); q.setIndex(at); q.setDrawRange(from, n - from); q.boundingBox = bx; q.boundingSphere = bx.getBoundingSphere(new THREE.Sphere()); const m = new THREE.Mesh(q, L.roadMesh.material); m.renderOrder = L.roadMesh.renderOrder; m.scale.copy(s); group.add(m); list.push([m, (i + .5) * 256, (j + .5) * 256]); }
          group.position.copy(L.roadMesh.position); L.scene.add(group); road = { mesh: group, list }; }
        for (const [m, cx, cz] of road.list) m.visible = Math.hypot(cx - x, cz - z) < REACH_R + 130; road.mesh.visible = L.$('tR').checked; L.roadMesh.visible = false; }
      if (L.streetGroup) { const big = []; L.streetGroup.traverse(o => { if (o.isInstancedMesh && !o.userData.nearCopy && o.instanceMatrix.count > 150 && !Object.values(o.geometry.attributes).some(q => q.isInstancedBufferAttribute)) big.push(o); });
        for (const o of big) { let c = copies.get(o); if (!c) { const m = new THREE.InstancedMesh(o.geometry, o.material, 1); m.userData.nearCopy = true; m.frustumCulled = false; m.renderOrder = o.renderOrder; m.layers.mask = o.layers.mask; o.parent.add(m); copies.set(o, c = { mesh: m, was: o.visible }); }
          const a = o.instanceMatrix.array, ids = []; for (let i = 0; i < o.count; i++) if (a[i * 16 + 13] > -90 && Math.hypot(a[i * 16 + 12] - x, a[i * 16 + 14] - z) < REACH_P) ids.push(i);
          const n = Math.max(1, ids.length), M = new Float32Array(n * 16), C = o.instanceColor && new Float32Array(n * 3); ids.forEach((i, k) => { M.set(a.subarray(i * 16, i * 16 + 16), k * 16); if (C) C.set(o.instanceColor.array.subarray(i * 3, i * 3 + 3), k * 3); });
          c.mesh.instanceMatrix = new THREE.InstancedBufferAttribute(M, 16); if (C) c.mesh.instanceColor = new THREE.InstancedBufferAttribute(C, 3); c.mesh.count = ids.length; c.mesh.visible = c.was; o.visible = false; } }
      L.shadowDirty = true; };
    return me; })();
  T.start = () => T.asked || (T.asked = (async () => { try { const r = await fetch('tiles/index.json', { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); T.list = await r.json(); T.ready = true; for (const t of T.list) get(t).catch(() => {}); } catch (e) { if (L.diag && L.diag.problem) L.diag.problem('The list of detailed tiles did not load: ' + (e && e.message || e)); } })());
  // What happens behind the loading screen once the older map is in: the detailed blocks, the ground pictures, the shaders. Then the first step can follow without a stop.
  L.beforeShow = async fine => { if (L.kitPics && mem >= 8 && !L.light) L.kitPics.max = 1200;
    const W = L.walk, D = L.drive, on = W && W.on ? 'walk' : D && D.on ? 'drive' : '', draw = L.draw, say = (t, f) => L.say(t, .35 + .65 * f), wait = ms => new Promise(f => setTimeout(f, ms)); L.draw = () => {};
    try {
      if (on === 'walk') W.frame(performance.now()); else if (on === 'drive') D.frame(performance.now()); L.lodTiles(); L.lodTrees();
      const at = on === 'walk' ? W.S : on === 'drive' ? { x: D.pos()[0], z: D.pos()[1] } : null;
      await T.first(at ? at.x : 0, at ? at.z : 0, say, !at); say('Loading the ground', .9); await Promise.race([fine, wait(30000)]);
      for (const t0 = performance.now(); performance.now() - t0 < 15000;) { L.lodTiles(); if (!Object.values(L.tiles).some(t => t.state === 1)) break; await wait(150); }
      if (on === 'walk') { W.go(W.S.x, W.S.z, W.S.yaw); W.frame(performance.now()); L.lodTrees(); }
      if (at) { T.trees.update(at.x, at.z); T.near.update(at.x, at.z); sky(at.x, at.z); L.shadowDirty = true; L.updateShadow(performance.now() + 1e4); await T.warm(say); }
    } catch (e) { if (L.diag && L.diag.problem) L.diag.problem('Preparing the view: ' + (e && e.message || e)); }
    L.draw = draw; if (W) W.t0 = performance.now(); L.shadowDirty = true; L.draw();
  };
  T.start();
  // The graphics driver can stop and come back. The blocks' own copies are gone by then, so they are built again behind the loading screen; the older map is sent again by itself.
  const watch = () => { const cv = L.renderer.domElement; let on = [];
    cv.addEventListener('webglcontextlost', () => { on = [...T.on.values()].filter(t => t.live); for (const t of on) for (const e of t.pieces) if (e.group) e.group.visible = false; T.lost = true; });
    cv.addEventListener('webglcontextrestored', async () => { const box = L.$('load'); box.hidden = false; while (T.busy) await new Promise(f => setTimeout(f, 50)); for (const id of [...T.on.keys()]) unload(id); T.bytes = 0; T.lost = false; stage = null; await L.beforeShow(Promise.resolve()); box.hidden = true; }); };
  const init2 = L.initRenderer; L.initRenderer = m => { const r = init2(m); watch(); return r; };
})(window.L3);

// On foot: W A S D or arrow keys, mouse or drag to look, Shift to sprint, Space to jump, C to crouch. V switches noclip: fly through
// anything (Space or E up, Q or C down, Shift faster, wheel sets the speed). On touch screens: a stick, drag to look, Jump and Fly.
(function (L) {
  'use strict';
  const $ = L.$, D = L.drive, W = L.walk = { on: false }, S = { x: -1637, z: -650, y: 0, vy: 0, yaw: 0, pitch: 0 }, keys = {}, EYE = 1.66, R = .3;
  const MAP = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr', ShiftLeft: 'run', ShiftRight: 'run', Space: 'up', KeyE: 'e', KeyQ: 'q', KeyC: 'c' };
  W.S = S; let last = 0, lodT = 0, kept = null, bob = 0, stick = [0, 0], drag = null, sp = 0, nameT = 0, eye = EYE, fov = 66, ground = true, air = 0, dip = 0, flySpeed = 22, hintT = 0; const V = { x: 0, y: 0, z: 0 };
  let prev = 0, camY = 0, camV = 0;
  // Quality follows the computer: start fully sharp, measure real frame times. When it is too slow give up soft shadows and sky light first, picture size last and
  // never below 80 % on a computer (the user: "now its blurry"). One hiccup changes nothing (the middle value counts), and a 60 Hz screen (16.7 ms) counts as fast enough to go back up.
  const STEPS = [[1, 14, 1, 0], [1, 9, 1, 0], [1, 9, 0, 0], [1, 6, 0, 0], [1, 6, 0, 1], [.9, 6, 0, 1], [.8, 6, 0, 1], [.7, 6, 0, 2], [.6, 6, 0, 2]];      // picture size, sky samples, soft shadow edges, how many levels less detail further off (site/tiles.js LEVELS)
  const Q = W.Q = { mode: 'auto', i: 0, s: 1, f: [], sum: 0, up: 0, rose: -1e9, wait: 5000, slow: 0, last: 0,
    apply: (s, sky, soft) => { L.resScale = s; const q = L.kitSky && L.kitSky.l3_q.value; if (q) q.set(sky, soft); L.tileMap.far = s < .65 ? .6 : 1; if (L.resize) L.resize(); },
    low: () => L.light ? 8 : 6,
    set: m => { Q.mode = m; Q.f = []; Q.sum = 0; Q.still = false; Q.i = m === 'fast' ? 8 : m === 'sharp' ? 0 : L.light ? 5 : 1; Q.use(); try { localStorage.setItem('l3walkq', m); } catch (e) { /* not kept */ } },
    use: () => { const q = STEPS[Q.i], T = L.tileMap, O = ['light', 'medium', 'high'], k = O[Math.max(0, O.indexOf(Q.mode === 'sharp' && !L.light ? 'high' : T.pickLevel()) - q[3])]; if (T.level !== k) T.setLevel(k); Q.s = q[0]; Q.still = false; Q.apply(q[0], q[1], q[2]); },
    // standing still with a smaller picture: one in full size
    rest: () => { if (W.flow) { clearTimeout(Q.resting); Q.resting = 0; if (Q.still) Q.use(); } else if (!Q.resting && !Q.still && Q.s < 1 && Q.mode === 'auto') Q.resting = setTimeout(() => { Q.resting = 0; if (W.on && !W.flow && !document.hidden) { const q = STEPS[Q.i]; Q.still = true; Q.apply(1, q[1], q[2]); L.draw(); } }, 700); },
    tick: (ms, now) => { if (Q.mode !== 'auto' || L.tileMap.busy || !(W.flow || D.on) || document.hidden || ms > 6000) { Q.f = []; Q.sum = 0; return; } Q.f.push(ms); Q.sum += ms; if (Q.f.length < 45 && Q.sum < 2500 || Q.f.length < 3) return;
      const a = Q.f.sort((p, q) => p - q)[Q.f.length >> 1]; Q.f = []; Q.sum = 0; Q.last = a; Q.slow = a > 27 ? Q.slow + 1 : 0;
      if (Q.slow > 1 && Q.i < Q.low()) { Q.slow = 0; if (now - Q.rose < 12000) Q.wait = Math.min(120000, Q.wait * 2); Q.i++; Q.up = now; Q.use(); }      // slow twice running; just after going up: wait longer before the next try
      else if (a < 18.5 && Q.i > 0 && now - Q.up > Q.wait) { Q.i--; Q.up = Q.rose = now; Q.use(); } } };
  const say = t => { const e = $('wkSay'); e.textContent = t; e.hidden = false; clearTimeout(hintT); hintT = setTimeout(() => { e.hidden = true; }, 1800); };
  const floor = (x, z, y) => { const t = L.tileMap.at(x, z); return t ? t.foot.y(x, z, y) : beside(x, z, y, D.surface(x, z, y)); };
  // where a detailed bridge goes on as the older, narrower one, its footpath runs on at the height of the old roadway instead of ending in the air (`beside`: [x0, z0, x1, z1, half width]; goes when that tile is built)
  const strips = (x, z, f) => { for (const t of L.tileMap.on.values()) for (const b of t.live ? t.spec.buildings : []) for (const q of b.beside || []) { const dx = q[2] - q[0], dz = q[3] - q[1], k = ((x - q[0]) * dx + (z - q[1]) * dz) / (dx * dx + dz * dz); if (k < -.02 || k > 1 || Math.hypot(x - q[0] - dx * k, z - q[1] - dz * k) > q[4]) continue; f(q[0] + dx * k, q[1] + dz * k); } };
  const beside = (x, z, y, low) => { if (low <= y - .6) strips(x, z, (a, b) => { const h = D.surface(a, b, y); if (h < y + .6 && h > low) low = h; }); return low; };
  L.tileMap.onStrip = (x, z) => { let on = false; strips(x, z, () => { on = true; }); return on; };      // the older bridge's lamp posts stand in the wider roadway there
  L.tileMap.beside = beside;
  const solid = W.solidAt = (x, z) => !!D.solidAt(x, z) && !L.tileMap.cleared(x, z);
  // a drawn house side (site/tilework.js, more than six numbers) stops whoever walks. But whoever did not walk into a house and was put there (from the map, the car, noclip) is `loose`: no drawn side stops him until he stands
  // outdoors, so nobody is ever shut in (R32 R35); and whoever walked in can walk back the same way
  W.loose = true; const seat = { x: 1e9, z: 0 };
  L.tileMap.indoors = (x, z) => { for (const t of L.tileMap.on.values()) if (t.live) for (const p of t.spec.remove || []) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; if (c) return true; } return false; };
  const put = () => { if (W.fly || Math.hypot(S.x - seat.x, S.z - seat.z) > 2) W.loose = true; if (W.loose && !W.fly && !L.tileMap.indoors(S.x, S.z)) W.loose = false; seat.x = S.x; seat.z = S.z; };
  // push out of walls and posts of the detailed tiles (a corner needs a few goes)
  const settle = p => {
    for (let n = 0; n < 4; n++) { const t = L.tileMap.at(p.x, p.z); if (!t) return; const c = t.foot.at(p.x, p.z); let hit = false;
      for (const w of c.w) { if (w[4] > S.y + 1.7 || w[5] < S.y + .45) continue; if (W.loose && w.length > 6) continue; const dx = w[2] - w[0], dz = w[3] - w[1], k = Math.max(0, Math.min(1, ((p.x - w[0]) * dx + (p.z - w[1]) * dz) / (dx * dx + dz * dz || 1))), ex = p.x - w[0] - dx * k, ez = p.z - w[1] - dz * k, d = Math.hypot(ex, ez); if (d < R && d > 1e-5) { p.x += ex / d * (R - d + .001); p.z += ez / d * (R - d + .001); hit = true; } }
      for (const q of c.p) { const ex = p.x - q[0], ez = p.z - q[1], d = Math.hypot(ex, ez), r = q[2] + R; if (d < r && d > 1e-5) { p.x += ex / d * (r - d); p.z += ez / d * (r - d); hit = true; } }
      if (!hit) return; } };
  const crossed = (ax, az, bx, bz) => { const t = L.tileMap.at(bx, bz); if (!t) return false; for (const w of t.foot.at(bx, bz).w) { if (w[4] > S.y + 1.7 || w[5] < S.y + .45) continue; if (W.loose && w.length > 6) continue; const f = (x, z) => (w[2] - w[0]) * (z - w[1]) - (w[3] - w[1]) * (x - w[0]), g = (x, z) => (bx - ax) * (z - az) - (bz - az) * (x - ax); if (f(ax, az) * f(bx, bz) < 0 && g(w[0], w[1]) * g(w[2], w[3]) < 0) return true; } return false; };
  let held = false, fresh = false, noted = 0; const wait4 = () => { const n = performance.now(); if (n - noted > 900) { noted = n; say('Loading this street, one moment'); } W.t0 = n; };
  const step = (mx, mz) => { const n = Math.max(1, Math.ceil(Math.hypot(mx, mz) / .12)); mx /= n; mz /= n;
    for (let i = 0; i < n; i++) for (const [dx, dz] of [[mx, 0], [0, mz]]) { const p = { x: S.x + dx, z: S.z + dz }; settle(p); if (L.tileMap.hold(p.x, p.z)) { wait4(); V.x = V.z = 0; return; } const was = solid(S.x, S.z); if (!was && solid(p.x, p.z) || crossed(S.x, S.z, p.x, p.z) || floor(p.x, p.z, S.y) > S.y + .6) continue; S.x = p.x; S.z = p.z; } };
  W.why = (dx, dz) => { const p = { x: S.x + dx, z: S.z + dz }, o = { x: p.x, z: p.z }; settle(p); const f = floor(p.x, p.z, S.y); return solid(p.x, p.z) ? 'old map' : crossed(S.x, S.z, p.x, p.z) ? 'crossing a wall' : f > S.y + .6 ? 'ground ' + (f - S.y).toFixed(2) + ' m higher' : Math.hypot(p.x - o.x, p.z - o.z) > .01 ? 'pushed back by a wall or post' : 'free'; };      // for the checking tools
  W.setFly = on => { if (W.fly === on) return; W.loose = true; W.fly = on; fresh = W.again = false; S.vy = 0; ground = false; air = 9; if (!on) { V.y = 0; S.y -= 0; } $('wkFly').setAttribute('aria-pressed', on); $('wkJump').textContent = on ? 'Up' : 'Jump'; $('wkDown').hidden = !on; $('wkHelp').textContent = on ? HELP[1] : HELP[0]; delete $('wkHelp').dataset.seen; clearTimeout(W.ht); W.ht = setTimeout(() => { $('wkHelp').dataset.seen = 1; }, 3500); say(on ? 'Noclip on' : 'Noclip off'); W.t0 = performance.now(); L.draw(); };
  const HELP = ['W A S D to walk, Shift to sprint, Space to jump, C to crouch, V for noclip. Click to look around, Esc to let go.', 'Noclip: W A S D to fly, Space or E up, Q or C down, Shift much faster, wheel changes speed, V to land.'];
  W.frame = now => {
    let dt = (now - last) / 1000; last = now; if (!(dt > 0)) dt = 1 / 60; dt = Math.min(dt, .25);
    const f = (keys.f ? 1 : 0) - (keys.b ? 1 : 0) - stick[1], s = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + stick[0], turn = (keys.tr ? 1 : 0) - (keys.tl ? 1 : 0), m = Math.hypot(f, s), k = m > .05 ? Math.min(m, 1) / m : 0;
    S.yaw += turn * dt * 1.9; const c = Math.cos(S.yaw), n = Math.sin(S.yaw), q = Math.cos(S.pitch), dx = c * q, dy = Math.sin(S.pitch), dz = n * q, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let g, wantEye = EYE, wantFov = 66, y;
    if (W.fly) {                                                  // noclip: along the view, through everything
      const up = (keys.up || keys.e ? 1 : 0) - (keys.q || keys.c ? 1 : 0), v = flySpeed * (keys.run ? 4 : 1), e = 1 - Math.exp(-dt * 7), a = k * v;
      V.x += ((dx * f - n * s) * a - V.x) * e; V.z += ((dz * f + c * s) * a - V.z) * e; V.y += (dy * f * a + up * v * .7 - V.y) * e;
      const hx = L.EX / 2 - 40, hz = L.EZ / 2 - 40; S.x = Math.max(-hx, Math.min(hx, S.x + V.x * dt)); S.z = Math.max(-hz, Math.min(hz, S.z + V.z * dt)); S.y = Math.max(-20, Math.min(1500, S.y + V.y * dt));
      g = L.groundAt(S.x, S.z); sp = Math.hypot(V.x, V.y, V.z); if (keys.run && sp > 5) wantFov = 76; y = S.y + EYE;
    } else if (L.tileMap.hold(S.x, S.z)) {                        // after a jump: the ground of this block is still on its way
      held = true; wait4(); V.x = V.y = V.z = S.vy = sp = 0; g = S.y; ground = true; camV = camY = S.y; y = camY + eye;
    } else {
      if (held || W.again) { const top = fresh; held = W.again = false; if (top) W.go(S.x, S.z); else S.y = Math.max(S.y, floor(S.x, S.z, S.y + 3)); } fresh = false;
      const low = !!keys.c, sprint = keys.run && f > .1 && !low, v = (low ? 1.1 : sprint ? 6.4 : 2.3) * k, e = 1 - Math.exp(-dt * (ground ? 11 : 2.2));      // little steering in the air
      V.x += ((c * f - n * s) * v - V.x) * e; V.z += ((n * f + c * s) * v - V.z) * e;
      put(); const ox = S.x, oz = S.z; if (Math.hypot(V.x, V.z) > .02) step(V.x * dt, V.z * dt);
      const mx = (S.x - ox) / dt, mz = (S.z - oz) / dt; sp = Math.hypot(mx, mz); if (sp < Math.hypot(V.x, V.z) * .98) { V.x = mx; V.z = mz; }                       // a wall takes the speed that runs into it
      g = floor(S.x, S.z, S.y); air = ground ? 0 : air + dt;
      if (keys.up && air < .1 && S.vy <= 0) { S.vy = 4.3; ground = false; air = 9; S.y += .01; }
      if (S.vy > 0 || S.y > g + (ground ? .32 : .015)) { ground = false; S.vy = Math.max(-45, S.vy - 11.5 * dt); S.y += S.vy * dt; if (S.y <= g && S.vy <= 0) { S.y = g; dip = S.vy < -3 ? Math.min(.12, -S.vy * .02) : 0; S.vy = 0; ground = true; } }
      else { S.vy = 0; ground = true; S.y += (g - S.y) * (1 - Math.exp(-dt * 16)); }
      dip *= Math.exp(-dt * 9); if (low) wantEye = 1.05; if (sprint) wantFov = 71;
      // No head bob (it shook the view). The eye follows the ground through a soft two-stage filter, so kerbs and rough ground glide by; in the air it follows exactly.
      if (!ground || Math.abs(S.y - camY) > 1.2) { camV = camY = S.y; } else { const q = 1 - Math.exp(-dt * 14); camV += (S.y - camV) * q; camY += (camV - camY) * q; } y = camY + eye - (still ? 0 : dip);
    }
    eye += (wantEye - eye) * (1 - Math.exp(-dt * 12)); if (still) wantFov = 66; fov += (wantFov - fov) * (1 - Math.exp(-dt * 6));
    const cam = L.camera, high = Math.max(0, S.y - g), far = W.fly && high > 60 ? 14000 : L.light ? 3000 : 7000, nr = W.fly && high > 60 ? 1 : .12; if (Math.abs(cam.fov - fov) > .02 || cam.far !== far || cam.near !== nr) { cam.fov = fov; cam.far = far; cam.near = nr; L.U.fogNear.value = far === 14000 ? 5000 : 1500; L.U.fogFar.value = far; cam.updateProjectionMatrix(); }
    cam.position.set(S.x, y, S.z); cam.up.set(0, 1, 0); cam.lookAt(S.x + dx, y + dy, S.z + dz); cam.updateMatrixWorld();
    const ah = W.fly ? Math.min(6 + high * .8, 500) : 6; L.controls.target.set(S.x + c * ah, Math.min(S.y, g + 2), S.z + n * ah); L.shadowR = Math.min((L.light ? 70 : 95) + high * 1.3, 900);
    Q.tick(now - prev, now); prev = now; if (now - lodT > 400) { lodT = now; if (!W.fly || high < 60) { L.tileMap.trees.update(S.x, S.z); L.tileMap.near.update(S.x, S.z); } else L.tileMap.near.stop(); L.lodTiles(); L.lodTrees(); L.tileMap.update(S.x, S.z, high); }
    if (now - nameT > 500) { nameT = now; $('wkStreet').textContent = D.streetAt(S.x, S.z) || ''; const t = L.tileMap.list.find(q => S.x > q.cut[0] && S.x < q.cut[2] && S.z > q.cut[1] && S.z < q.cut[3]); $('wkTile').textContent = t ? t.name + (t.done ? ' (finished)' : ' (detailed, still being worked on)') : 'Older map: this part is not rebuilt yet'; }
    W.flow = (m > .05 || turn || sp > .02 || !W.fly && !ground || dip > .002 || Math.abs(camY - S.y) > .002 && !W.fly || Math.abs(fov - wantFov) > .05 || Math.abs(eye - wantEye) > .004 || keys.up || keys.e || keys.q || L.tileMap.busy || now - W.t0 < 6000); Q.rest(); if (W.flow) L.draw();
  };
  W.go = (x, z, yaw) => { W.loose = true; fresh = true; W.again = false; const pitch = S.pitch; S.x = x; S.z = z; S.y = L.groundAt(x, z) + 3; S.vy = 0; if (yaw !== undefined) { S.yaw = yaw; S.pitch = 0; } else S.pitch = pitch; for (let i = 0; i < 60 && solid(S.x, S.z); i++) { const a = i * 2.4; S.x = x + Math.cos(a) * i * .4; S.z = z + Math.sin(a) * i * .4; } S.y = floor(S.x, S.z, S.y); V.x = V.y = V.z = 0; ground = true; camY = camV = S.y; W.t0 = performance.now(); lodT = 0; if (W.on) L.draw(); };
  W.start = () => {
    if (W.on) return; W.setFly(false); if (D.on) D.stop(); const c = L.camera; kept = { near: c.near, far: c.far, fov: c.fov }; W.on = true; L.controls.enabled = false; document.body.classList.add('walking');
    for (const id of ['sheet', 'head', 'info', 'labels']) $(id).hidden = true; $('wk').hidden = false; if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch'); if (L.setLevel) L.setLevel(0);
    c.near = .12; c.far = L.light ? 3000 : 7000; c.fov = 66; c.updateProjectionMatrix(); L.U.fogNear.value = 1500; L.U.fogFar.value = 7000; L.treeLod = { near: 0, mid: L.light ? 500 : 900 }; L.tileMap.trees.last = null; L.skySize = 2048; L.shadowR = L.light ? 70 : 95; if (L.carMesh) L.carMesh.visible = false;
    let qm = 'auto'; try { qm = localStorage.getItem('l3walkq') || 'auto'; } catch (e) { /* storage may be blocked */ } if (!/^(auto|fast|sharp)$/.test(qm)) qm = 'auto'; $('wkQ').value = qm; Q.set(qm);
    last = performance.now(); W.go(S.x, S.z, S.yaw); L.shadowDirty = true; L.draw(); try { $('scene').focus({ preventScroll: true }); } catch (e) { /* older browsers */ }
  };
  W.stop = () => { if (!W.on) return; W.on = false; if (document.pointerLockElement) document.exitPointerLock(); for (const k in keys) keys[k] = false; stick = [0, 0]; L.controls.enabled = true; document.body.classList.remove('walking'); $('wk').hidden = true; for (const id of ['sheet', 'head', 'labels']) $(id).hidden = false; const c = L.camera; c.near = 3; c.far = 45000; c.fov = 42; c.updateProjectionMatrix(); L.U.fogNear.value = 6000; L.U.fogFar.value = 30000; L.treeLod = null; L.shadowR = 0; L.tileMap.trees.reset(); L.tileMap.near.stop(); Q.apply(1, 16, 1); L.controls.target.set(S.x, S.y, S.z); c.position.set(S.x - 90, S.y + 110, S.z + 150); L.controls.update(); L.shadowDirty = true; L.lodSoon(); L.draw(); };
  const look = (dx, dy) => { S.yaw += dx * .0023; S.pitch = Math.max(-1.45, Math.min(1.45, S.pitch - dy * .0023)); L.draw(); };
  { const on = D.start, off = D.stop, each = D.frame; let was = 0;
    D.start = s => { const had = D.on; on(s); if (D.on && !had) { D.loose = true; was = 0; Q.f = []; Q.sum = 0; Q.use(); } };
    D.stop = () => { const had = D.on; off(); if (had) Q.apply(1, 16, 1); };
    D.frame = t => { each(t); if (was) Q.tick(t - was, t); was = t; }; }
  W.init = () => {
    const cv = $('scene'), hide = () => { $('wkHelp').dataset.seen = 1; };
    addEventListener('keydown', e => { if (!W.on || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; const k = MAP[e.code]; if (k) { keys[k] = true; e.preventDefault(); hide(); L.draw(); } });
    addEventListener('keydown', e => { if (W.on && e.code === 'KeyV' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) W.setFly(!W.fly); });
    cv.addEventListener('wheel', e => { if (!W.on || !W.fly) return; e.preventDefault(); flySpeed = Math.max(3, Math.min(150, flySpeed * (e.deltaY < 0 ? 1.2 : 1 / 1.2))); say('Speed ' + Math.round(flySpeed * 3.6) + ' km/h'); }, { passive: false });
    for (const [id, k] of [['wkJump', 'up'], ['wkDown', 'q']]) { const b = $(id), off = () => { keys[k] = false; }; b.addEventListener('pointerdown', e => { keys[k] = true; b.setPointerCapture(e.pointerId); e.preventDefault(); L.draw(); }); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); }
    $('wkFly').onclick = e => { W.setFly(!W.fly); e.currentTarget.blur(); cv.focus({ preventScroll: true }); }; $('wkHelp').textContent = HELP[0];
    addEventListener('keyup', e => { const k = MAP[e.code]; if (k) keys[k] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
    cv.addEventListener('pointerdown', e => { if (!W.on) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, n: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (_) { /* gone already */ } });
    cv.addEventListener('pointermove', e => { if (!W.on) return; if (document.pointerLockElement === cv) return look(e.movementX, e.movementY); if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.n += Math.abs(dx) + Math.abs(dy); const k = e.pointerType === 'touch' ? 2.2 : -1.6; look(dx * (e.pointerType === 'touch' ? -k : k), dy * (e.pointerType === 'touch' ? -k : k)); });
    const up = e => { if (!W.on || !drag || e.pointerId !== drag.id) return; const click = drag.n < 5 && e.pointerType === 'mouse'; drag = null; if (click && cv.requestPointerLock && document.pointerLockElement !== cv) { hide(); try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (_) { /* dragging still works */ } } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { drag = null; });
    const st = $('wkStick'), kn = $('wkKnob'), put = e => { const b = st.getBoundingClientRect(), r = b.width / 2; let x = (e.clientX - b.left - r) / r, y = (e.clientY - b.top - r) / r; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick = [x, y]; kn.style.transform = `translate(${x * r * .6}px,${y * r * .6}px)`; keys.run = l > 1.25; L.draw(); }, off = () => { stick = [0, 0]; keys.run = false; kn.style.transform = ''; };
    st.addEventListener('pointerdown', e => { st.setPointerCapture(e.pointerId); put(e); e.preventDefault(); }); st.addEventListener('pointermove', e => { if (st.hasPointerCapture(e.pointerId)) put(e); }); st.addEventListener('pointerup', off); st.addEventListener('pointercancel', off);
    $('wkMap').onclick = W.stop; $('wkDrive').onclick = () => { W.stop(); D.start(); }; $('walkBtn').onclick = () => { const t = L.controls.target; S.x = t.x; S.z = t.z; W.start(); }; const dv = $('dvWalk'); if (dv) dv.onclick = () => { const c = D.pos(); D.stop(); S.x = c[0]; S.z = c[1]; S.yaw = c[2]; W.start(); };
    $('wkQ').onchange = e => { Q.set(e.target.value); e.target.blur(); cv.focus({ preventScroll: true }); };
    const begun = () => { $('wkGo').hidden = true; }; for (const [el, ev] of [[cv, 'pointerdown'], [$('wkStick'), 'pointerdown'], [$('wkPad'), 'pointerdown'], [window, 'keydown']]) el.addEventListener(ev, begun);
    $('wkGo').onclick = () => { $('wkGo').hidden = true; cv.focus({ preventScroll: true }); if (matchMedia('(pointer: fine)').matches && cv.requestPointerLock) try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (_) { /* dragging still works */ } L.draw(); };
    const sel = $('wkPlace'); for (const t of L.tileMap.list) { const o = document.createElement('option'); o.value = t.id; o.textContent = t.name; sel.appendChild(o); }
    sel.onchange = () => { const t = L.tileMap.list.find(q => q.id === sel.value); sel.value = ''; sel.blur(); if (t) W.go(t.start[0], t.start[1], t.start[2]); };
    const t = L.tileMap.list[0]; if (t) { S.x = t.start[0]; S.z = t.start[1]; S.yaw = t.start[2]; }
  };
})(window.L3);

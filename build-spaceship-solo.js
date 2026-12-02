// Assembles spaceship-solo.html: embeds the server simulation into the client
// page via a loopback (fake socket), so the game runs with NO network/server.
const fs = require('fs');

const mp = fs.readFileSync('spaceship-mp.html', 'utf8');
const srvText = fs.readFileSync('spaceship-server.js', 'utf8');

// Server sim body = everything from the first sim constant through the end of
// broadcast(), located by markers so it survives edits that shift line numbers.
// (constants, world, all update functions, tick(), buildSnapshot(), broadcast() —
// no node-only deps in this range.)
const simStart = srvText.indexOf('const PORT = 8098;');
const simEndMarker = '// ── HTTP + WebSocket';
const simEnd = srvText.indexOf(simEndMarker);
if (simStart < 0 || simEnd < 0) { console.error('FAILED: could not locate sim slice markers'); process.exit(1); }
const simBody = srvText.slice(simStart, simEnd).trimEnd();

// --- Build the LocalServer module (IIFE so its globals can't collide with client) ---
const localServer = `<script>
/* ===== Embedded simulation (from spaceship-server.js) — runs in-page, no network ===== */
const LocalServer = (function () {
${simBody}

  // ---- Loopback glue: replaces the HTTP/WebSocket layer ----
  let _loopStarted = false, _paused = false, _manual = false;
  function _startLoops() {
    if (_loopStarted) return;
    _loopStarted = true;
    // Fixed-step with catch-up: when the page is busy and the timer fires late, the missed
    // ticks run now, so a slow Chromebook gets a choppier game, not a slow-motion one.
    // Solo can pause (phone in portrait, tab hidden); the self-test steps it by hand.
    const STEP = 1000 / TICK_HZ;
    let last = performance.now(), acc = 0;
    setInterval(() => {
      const now = performance.now();
      acc += Math.min(250, now - last); last = now;
      if (_paused || _manual) { acc = 0; return; }
      let n = 0;
      while (acc >= STEP && n < 15) { tick(); acc -= STEP; n++; }
      if (n === 15) acc = 0;
    }, STEP);
    setInterval(() => { if (!_manual) broadcast(); }, 1000 / NET_HZ);
  }
  function setPaused(v) { _paused = !!v; }
  // #smoke: stop the timers and run exact ticks, so results don't depend on machine load.
  function _setManual(v) { _manual = !!v; }
  function _step() { tick(); }
  function _send() { broadcast(); }
  // Self-test hook (#smoke / #debug): read or poke the simulation from outside.
  function _dbg(code) { return eval(code); }

  // Called when the client "opens" a connection. serverWs is a fake socket whose
  // .send(str) pushes a message to the client; addPlayer stores it as p.ws so all
  // existing p.ws.send(...) calls (snapshots, boss events) reach the client.
  function connect(serverWs) {
    const p = addPlayer(serverWs);
    serverWs._player = p;
    serverWs.send(JSON.stringify({ type: 'welcome', id: p.id, color: p.color, anomalies }));
    const sun = curMW().sun;
    const safe = Math.max(sun.r, sun.pullRange || 0) + 1500;
    const ang = clearSpawnAngle((p.id * 1.2) % (Math.PI * 2), safe);
    p.x = sun.x + Math.cos(ang) * safe;
    p.y = sun.y + Math.sin(ang) * safe;
    p.a = ang + Math.PI;
    _startLoops();
    return p;
  }

  // Mirror of the server's ws 'message' handler — applies a client packet to its player.
  function fromClient(serverWs, msg) {
    const p = serverWs._player;
    if (!p) return;
    if (msg.type === 'input' && msg.keys && typeof msg.keys === 'object') {
      p.keys = msg.keys;
      p.aimAngle = Number.isFinite(msg.aim) ? wrapA(msg.aim) : null;
      p.turretAngle = Number.isFinite(msg.turret) ? wrapA(msg.turret) : null;
    } else if (msg.type === 'name' && typeof msg.name === 'string') {
      p.name = msg.name.slice(0, 20);
      p.shipClass = Object.prototype.hasOwnProperty.call(CLASSES, msg.class) ? msg.class : 'gunship';
      const cls = CLASSES[p.shipClass];
      p.hp = cls.maxHp; p.maxHp = cls.maxHp;
      p.shield = cls.maxShield; p.maxShield = cls.maxShield;
      p.fireRateMul = cls.fireRateMul; p.dmgMul = cls.dmgMul;
      p.warpSpeedMul = cls.warpSpeedMul; p.shieldRegen = cls.shieldRegen;
      p.speedMul = cls.speedMul;
      p.maxWarpCharge = cls.maxWarpCharge || 300; p.warpCharge = p.maxWarpCharge;
      p.abilityMaxCool = (ABILITIES[p.shipClass] || ABILITIES.gunship).cool;
      p.warpRegenMul = 1; p.upgradesTaken.clear();
      for (const sn of p.singularityTaken) { const sp = SINGULARITY_MW.planets.find(pl => pl.name === sn); if (sp && UPGRADES[sp.upgrade]) UPGRADES[sp.upgrade].apply(p); }
      // A save loaded from the hangar (before there was a pilot) lands now, after the
      // class reset above, so it isn't thrown away.
      if (_pendingRestore) { const d = _pendingRestore; _pendingRestore = null; restoreWorld(d); }
    } else if (msg.type === 'travel' && msg.tiers && typeof msg.tiers === 'object') {
      p.travelTiers = { 0: !!msg.tiers[0], 1: !!msg.tiers[1], 2: !!msg.tiers[2], 3: !!msg.tiers[3] };
    } else if (msg.type === 'voice' && typeof msg.on === 'boolean') {
      p.voice = msg.on;
    } else if (msg.type === 'install' && typeof msg.planet === 'string') {
      if (!p.alive) return;
      const planet = planetsState.find(pl => pl.name === msg.planet);
      if (!planet || !planet.upgrade) return;
      // Generous range + per-planet keying (see spaceship-server.js): several
      // planets share an upgrade key, so keying by planet name lets each be installed.
      const inRange = Math.hypot(planet.x - p.x, planet.y - p.y) - planet.r < 360;
      if (!inRange) return;
      // Singularity installs go in a permanent set (no re-farming); else per-region.
      const taken = inSingularity ? p.singularityTaken : p.upgradesTaken;
      if (taken.has(planet.name)) return;
      const up = UPGRADES[planet.upgrade];
      if (!up) return;
      up.apply(p);
      taken.add(planet.name);
    }
    // 'rtc' (voice signaling) intentionally ignored — solo has no peers.
  }

  // ---- Save / restore, for the account-backed save button (glitchbox-save.js) ----
  // Solo has exactly one player, so a snapshot is that pilot's ship and the
  // region they were flying in. Enemies, bullets and loot are deliberately NOT
  // kept: they respawn on their own, and restoring a half-finished dogfight
  // would drop you into incoming fire you never saw coming.
  function snapshotWorld() {
    const p = players.values().next().value;
    if (!p) return null;
    return {
      sector, totalKills, bossKillCounter,
      region: { u: currentUniverse, g: currentGalaxy, m: currentMilkyWay, sing: inSingularity },
      pilot: {
        name: p.name, shipClass: p.shipClass,
        x: p.x, y: p.y, a: p.a,
        hp: p.hp, maxHp: p.maxHp, shield: p.shield, maxShield: p.maxShield,
        warpCharge: p.warpCharge, maxWarpCharge: p.maxWarpCharge,
        kills: p.kills,
        fireRateMul: p.fireRateMul, dmgMul: p.dmgMul, warpSpeedMul: p.warpSpeedMul,
        warpRegenMul: p.warpRegenMul, shieldRegen: p.shieldRegen, speedMul: p.speedMul,
        upgradesTaken: [...p.upgradesTaken],
        singularityTaken: [...p.singularityTaken],
        travelTiers: p.travelTiers,
      },
    };
  }

  let _pendingRestore = null;
  function restoreWorld(d) {
    const p = players.values().next().value;
    if (!d || !d.pilot) return false;
    if (!p) { _pendingRestore = d; return true; }   // still in the hangar: apply on launch
    sector = d.sector || 1;
    totalKills = d.totalKills || 0;
    bossKillCounter = d.bossKillCounter || 0;
    const r = d.region || {};
    currentUniverse = r.u || 0; currentGalaxy = r.g || 0; currentMilkyWay = r.m || 0;
    inSingularity = !!r.sing;
    loadCurrentMilkyWay();
    anomalies = inSingularity ? [] : generateAnomalies();   // the Singularity has no black holes
    mergeEvent = null; mergeHoles = []; scheduleNextMerge();
    enemies.length = 0; bullets.length = 0; loot.length = 0;
    boss = null; spawnTimer = 3; hyperjumping = null;

    const q = d.pilot;
    Object.assign(p, {
      name: q.name || p.name, shipClass: q.shipClass || p.shipClass,
      x: q.x, y: q.y, a: q.a, vx: 0, vy: 0,
      hp: q.hp, maxHp: q.maxHp, shield: q.shield, maxShield: q.maxShield,
      warpCharge: q.warpCharge, maxWarpCharge: q.maxWarpCharge,
      kills: q.kills || 0,
      fireRateMul: q.fireRateMul, dmgMul: q.dmgMul, warpSpeedMul: q.warpSpeedMul,
      warpRegenMul: q.warpRegenMul, shieldRegen: q.shieldRegen, speedMul: q.speedMul,
      alive: true, respawnTimer: 0, warpActive: false, buffs: [],
    });
    // travel scopes stay as the client set them (its ROUTE panel owns them)
    p.abilityMaxCool = (ABILITIES[p.shipClass] || ABILITIES.gunship).cool;
    p.upgradesTaken = new Set(q.upgradesTaken || []);
    p.singularityTaken = new Set(q.singularityTaken || []);
    return true;
  }

  return { connect, fromClient, snapshotWorld, restoreWorld, setPaused, _dbg, _setManual, _step, _send };
})();

// A fake WebSocket pair linking the client (clientSocket) to LocalServer (serverWs).
function createLoopback() {
  const L = { open: [], message: [], close: [], error: [] };
  const clientSocket = {
    readyState: 0,
    addEventListener: (ev, fn) => { (L[ev] || (L[ev] = [])).push(fn); },
    send: (str) => { let m; try { m = JSON.parse(str); } catch { return; } LocalServer.fromClient(serverWs, m); },
    close: () => { clientSocket.readyState = 3; for (const fn of L.close) fn(); },
  };
  const serverWs = {
    readyState: 1,
    send: (str) => { for (const fn of L.message) fn({ data: str }); },
  };
  clientSocket._fireOpen = () => { clientSocket.readyState = 1; for (const fn of L.open) fn(); };
  return { clientSocket, serverWs };
}
</script>
`;

// Every rewrite below must find its target — a silent no-op here once shipped a
// "solo" build that still tried to go online. replaceOnce() fails the build instead.
function replaceOnce(src, find, repl, what) {
  const i = typeof find === 'string' ? src.indexOf(find) : src.search(find);
  if (i < 0) { console.error('FAILED: could not find ' + what + ' in spaceship-mp.html'); process.exit(1); }
  return src.replace(find, repl);
}
let out = replaceOnce(mp, '<script>', localServer + '<script>', 'the main <script>'); // inject before the main script

// Solo never goes online: no hostnet, no room-code box.
out = replaceOnce(out, "const HOSTED = location.port !== '8098' && !!window.GBHostNet;",
  "const HOSTED = false;   // solo build: the simulation runs in this page, no network", 'the HOSTED switch');

// --- Rewire connect(): swap the socket for the loopback, start the sim ---
out = replaceOnce(out, /  const wantCode = HOSTED[\s\S]*?document\.getElementById\('connStatus'\)\.textContent = 'Connecting…';/,
`  const { clientSocket, serverWs } = createLoopback();
  ws = clientSocket;
  document.getElementById('connStatus').textContent = 'Connecting…';`, 'the socket setup in connect()');

// At the end of connect()'s message listener, kick off the local connection.
out = replaceOnce(out, 
`    } else if (msg.type === 'rtc') {
      handleSignal(msg.from, msg.payload);
    }
  });
}`,
`    } else if (msg.type === 'rtc') {
      handleSignal(msg.from, msg.payload);
    }
  });
  LocalServer.connect(serverWs);
  setTimeout(() => clientSocket._fireOpen(), 0);
}`, 'the end of the message listener');

// --- Account-backed save button (solo only) ---
// The co-op page deliberately gets none of this: a live room's world belongs to
// the server, not to one player's save slot.
const saveWiring = `<script>
/* ===== GLITCHBOX save button — snapshots the embedded solo simulation ===== */
(function () {
  if (!window.GBSave) return;
  GBSave.register({
    save: function () {
      try { return LocalServer.snapshotWorld(); } catch (e) { return null; }
    },
    load: function (d) {
      if (!LocalServer.restoreWorld(d)) return;
      // The HUD redraws itself from the next server snapshot (~20/s), so there
      // is nothing to refresh here.
    },
    autosave: 30
  });
})();
</script>
`;
out = out.replace('</body>', saveWiring + '</body>');
out = out.replace('<head>', '<head>\n<script src="glitchbox-save.js"></script>');

// Cosmetic: solo branding
out = replaceOnce(out, '<title>Spaceship Co-op</title>', '<title>Spaceship</title>', 'the page title');
out = replaceOnce(out, '<span class="mode" id="modeTag">CO-OP</span>', '<span class="mode" id="modeTag">SOLO</span>', 'the mode tag');

fs.writeFileSync('spaceship-solo.html', out);
fs.writeFileSync('spaceship.html', out);   // keep both single-player filenames in sync

// --- Sanity checks ---
const checks = [
  ['LocalServer injected', out.includes('const LocalServer = (function ()')],
  ['loopback created', out.includes('createLoopback()')],
  ['no live WebSocket ctor', !out.includes('new WebSocket(')],
  ['connect wired', out.includes('LocalServer.connect(serverWs)')],
  ['buildSnapshot present', out.includes('function buildSnapshot()')],
  ['UNIVERSES present', out.includes('const UNIVERSES')],
  ['save engine linked', out.includes('src="glitchbox-save.js"')],
  ['save adapter wired', out.includes('LocalServer.snapshotWorld()')],
  ['pause hook', out.includes('setPaused')],
];
let ok = true;
for (const [name, pass] of checks) { if (!pass) ok = false; console.log((pass ? 'OK  ' : 'FAIL') + ' ' + name); }
console.log(ok ? '\nAssembled spaceship-solo.html (' + out.length + ' bytes)' : '\nASSEMBLY FAILED');
process.exit(ok ? 0 : 1);

(function () {
  "use strict";

  var cv = document.getElementById("cv");
  var ctx = cv.getContext("2d");
  var AR = "٠١٢٣٤٥٦٧٨٩";
  var BEST_KEY = "ms-mb-best-v1";
  var SEATS = 6;
  var LIVES = 3;

  function ar(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function $(id) { return document.getElementById(id); }

  var W = 0, H = 0, DPR = 1;
  var geo = { roadW: 0, roadX: 0, laneW: 0 };

  function laneX(i) { return geo.roadX + geo.laneW * (i + 0.5); }
  function horizonY() { return H * 0.29; }
  function playerY() { return H * 0.745; }
  function busW() { return clamp(geo.laneW * 0.56, 34, 60); }
  function busH() { return busW() * 1.58; }

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth || window.innerWidth;
    H = cv.clientHeight || window.innerHeight;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    geo.roadW = Math.min(W * 0.94, 430);
    geo.roadX = (W - geo.roadW) / 2;
    geo.laneW = geo.roadW / 3;
  }

  /* ---------------- sound ---------------- */
  var actx = null;
  function ac() {
    if (!actx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { actx = new C(); } catch (e) { return null; }
    }
    if (actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
    return actx;
  }
  function tone(freq, dur, type, gain, delay, slideTo) {
    var a = ac();
    if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function honk() { tone(430, 0.08, "square", 0.045); tone(560, 0.08, "square", 0.035, 0.02); }
  function chime() { tone(900, 0.08, "triangle", 0.09); tone(1340, 0.12, "triangle", 0.07, 0.055); }
  function fullBus() { [660, 880, 1120].forEach(function (f, i) { tone(f, 0.15, "triangle", 0.09, i * 0.07); }); }
  function crash() {
    var a = ac();
    if (!a) return;
    var len = Math.floor(a.sampleRate * 0.28);
    var buf = a.createBuffer(1, len, a.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    var s = a.createBufferSource(); s.buffer = buf;
    var f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1400;
    var g = a.createGain(); g.gain.value = 0.2;
    s.connect(f); f.connect(g); g.connect(a.destination); s.start();
    tone(72, 0.28, "sine", 0.13);
  }
  function buzz(p) { if (navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } }

  /* ---------------- state ---------------- */
  var G = {
    running: false, t: 0, dist: 0, speed: 250, money: 0, pax: 0, totalPax: 0,
    lane: 1, x: 0, tx: 0, tilt: 0, lives: LIVES, objs: [], spawnT: 1.5,
    shake: 0, flash: 0, gold: 0, last: 0, raf: 0, best: 0
  };

  function bestScore() {
    var v = 0;
    try { v = parseInt(localStorage.getItem(BEST_KEY) || "0", 10) || 0; } catch (e) {}
    return v;
  }

  /* ---------------- hud ---------------- */
  var hudCache = { money: -1, dist: -1, lives: -1, pax: -1 };
  function hud(force) {
    var m = Math.floor(G.money), d = Math.floor(G.dist);
    if (force || m !== hudCache.money) { $("moneyV").textContent = ar(m); hudCache.money = m; }
    if (force || d !== hudCache.dist) { $("distV").textContent = ar(d); hudCache.dist = d; }
    if (force || G.lives !== hudCache.lives) {
      var h = "";
      for (var i = 0; i < LIVES; i++) {
        h += '<svg viewBox="0 0 24 24" fill="currentColor" class="' + (i < G.lives ? "" : "off") + '">' +
          '<path d="M12 21s-7.5-4.7-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 12c-1.8 4.3-9.3 9-9.3 9z"/></svg>';
      }
      $("hearts").innerHTML = h;
      hudCache.lives = G.lives;
    }
    if (force || G.pax !== hudCache.pax) {
      var s = "";
      for (var j = 0; j < SEATS; j++) s += '<i class="' + (j < G.pax ? "on" : "") + '"></i>';
      $("seats").innerHTML = s;
      hudCache.pax = G.pax;
    }
  }

  /* ---------------- spawn ---------------- */
  function spawn() {
    var busy = {};
    for (var i = 0; i < G.objs.length; i++) if (G.objs[i].y < 170) busy[G.objs[i].lane] = 1;
    var free = [0, 1, 2].filter(function (l) { return !busy[l]; });
    if (!free.length) return;
    var lane = free[Math.floor(Math.random() * free.length)];
    var r = Math.random();
    var type = r < 0.40 ? "pax" : r < 0.60 ? "bump" : r < 0.80 ? "hole" : (r < 0.90 ? "car" : "tuk");
    G.objs.push({ type: type, lane: lane, y: -90, seed: Math.random() * 6.28, hit: false });
  }

  /* ---------------- update ---------------- */
  function update(dt) {
    G.t += dt;
    G.speed = 235 + Math.min(320, G.t * 4.6);
    G.dist += G.speed * dt / 24;

    // movement
    var k = Math.min(1, dt * 15);
    G.x += (G.tx - G.x) * k;
    G.tilt += ((G.tx - G.x) / (geo.laneW || 1) * 0.2 - G.tilt) * Math.min(1, dt * 10);

    // spawn
    G.spawnT -= dt;
    if (G.spawnT <= 0) {
      spawn();
      var base = Math.max(0.40, 0.94 - G.t * 0.013);
      G.spawnT = base * (0.82 + Math.random() * 0.45);
    }

    var py = playerY(), pw = busW(), ph = busH();
    var keep = [];
    for (var i = 0; i < G.objs.length; i++) {
      var o = G.objs[i];
      var rel = o.type === "car" ? G.speed * 0.66 : o.type === "tuk" ? G.speed * 0.8 : G.speed;
      o.y += rel * dt;
      if (o.y > H + 120) continue;

      if (!o.hit) {
        var ox = laneX(o.lane);
        var ow = o.type === "pax" ? pw * 0.42 : o.type === "bump" ? geo.laneW * 0.86 :
                 o.type === "hole" ? geo.laneW * 0.6 : pw * 0.9;
        var oh = o.type === "pax" ? pw * 0.62 : o.type === "bump" ? 16 :
                 o.type === "hole" ? 26 : ph * 0.9;
        var pax = o.type === "pax";
        var hitY = Math.abs(o.y - py) < (ph / 2 + oh / 2) * (pax ? 0.9 : 0.86);
        var hitX = Math.abs(ox - G.x) < (pw / 2 + ow / 2) * (pax ? 0.82 : 0.74);

        if (hitY && hitX) {
          if (o.type === "pax") {
            o.hit = true;
            G.money += 10;
            G.pax++;
            G.totalPax++;
            chime();
            buzz(10);
            if (G.pax >= SEATS) {
              G.pax = 0;
              G.money += 30;
              G.gold = 1;
              fullBus();
              buzz([10, 40, 10]);
            }
            hud();
            continue;
          } else {
            o.hit = true;
            G.lives--;
            G.shake = 1;
            G.flash = 1;
            crash();
            buzz(60);
            hud();
            if (G.lives <= 0) { gameOver(); return; }
            continue;
          }
        }
      }
      keep.push(o);
    }
    G.objs = keep;

    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 2.6);
    if (G.flash > 0) G.flash = Math.max(0, G.flash - dt * 2.2);
    if (G.gold > 0) G.gold = Math.max(0, G.gold - dt * 1.4);
    hud();
  }

  /* ---------------- drawing ---------------- */
  function rr(x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawSky(hz) {
    var g = ctx.createLinearGradient(0, 0, 0, hz + 30);
    g.addColorStop(0, "#1d1730");
    g.addColorStop(0.5, "#5a2f33");
    g.addColorStop(0.82, "#b95c33");
    g.addColorStop(1, "#e08a45");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, hz + 30);

    // sun
    var sx = W * 0.72, sy = hz - 18, sr = Math.min(W * 0.09, 40);
    var sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr * 2.6);
    sg.addColorStop(0, "rgba(255,214,140,.95)");
    sg.addColorStop(0.35, "rgba(255,168,90,.45)");
    sg.addColorStop(1, "rgba(255,140,80,0)");
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(sx, sy, sr * 2.6, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#ffd88f";
    ctx.beginPath(); ctx.arc(sx, sy, sr * 0.62, 0, 6.2832); ctx.fill();

    // far skyline
    var off = (G.dist * 2.4) % 46;
    ctx.fillStyle = "rgba(24,18,34,.75)";
    for (var i = -1; i < Math.ceil(W / 46) + 2; i++) {
      var bx = i * 46 - off;
      var seed = Math.abs((i * 37) % 7);
      var bh = 24 + seed * 9;
      ctx.fillRect(bx, hz - bh, 38, bh);
      if (seed % 2 === 0) {
        ctx.fillRect(bx + 14, hz - bh - 12, 6, 12);
      }
    }
    // near skyline
    var off2 = (G.dist * 5.5) % 62;
    ctx.fillStyle = "rgba(14,11,20,.92)";
    for (var j = -1; j < Math.ceil(W / 62) + 2; j++) {
      var cx = j * 62 - off2;
      var s2 = Math.abs((j * 53) % 5);
      var ch = 14 + s2 * 11;
      ctx.fillRect(cx, hz - ch + 6, 48, ch);
    }
    // haze line
    ctx.fillStyle = "rgba(255,170,110,.18)";
    ctx.fillRect(0, hz - 2, W, 3);
  }

  function drawRoad(hz) {
    ctx.fillStyle = "#1a1613";
    ctx.fillRect(0, hz, W, H - hz);

    // shoulders
    ctx.fillStyle = "#2a241f";
    ctx.fillRect(geo.roadX - 10, hz, 10, H - hz);
    ctx.fillRect(geo.roadX + geo.roadW, hz, 10, H - hz);

    // road
    var rg = ctx.createLinearGradient(0, hz, 0, H);
    rg.addColorStop(0, "#241f1b");
    rg.addColorStop(1, "#2c2621");
    ctx.fillStyle = rg;
    ctx.fillRect(geo.roadX, hz, geo.roadW, H - hz);

    // curbs
    ctx.fillStyle = "rgba(242,177,52,.55)";
    ctx.fillRect(geo.roadX, hz, 3, H - hz);
    ctx.fillRect(geo.roadX + geo.roadW - 3, hz, 3, H - hz);

    // asphalt speckle
    ctx.fillStyle = "rgba(255,255,255,.03)";
    var span = H - hz;
    for (var i = 0; i < 90; i++) {
      var px = geo.roadX + 6 + ((i * 97) % Math.max(1, Math.floor(geo.roadW - 12)));
      var py = hz + ((i * 151 + G.dist * 11) % Math.max(1, span));
      ctx.fillRect(px, py, 2, 2);
    }

    // dashes
    var period = 66, dashH = 34;
    var off = (G.dist * 9) % period;
    ctx.fillStyle = "rgba(247,241,230,.22)";
    for (var k = 1; k < 3; k++) {
      var x = geo.roadX + geo.laneW * k;
      for (var y = hz - period + off; y < H; y += period) {
        ctx.fillRect(x - 2, y, 4, dashH);
      }
    }
  }

  function drawPax(o, t) {
    var x = laneX(o.lane);
    var bob = Math.sin(t * 6 + o.seed) * 1.6;
    var y = o.y + bob;
    var pw = busW();
    var s = pw / 52;

    ctx.fillStyle = "rgba(0,0,0,.35)";
    ctx.beginPath(); ctx.ellipse(x, y + 16 * s, 13 * s, 5 * s, 0, 0, 6.2832); ctx.fill();

    // body
    ctx.fillStyle = "#4a7fc1";
    rr(x - 7 * s, y - 6 * s, 14 * s, 20 * s, 5 * s); ctx.fill();
    // arm up (calling the bus)
    ctx.strokeStyle = "#4a7fc1"; ctx.lineWidth = 3.4 * s; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x + 5 * s, y + 1 * s); ctx.lineTo(x + 12 * s, y - 9 * s + bob * 2); ctx.stroke();
    // head
    ctx.fillStyle = "#e8c6a0";
    ctx.beginPath(); ctx.arc(x, y - 13 * s, 6 * s, 0, 6.2832); ctx.fill();
    // hair
    ctx.fillStyle = "#2b2118";
    ctx.beginPath(); ctx.arc(x, y - 15 * s, 6 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    // coin sparkle
    ctx.fillStyle = "rgba(242,177,52," + (0.5 + 0.5 * Math.sin(t * 4 + o.seed)) + ")";
    ctx.beginPath(); ctx.arc(x - 9 * s, y - 16 * s, 2 * s, 0, 6.2832); ctx.fill();
  }

  function drawBump(o) {
    var x = laneX(o.lane), y = o.y;
    var w = geo.laneW * 0.94, h = 18;
    ctx.fillStyle = "rgba(0,0,0,.45)";
    rr(x - w / 2, y - h / 2 + 4, w, h, 7); ctx.fill();
    var g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, "#9c7837");
    g.addColorStop(1, "#6a5124");
    ctx.fillStyle = g;
    rr(x - w / 2, y - h / 2, w, h, 7); ctx.fill();
    ctx.fillStyle = "#f2c14e";
    for (var i = 0; i < 6; i++) {
      ctx.fillRect(x - w / 2 + 6 + i * (w - 12) / 6, y - h / 2 + 4, (w - 12) / 12, h - 8);
    }
    ctx.fillStyle = "rgba(255,255,255,.14)";
    ctx.fillRect(x - w / 2 + 4, y - h / 2 + 1.5, w - 8, 2);
  }

  function drawHole(o) {
    var x = laneX(o.lane), y = o.y;
    var w = geo.laneW * 0.62, h = 26;
    ctx.fillStyle = "#0b0908";
    ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "rgba(120,104,88,.55)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y - 1, w / 2 + 2, h / 2 + 1.5, 0, 0, 6.2832); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.05)";
    ctx.beginPath(); ctx.ellipse(x - 3, y - 3, w / 4, h / 5, 0, 0, 6.2832); ctx.fill();
  }

  function drawCar(o) {
    var x = laneX(o.lane), y = o.y;
    var w = busW() * 0.9, h = busH() * 0.9;
    ctx.fillStyle = "rgba(0,0,0,.4)";
    rr(x - w / 2 + 2, y - h / 2 + 5, w, h, 8); ctx.fill();
    ctx.fillStyle = o.seed > 3.14 ? "#b8452f" : "#3f6fa8";
    rr(x - w / 2, y - h / 2, w, h, 8); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,.26)";
    rr(x - w / 2 + 3, y - h / 2 + 3, w - 6, h * 0.2, 4); ctx.fill();
    ctx.fillStyle = "rgba(220,235,255,.45)";
    rr(x - w / 2 + 5, y - h * 0.08, w - 10, h * 0.15, 3); ctx.fill();
    ctx.fillStyle = "#ffe9a8";
    ctx.fillRect(x - w / 2 + 4, y + h / 2 - 5, 6, 3);
    ctx.fillRect(x + w / 2 - 10, y + h / 2 - 5, 6, 3);
  }

  function drawTuk(o) {
    var x = laneX(o.lane), y = o.y;
    var w = busW() * 0.62, h = busH() * 0.66;
    ctx.fillStyle = "rgba(0,0,0,.4)";
    rr(x - w / 2 + 2, y - h / 2 + 4, w, h, 7); ctx.fill();
    // canopy (dark roof)
    ctx.fillStyle = "#1f1b17";
    rr(x - w / 2 - 2, y - h / 2 - 3, w + 4, h * 0.34, 6); ctx.fill();
    // body
    var g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, "#d9a52c");
    g.addColorStop(0.5, "#f5c94a");
    g.addColorStop(1, "#d9a52c");
    ctx.fillStyle = g;
    rr(x - w / 2, y - h / 2 + 2, w, h, 7); ctx.fill();
    // black stripe
    ctx.fillStyle = "rgba(24,20,16,.85)";
    ctx.fillRect(x - w / 2, y + h * 0.04, w, h * 0.09);
    // windshield
    ctx.fillStyle = "rgba(225,240,255,.5)";
    rr(x - w / 2 + 4, y - h / 2 + 5, w - 8, h * 0.14, 3); ctx.fill();
    // headlight
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath(); ctx.arc(x, y + h / 2 - 5, 3, 0, 6.2832); ctx.fill();
  }

  function drawBus() {
    var x = G.x, y = playerY();
    var w = busW(), h = busH();
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(G.tilt);

    // shadow
    ctx.fillStyle = "rgba(0,0,0,.42)";
    rr(-w / 2 + 2, -h / 2 + 7, w, h, 9); ctx.fill();

    // body
    var g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, "#d9d3c2");
    g.addColorStop(0.35, "#fdfaf1");
    g.addColorStop(1, "#e2dbca");
    ctx.fillStyle = g;
    rr(-w / 2, -h / 2, w, h, 9); ctx.fill();

    // blue stripe (Hiace style)
    ctx.fillStyle = "#2a6bb5";
    ctx.fillRect(-w / 2, h * 0.02, w, h * 0.1);
    ctx.fillStyle = "#1e4f88";
    ctx.fillRect(-w / 2, h * 0.12, w, h * 0.03);

    // windshield
    ctx.fillStyle = "#26384d";
    rr(-w * 0.38, -h / 2 + 5, w * 0.76, h * 0.2, 4); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.18)";
    rr(-w * 0.34, -h / 2 + 7, w * 0.3, h * 0.07, 2); ctx.fill();

    // rear window
    ctx.fillStyle = "#26384d";
    rr(-w * 0.34, h / 2 - h * 0.18, w * 0.68, h * 0.11, 3); ctx.fill();

    // roof rack
    ctx.fillStyle = "rgba(28,26,23,.13)";
    ctx.fillRect(-w * 0.3, -h * 0.1, w * 0.6, h * 0.022);
    ctx.fillRect(-w * 0.3, -h * 0.04, w * 0.6, h * 0.022);

    // wheels
    ctx.fillStyle = "#16130f";
    rr(-w / 2 - 1.5, -h * 0.32, 4, h * 0.16, 2); ctx.fill();
    rr(w / 2 - 2.5, -h * 0.32, 4, h * 0.16, 2); ctx.fill();
    rr(-w / 2 - 1.5, h * 0.2, 4, h * 0.16, 2); ctx.fill();
    rr(w / 2 - 2.5, h * 0.2, 4, h * 0.16, 2); ctx.fill();

    // headlights
    ctx.fillStyle = "#ffe9a8";
    ctx.fillRect(-w * 0.42, -h / 2 + 1, 5, 3);
    ctx.fillRect(w * 0.3, -h / 2 + 1, 5, 3);

    ctx.restore();
  }

  function draw() {
    var hz = horizonY();
    ctx.save();
    if (G.shake > 0) {
      var s = G.shake * 7;
      ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    }
    drawSky(hz);
    drawRoad(hz);

    var sorted = G.objs.slice().sort(function (a, b) { return a.y - b.y; });
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, hz, W, H - hz);
    ctx.clip();
    for (var i = 0; i < sorted.length; i++) {
      var o = sorted[i];
      if (o.type === "pax") drawPax(o, G.t);
      else if (o.type === "bump") drawBump(o);
      else if (o.type === "hole") drawHole(o);
      else if (o.type === "tuk") drawTuk(o);
      else drawCar(o);
    }
    ctx.restore();
    drawBus();
    ctx.restore();

    if (G.flash > 0) {
      ctx.fillStyle = "rgba(255,60,60," + (G.flash * 0.3) + ")";
      ctx.fillRect(0, 0, W, H);
    }
    if (G.gold > 0) {
      ctx.fillStyle = "rgba(242,177,52," + (G.gold * 0.16) + ")";
      ctx.fillRect(0, 0, W, H);
    }
    // vignette
    var vg = ctx.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.85);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,.38)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  /* ---------------- loop ---------------- */
  function loop(now) {
    if (!G.running) return;
    var dt = Math.min(0.05, (now - G.last) / 1000);
    G.last = now;
    update(dt);
    if (!G.running) return;
    draw();
    G.raf = requestAnimationFrame(loop);
  }

  /* ---------------- flow ---------------- */
  function start() {
    resize();
    G.running = true;
    G.t = 0; G.dist = 0; G.speed = 250; G.money = 0; G.pax = 0; G.totalPax = 0;
    G.lives = LIVES; G.objs = []; G.spawnT = 1.5; G.shake = 0; G.flash = 0; G.gold = 0;
    G.lane = 1; G.x = laneX(1); G.tx = G.x; G.tilt = 0;
    hudCache.money = hudCache.dist = hudCache.lives = hudCache.pax = -1;
    $("ovStart").hidden = true;
    $("ovEnd").hidden = true;
    hud(true);
    ac();
    honk();
    G.last = performance.now();
    cancelAnimationFrame(G.raf);
    G.raf = requestAnimationFrame(loop);
  }

  function gameOver() {
    G.running = false;
    cancelAnimationFrame(G.raf);
    draw();
    var money = Math.floor(G.money);
    var best = bestScore();
    var isBest = money > best;
    if (isBest) {
      try { localStorage.setItem(BEST_KEY, String(money)); } catch (e) {}
      best = money;
    }
    $("endMoney").textContent = ar(money);
    $("endDist").textContent = ar(Math.floor(G.dist));
    $("endPax").textContent = ar(G.totalPax);
    $("newBest").hidden = !isBest;
    $("endTitle").textContent = money >= 200 ? "أشطر سواق" : money >= 100 ? "يوم كويس" : "العربية باظت";
    $("bestStart").textContent = ar(best);
    $("ovEnd").hidden = false;
    tone(300, 0.3, "sawtooth", 0.07, 0, 90);
  }

  function move(dir) {
    if (!G.running) return;
    var n = G.lane + dir;
    if (n < 0 || n > 2) { tone(240, 0.06, "square", 0.03); return; }
    G.lane = n;
    G.tx = laneX(n);
    honk();
    buzz(8);
  }

  /* ---------------- events ---------------- */
  cv.addEventListener("pointerdown", function (e) {
    if (!G.running) return;
    var rect = cv.getBoundingClientRect();
    var x = e.clientX - rect.left;
    move(x < rect.width / 2 ? -1 : 1);
  });
  document.addEventListener("keydown", function (e) {
    if (!G.running) return;
    if (e.key === "ArrowLeft" || e.key === "a") move(-1);
    if (e.key === "ArrowRight" || e.key === "d") move(1);
    if (e.key === " ") { e.preventDefault(); start(); }
  });
  $("startBtn").addEventListener("click", start);
  $("againBtn").addEventListener("click", start);

  window.addEventListener("resize", function () {
    resize();
    if (!G.running) { draw(); }
  });
  window.addEventListener("orientationchange", function () {
    setTimeout(function () { resize(); if (!G.running) draw(); }, 220);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && G.running) {
      G.running = false;
      cancelAnimationFrame(G.raf);
      gameOver();
    }
  });

  /* ---------------- boot ---------------- */
  resize();
  G.x = laneX(1);
  G.tx = G.x;
  $("bestStart").textContent = ar(bestScore());
  hud(true);
  draw();
})();

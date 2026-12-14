/* ------------------------------------------------------------------
   Drive through the work.

   A top-down rally map where every stop is a part of the portfolio.
   No engine, no libraries. The whole world is drawn once into an
   offscreen canvas, the car and the tyre marks are drawn on top each
   frame, and a low internal resolution scaled up gives the chunky look
   the Dustline game has.

   The content itself lives in the page, in #content. This file only
   moves it onto the screen, so the portfolio reads without any of this
   running.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  /* ---------------------------------------------------------------- World */

  var W = 3400, H = 2400;          // world size, in units
  var PIX = 2;                     // internal resolution divisor, for the chunky look
  var UNITS_PER_M = 8;             // only used to print a believable distance

  var COL = {
    dust:   '#2a2521',
    dust2:  '#332c26',
    grass:  '#1d2a1f',
    road:   '#15171c',
    roadIn: '#1b1e28',
    kerbA:  '#c8382a',
    kerbB:  '#e8e2d2',
    paper:  '#f3f0e6',
    ink:    '#11131a',
    hot:    '#ff5a1f',
    sun:    '#ffd23f',
    mute:   '#9ba1ae'
  };

  /* The ring, as a closed polyline. Everything else hangs off it. */
  var RING = [
    [380, 1180], [370, 760], [620, 430], [1080, 330], [1560, 300],
    [2120, 330], [2680, 470], [3000, 820], [3030, 1320], [2880, 1790],
    [2480, 2070], [1900, 2160], [1260, 2140], [760, 2000], [440, 1640]
  ];

  /* Short spurs out to the stops that sit off the ring. */
  var SPURS = [
    [[1080, 330], [1150, 640]],
    [[2680, 470], [2560, 700]],
    [[1900, 2160], [1700, 1900]],
    [[760, 2000], [640, 1780]]
  ];

  /* The six stops. `key` matches a data-stop in the page. */
  var STOPS = [
    { key: 'start',   no: '00', name: 'Start line', sub: 'Who and what',      x: 400,  y: 1180, band: ['#ff5a1f', '#ffd23f', '#f3f0e6'] },
    { key: 'site1',   no: '01', name: 'Vivid Ads',  sub: 'AI visibility',     x: 1150, y: 700,  band: ['#00843d', '#f3f0e6', '#00843d'] },
    { key: 'site2',   no: '02', name: 'Greener',    sub: 'By Default',        x: 2560, y: 760,  band: ['#3c3b6e', '#f3f0e6', '#b22234'] },
    { key: 'site3',   no: '03', name: 'Pathways',   sub: 'Food policy jobs',  x: 3000, y: 1500, band: ['#3c3b6e', '#f3f0e6', '#b22234'] },
    { key: 'depot',   no: '04', name: 'Depot',      sub: 'About and stack',   x: 1700, y: 1880, band: ['#01411c', '#f3f0e6', '#01411c'] },
    { key: 'control', no: '05', name: 'Control',    sub: 'Hire me',           x: 640,  y: 1760, band: ['#ff5a1f', '#ffd23f', '#ff5a1f'] }
  ];

  var PAD_W = 300, PAD_H = 190, TRIGGER = 215;

  /* ---------------------------------------------------------------- Helpers */

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* A small deterministic generator, so the scenery is the same every
     visit and nothing has to be stored. */
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function strokePath(ctx, pts, closed, width, colour, cap) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    if (closed) ctx.closePath();
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.lineCap = cap || 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  /* ---------------------------------------------------------------- Layers */

  function makeCanvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  var ground = makeCanvas(W, H);            // roads, pads, scenery: drawn once
  var marks = makeCanvas(W >> 1, H >> 1);   // tyre marks, half scale, drawn into forever
  var maskW = W >> 2, maskH = H >> 2;
  var surface = null;                       // 1 where there is road or pad

  function buildWorld() {
    var g = ground.getContext('2d');

    /* Ground: dust, with a drift of darker patches so it is not flat. */
    g.fillStyle = COL.dust;
    g.fillRect(0, 0, W, H);
    var r = rng(7);
    for (var i = 0; i < 900; i++) {
      var x = r() * W, y = r() * H, s = 40 + r() * 190;
      g.fillStyle = r() < .5 ? COL.dust2 : COL.grass;
      g.globalAlpha = .18 + r() * .22;
      g.beginPath();
      g.ellipse(x, y, s, s * (.4 + r() * .5), r() * 3.14, 0, 6.3);
      g.fill();
    }
    g.globalAlpha = 1;

    /* Roads. Wide dark base, a lighter inner lane, then kerbs. */
    strokePath(g, RING, true, 180, COL.road);
    SPURS.forEach(function (s) { strokePath(g, s, false, 150, COL.road); });
    STOPS.forEach(function (s) {
      g.fillStyle = COL.road;
      g.fillRect(s.x - PAD_W / 2 - 40, s.y - PAD_H / 2 - 40, PAD_W + 80, PAD_H + 80);
    });
    strokePath(g, RING, true, 150, COL.roadIn);
    SPURS.forEach(function (s) { strokePath(g, s, false, 124, COL.roadIn); });

    kerbs(g);
    buildSurfaceMask();   // built before the scenery, which uses it to stay off the road
    scenery(g);
    STOPS.forEach(function (s) { pad(g, s); });
    gantry(g);
  }

  /* Red and white kerb dashes down both edges of the ring. */
  function kerbs(g) {
    var half = 78, step = 46, flip = 0;
    for (var i = 0; i < RING.length; i++) {
      var a = RING[i], b = RING[(i + 1) % RING.length];
      var dx = b[0] - a[0], dy = b[1] - a[1];
      var len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      var nx = -uy, ny = ux;
      for (var d = 0; d < len; d += step) {
        flip++;
        g.fillStyle = (flip & 1) ? COL.kerbA : COL.kerbB;
        for (var side = -1; side <= 1; side += 2) {
          var cx = a[0] + ux * d + nx * half * side;
          var cy = a[1] + uy * d + ny * half * side;
          g.save();
          g.translate(cx, cy);
          g.rotate(Math.atan2(uy, ux));
          g.fillRect(-step / 2, -5, step - 4, 10);
          g.restore();
        }
      }
    }
  }

  /* Rocks, scrub and tyre stacks, kept off the road by the mask. */
  function scenery(g) {
    var r = rng(991);
    for (var i = 0; i < 1400; i++) {
      var x = 40 + r() * (W - 80), y = 40 + r() * (H - 80);
      /* The mask already knows where the road is. Reading it is far
         cheaper than sampling the canvas 1400 times. */
      if (onRoad(x, y)) continue;
      var kind = r();
      if (kind < .5) {
        var s = 6 + r() * 16;
        g.fillStyle = 'rgba(0,0,0,.35)';
        g.fillRect(x - s / 2 + 3, y - s / 2 + 4, s, s);
        g.fillStyle = r() < .5 ? '#4a4038' : '#574b40';
        g.fillRect(x - s / 2, y - s / 2, s, s);
        g.fillStyle = 'rgba(255,255,255,.12)';
        g.fillRect(x - s / 2, y - s / 2, s, 3);
      } else if (kind < .86) {
        var b = 10 + r() * 18;
        g.fillStyle = 'rgba(0,0,0,.3)';
        g.fillRect(x - b / 2 + 3, y - b / 2 + 4, b, b);
        g.fillStyle = r() < .5 ? '#2f4330' : '#3a5038';
        g.fillRect(x - b / 2, y - b / 2, b, b);
      } else {
        for (var t = 0; t < 3; t++) {
          g.fillStyle = t === 1 ? '#e8e2d2' : '#15171c';
          g.beginPath();
          g.arc(x + t * 15, y, 9, 0, 6.3);
          g.fill();
        }
      }
    }
  }

  /* A stop: a rally plate painted flat on the ground. */
  function pad(g, s) {
    var x = s.x - PAD_W / 2, y = s.y - PAD_H / 2;

    g.fillStyle = 'rgba(0,0,0,.45)';
    g.fillRect(x + 6, y + 8, PAD_W, PAD_H);

    g.fillStyle = COL.paper;
    g.fillRect(x, y, PAD_W, PAD_H);

    var bw = PAD_W / s.band.length;
    s.band.forEach(function (c, i) {
      g.fillStyle = c;
      g.fillRect(x + i * bw, y, bw, 16);
    });

    /* Rivets, the same four corners as the plates in the page. */
    g.fillStyle = 'rgba(0,0,0,.3)';
    [[12, 28], [PAD_W - 12, 28], [12, PAD_H - 12], [PAD_W - 12, PAD_H - 12]].forEach(function (p) {
      g.beginPath();
      g.arc(x + p[0], y + p[1], 4, 0, 6.3);
      g.fill();
    });

    g.fillStyle = 'rgba(21,23,28,.16)';
    g.font = '900 120px "Saira Extra Condensed", Impact, sans-serif';
    g.textAlign = 'right';
    g.textBaseline = 'alphabetic';
    g.fillText(s.no, x + PAD_W - 16, y + PAD_H - 16);

    g.fillStyle = '#15171c';
    g.textAlign = 'left';
    g.font = '900 54px "Saira Extra Condensed", Impact, sans-serif';
    g.fillText(s.name.toUpperCase(), x + 18, y + 86);
    g.font = '600 22px "Barlow Semi Condensed", sans-serif';
    g.fillStyle = '#4a4e56';
    g.fillText(s.sub, x + 20, y + 116);
  }

  /* The start gantry, over the road at the start line. */
  function gantry(g) {
    var s = STOPS[0];
    var y = s.y - PAD_H / 2 - 120;
    g.fillStyle = 'rgba(0,0,0,.4)';
    g.fillRect(s.x - 210 + 6, y + 8, 420, 58);
    g.fillStyle = COL.ink;
    g.fillRect(s.x - 210, y, 420, 58);
    g.fillStyle = COL.hot;
    g.fillRect(s.x - 210, y, 420, 7);
    g.fillStyle = COL.paper;
    g.font = '900 44px "Saira Extra Condensed", Impact, sans-serif';
    g.textAlign = 'center';
    g.fillText('ABDULLAH FAWAD', s.x, y + 47);
    g.textAlign = 'left';
  }

  /* A quarter-scale map of where the road is, for the off-road penalty. */
  function buildSurfaceMask() {
    var m = makeCanvas(maskW, maskH);
    var c = m.getContext('2d');
    c.scale(1 / 4, 1 / 4);
    c.fillStyle = '#000';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#fff';
    strokePath(c, RING, true, 150, '#fff');
    SPURS.forEach(function (s) { strokePath(c, s, false, 124, '#fff'); });
    c.fillStyle = '#fff';
    STOPS.forEach(function (s) {
      c.fillRect(s.x - PAD_W / 2 - 40, s.y - PAD_H / 2 - 40, PAD_W + 80, PAD_H + 80);
    });
    var data = c.getImageData(0, 0, maskW, maskH).data;
    surface = new Uint8Array(maskW * maskH);
    for (var i = 0; i < surface.length; i++) surface[i] = data[i * 4] > 120 ? 1 : 0;
  }

  function onRoad(x, y) {
    var mx = (x / 4) | 0, my = (y / 4) | 0;
    if (mx < 0 || my < 0 || mx >= maskW || my >= maskH) return 0;
    return surface[my * maskW + mx];
  }

  /* ---------------------------------------------------------------- Car */

  var car = {
    x: STOPS[0].x, y: STOPS[0].y + 230, a: -Math.PI / 2,
    vx: 0, vy: 0, slip: 0, speed: 0
  };

  var MAX = 560, ACCEL = 700, BRAKE = 1000, REVERSE = 240;

  function stepCar(dt) {
    var f = Math.cos(car.a), fy = Math.sin(car.a);
    var rx = -fy, ry = f;

    var vf = car.vx * f + car.vy * fy;
    var vr = car.vx * rx + car.vy * ry;

    var road = onRoad(car.x, car.y);
    var gripBase = road ? .90 : .80;
    var topSpeed = road ? MAX : MAX * .62;

    if (input.gas) vf += ACCEL * dt * (road ? 1 : .55);
    if (input.brake) {
      if (vf > 4) vf -= BRAKE * dt;
      else vf = Math.max(-REVERSE, vf - ACCEL * .7 * dt);
    }
    if (!input.gas && !input.brake) vf *= Math.pow(.993, dt * 60);

    vf = clamp(vf, -REVERSE, topSpeed);

    /* The handbrake is the whole point: it lets go of the back end. */
    var lat = Math.pow(input.hb ? .975 : gripBase, dt * 60);
    vr *= lat;

    var speed = Math.hypot(vf, vr);
    var grips = clamp(Math.abs(vf) / 140, 0, 1);
    var steer = (input.left ? -1 : 0) + (input.right ? 1 : 0);
    var rate = steer * 2.5 * grips * (input.hb ? 1.5 : 1) * (road ? 1 : .8);
    car.a += rate * dt * (vf < -2 ? -1 : 1);

    f = Math.cos(car.a); fy = Math.sin(car.a);
    rx = -fy; ry = f;
    car.vx = f * vf + rx * vr;
    car.vy = fy * vf + ry * vr;

    car.x = clamp(car.x + car.vx * dt, 30, W - 30);
    car.y = clamp(car.y + car.vy * dt, 30, H - 30);

    car.slip = Math.abs(vr);
    car.speed = speed;

    if (car.slip > 70 && speed > 60) layMarks();
  }

  var mc = marks.getContext('2d');

  function layMarks() {
    var f = Math.cos(car.a), fy = Math.sin(car.a);
    var rx = -fy, ry = f;
    mc.fillStyle = 'rgba(10,10,12,.5)';
    for (var s = -1; s <= 1; s += 2) {
      var px = car.x - f * 15 + rx * 11 * s;
      var py = car.y - fy * 15 + ry * 11 * s;
      mc.beginPath();
      mc.arc(px / 2, py / 2, 2.6, 0, 6.3);
      mc.fill();
    }
  }

  function drawCar(ctx) {
    ctx.save();
    ctx.translate(car.x, car.y);

    ctx.fillStyle = 'rgba(0,0,0,.4)';
    ctx.save();
    ctx.rotate(car.a);
    ctx.fillRect(-20 + 4, -13 + 6, 44, 26);
    ctx.restore();

    ctx.rotate(car.a);

    /* Wheels first, so the body sits on them. */
    ctx.fillStyle = '#0d0f13';
    [[13, -14], [13, 8], [-15, -14], [-15, 8]].forEach(function (w) {
      ctx.fillRect(w[0], w[1], 10, 6);
    });

    ctx.fillStyle = COL.hot;
    ctx.fillRect(-20, -12, 44, 24);

    ctx.fillStyle = '#d6410f';
    ctx.fillRect(-20, -12, 44, 4);
    ctx.fillRect(-20, 8, 44, 4);

    ctx.fillStyle = '#15171c';
    ctx.fillRect(-4, -10, 13, 20);   // cabin
    ctx.fillStyle = '#39414f';
    ctx.fillRect(9, -8, 4, 16);      // windscreen

    ctx.fillStyle = COL.paper;
    ctx.fillRect(-12, -10, 7, 20);   // door number panel

    ctx.fillStyle = COL.sun;
    ctx.fillRect(22, -9, 3, 5);
    ctx.fillRect(22, 4, 3, 5);

    ctx.restore();
  }

  /* Dust kicked up while the back end is out. */
  var puffs = [];

  function dust(dt) {
    if (car.slip > 90 && car.speed > 80 && puffs.length < 90) {
      var f = Math.cos(car.a), fy = Math.sin(car.a);
      puffs.push({
        x: car.x - f * 20 + (Math.random() - .5) * 18,
        y: car.y - fy * 20 + (Math.random() - .5) * 18,
        r: 5 + Math.random() * 7, life: 1,
        road: onRoad(car.x, car.y)
      });
    }
    for (var i = puffs.length - 1; i >= 0; i--) {
      var p = puffs[i];
      p.life -= dt * 1.5;
      p.r += dt * 26;
      if (p.life <= 0) puffs.splice(i, 1);
    }
  }

  function drawDust(ctx) {
    for (var i = 0; i < puffs.length; i++) {
      var p = puffs[i];
      ctx.globalAlpha = p.life * (p.road ? .18 : .4);
      ctx.fillStyle = p.road ? '#6b6f78' : '#8b7a63';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.3);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------- Input */

  var input = { left: 0, right: 0, gas: 0, brake: 0, hb: 0 };
  var moved = false;

  var KEYS = {
    ArrowLeft: 'left', a: 'left', A: 'left',
    ArrowRight: 'right', d: 'right', D: 'right',
    ArrowUp: 'gas', w: 'gas', W: 'gas',
    ArrowDown: 'brake', s: 'brake', S: 'brake',
    ' ': 'hb'
  };

  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !sheet.hidden) { closeSheet(); return; }
    if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && near && sheet.hidden) {
      if (document.activeElement === document.body || document.activeElement === prompt) {
        openSheet(near.key);
        e.preventDefault();
      }
      return;
    }
    var k = KEYS[e.key];
    if (k && sheet.hidden) { input[k] = 1; moved = true; e.preventDefault(); }
  });

  addEventListener('keyup', function (e) {
    var k = KEYS[e.key];
    if (k) input[k] = 0;
  });

  addEventListener('blur', function () {
    input.left = input.right = input.gas = input.brake = input.hb = 0;
  });

  function bindPad(id, key) {
    var el = document.getElementById(id);
    function on(e) { input[key] = 1; moved = true; el.classList.add('on'); e.preventDefault(); }
    function off(e) { input[key] = 0; el.classList.remove('on'); e.preventDefault(); }
    el.addEventListener('pointerdown', on);
    el.addEventListener('pointerup', off);
    el.addEventListener('pointercancel', off);
    el.addEventListener('pointerleave', off);
  }

  function readGamepad() {
    if (!navigator.getGamepads) return;
    var g = navigator.getGamepads()[0];
    if (!g) return;
    var ax = g.axes[0] || 0;
    if (Math.abs(ax) > .22) { input[ax < 0 ? 'left' : 'right'] = 1; moved = true; }
    if (g.buttons[7] && g.buttons[7].value > .2) { input.gas = 1; moved = true; }
    if (g.buttons[6] && g.buttons[6].value > .2) input.brake = 1;
    if (g.buttons[0] && g.buttons[0].pressed) input.hb = 1;
    if (g.buttons[2] && g.buttons[2].pressed && near && sheet.hidden) openSheet(near.key);
  }

  /* ---------------------------------------------------------------- Screen */

  var cv = document.getElementById('world');
  var ctx = cv.getContext('2d');
  var vw = 0, vh = 0, scale = 1;

  function resize() {
    vw = innerWidth; vh = innerHeight;
    cv.width = Math.ceil(vw / PIX);
    cv.height = Math.ceil(vh / PIX);
    cv.style.width = vw + 'px';
    cv.style.height = vh + 'px';
    ctx.imageSmoothingEnabled = false;
    scale = clamp(Math.min(vw, vh) / 620, .5, 1.15) / PIX;
  }

  addEventListener('resize', resize);

  function render() {
    var cw = cv.width, ch = cv.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = COL.ink;
    ctx.fillRect(0, 0, cw, ch);

    var camX = clamp(car.x, cw / 2 / scale, W - cw / 2 / scale);
    var camY = clamp(car.y, ch / 2 / scale, H - ch / 2 / scale);

    ctx.setTransform(scale, 0, 0, scale, cw / 2 - camX * scale, ch / 2 - camY * scale);

    var vxw = Math.min(cw / scale, W), vyw = Math.min(ch / scale, H);
    var sx = clamp(camX - vxw / 2, 0, W - vxw);
    var sy = clamp(camY - vyw / 2, 0, H - vyw);

    ctx.drawImage(ground, sx, sy, vxw, vyw, sx, sy, vxw, vyw);
    ctx.drawImage(marks, sx / 2, sy / 2, vxw / 2, vyw / 2, sx, sy, vxw, vyw);

    /* The stop you are closest to lights up, so there is always somewhere
       obvious to go next. */
    if (near) {
      ctx.strokeStyle = COL.sun;
      ctx.lineWidth = 5;
      ctx.setLineDash([18, 14]);
      ctx.strokeRect(near.x - PAD_W / 2 - 12, near.y - PAD_H / 2 - 12, PAD_W + 24, PAD_H + 24);
      ctx.setLineDash([]);
    }

    drawDust(ctx);
    drawCar(ctx);

    /* An arrow to the nearest unvisited stop, when it is off screen. */
    guide(ctx, camX, camY, vxw, vyw);
  }

  function guide(ctx, camX, camY, vxw, vyw) {
    var target = null, best = 1e9;
    for (var i = 0; i < STOPS.length; i++) {
      var s = STOPS[i];
      if (visited[s.key]) continue;
      var d = Math.hypot(s.x - car.x, s.y - car.y);
      if (d < best) { best = d; target = s; }
    }
    if (!target) return;
    var onScreen = Math.abs(target.x - camX) < vxw / 2 - 120 && Math.abs(target.y - camY) < vyw / 2 - 120;
    if (onScreen) return;

    var ang = Math.atan2(target.y - car.y, target.x - car.x);
    var rad = Math.min(vxw, vyw) * .34;
    var ax = car.x + Math.cos(ang) * rad;
    var ay = car.y + Math.sin(ang) * rad;

    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(ang);
    ctx.fillStyle = COL.sun;
    ctx.beginPath();
    ctx.moveTo(16, 0); ctx.lineTo(-10, -11); ctx.lineTo(-5, 0); ctx.lineTo(-10, 11);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ---------------------------------------------------------------- Stops */

  var near = null;
  var visited = {};
  var sheet = document.getElementById('sheet');
  var sheetBody = document.getElementById('sheet-body');
  var prompt = document.getElementById('h-prompt');
  var promptLabel = document.getElementById('prompt-label');
  var promptKey = document.getElementById('prompt-key');
  var hint = document.getElementById('h-hint');
  var speedV = document.getElementById('speed-v');
  var signRows = document.getElementById('sign-rows');
  var signSeen = document.getElementById('sign-seen');
  var coarse = matchMedia('(pointer: coarse)').matches;

  function checkNear() {
    var found = null, best = TRIGGER;
    for (var i = 0; i < STOPS.length; i++) {
      var s = STOPS[i];
      var d = Math.hypot(s.x - car.x, s.y - car.y);
      if (d < best) { best = d; found = s; }
    }
    if (found !== near) {
      near = found;
      if (near) {
        promptLabel.textContent = near.name.toUpperCase();
        promptKey.textContent = coarse ? 'TAP' : 'E';
        prompt.hidden = false;
      } else {
        prompt.hidden = true;
      }
    }
  }

  function openSheet(key) {
    var src = document.querySelector('#content [data-stop="' + key + '"]');
    if (!src) return;
    sheetBody.innerHTML = '';
    sheetBody.appendChild(src.cloneNode(true));
    sheet.hidden = false;
    input.left = input.right = input.gas = input.brake = input.hb = 0;
    visited[key] = 1;
    signSeen.textContent = Object.keys(visited).length;
    document.getElementById('sheet-close').focus();
    updateSign();
  }

  function closeSheet() {
    sheet.hidden = true;
    armed = false;   // drive off the pad before it opens again
    dwell = 0;
    sheetBody.innerHTML = '';
    if (prompt.hidden === false) prompt.blur();
    document.body.focus();
  }

  document.getElementById('sheet-close').addEventListener('click', closeSheet);
  prompt.addEventListener('click', function () { if (near) openSheet(near.key); });

  function updateSign() {
    var rows = STOPS.map(function (s) {
      return { s: s, d: Math.hypot(s.x - car.x, s.y - car.y) };
    }).sort(function (a, b) { return a.d - b.d; });

    var html = '';
    for (var i = 0; i < rows.length; i++) {
      var s = rows[i].s;
      var m = Math.round(rows[i].d / UNITS_PER_M);
      var cls = visited[s.key] ? 'done' : (i === 0 ? 'near' : '');
      html += '<div class="row ' + cls + '"><span class="nm">' + s.name +
              '</span><span class="d num">' + m + 'm</span></div>';
    }
    signRows.innerHTML = html;
  }

  /* ---------------------------------------------------------------- Loop */

  var last = 0, signTimer = 0, dwell = 0, armed = true;

  function frame(t) {
    requestAnimationFrame(frame);
    /* raw is real time, dt is the step the physics may take. Clamping dt
       keeps a dropped frame from teleporting the car through a wall; the
       timers below want the real elapsed time, not the clamped one. */
    var raw = (t - last) / 1000 || 0;
    var dt = Math.min(.05, raw);
    last = t;

    if (sheet.hidden) {
      readGamepad();
      stepCar(dt);
      dust(dt);
      checkNear();

      /* Pull up on a pad and it opens itself after a moment. Pressing E
         is quicker, but nobody has to know that to get at the work.
         `armed` stops a stop reopening the instant you close it. */
      if (!near || car.speed > 130) { dwell = 0; if (!near) armed = true; }
      else if (armed) {
        dwell += raw;
        if (dwell > .45) openSheet(near.key);
      }

      if (moved && hint.style.opacity !== '0') {
        hint.style.opacity = '0';
        setTimeout(function () { hint.hidden = true; }, 500);
      }

      signTimer -= raw;
      if (signTimer <= 0) { updateSign(); signTimer = .25; }
      speedV.textContent = Math.round(car.speed / 3.2);
    }

    render();
  }

  /* ---------------------------------------------------------------- Start */

  function start() {
    resize();
    buildWorld();
    updateSign();

    if (coarse) {
      document.getElementById('touch').hidden = false;
      bindPad('t-left', 'left');
      bindPad('t-right', 'right');
      bindPad('t-gas', 'gas');
      bindPad('t-brake', 'brake');
      bindPad('t-hb', 'hb');
      hint.querySelector('.keys').innerHTML = '<kbd>Use the pads</kbd>';
      hint.querySelector('p').textContent = 'Six stops. Pull up on any one of them.';
    }

    document.body.tabIndex = -1;
    requestAnimationFrame(frame);
  }

  /* The fonts are drawn into the world once, so wait for them. If they
     never arrive, draw anyway rather than showing nothing. */
  if (document.fonts && document.fonts.ready) {
    var drawn = false;
    var go = function () { if (!drawn) { drawn = true; start(); } };
    document.fonts.ready.then(go);
    setTimeout(go, 2500);
  } else {
    start();
  }
}());

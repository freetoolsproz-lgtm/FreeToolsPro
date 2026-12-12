/* FreeToolsPro Admin — tiny canvas charts (line, bar, hbar). No dependencies. */
(function (global) {
  'use strict';

  function setupCanvas(canvas) {
    if (!canvas) return null;
    var dpr = window.devicePixelRatio || 1;
    var parent = canvas.parentElement || canvas;
    var w = parent.clientWidth || canvas.clientWidth || 300;
    var h = parent.clientHeight || canvas.clientHeight || 180;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }

  function niceMax(v) {
    if (!(v > 0)) return 1;
    var pow = Math.pow(10, Math.floor(Math.log10(v)));
    var n = v / pow;
    if (n <= 1) return pow;
    if (n <= 2) return 2 * pow;
    if (n <= 5) return 5 * pow;
    return 10 * pow;
  }

  function chartLine(canvas, labels, values) {
    var s = setupCanvas(canvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    var max = niceMax(Math.max.apply(null, values.concat([0])));
    var padL = 34, padB = 24, padT = 10, padR = 10;
    var iw = w - padL - padR, ih = h - padT - padB;
    var stepX = iw / Math.max(1, values.length - 1 || 1);
    var pts = values.map(function (v, i) {
      return [padL + i * stepX, padT + ih - (v / max) * ih];
    });
    ctx.strokeStyle = 'rgba(100,116,139,0.2)';
    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    ctx.lineWidth = 1;
    for (var g = 0; g <= 4; g++) {
      var y = padT + ih - (g / 4) * ih;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      ctx.fillText(String(Math.round((max * g) / 4)), 4, y + 3);
    }
    ctx.strokeStyle = '#6d28d9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else { ctx.lineTo(p[0], p[1]); } });
    ctx.stroke();
    pts.forEach(function (p, i) {
      ctx.fillStyle = '#6d28d9';
      ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, Math.PI * 2); ctx.fill();
      if (labels[i]) { ctx.fillStyle = '#64748b'; ctx.textAlign = 'center'; ctx.fillText(labels[i], p[0], h - 8); }
    });
  }

  function chartBar(canvas, labels, values) {
    var s = setupCanvas(canvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    var max = niceMax(Math.max.apply(null, values.concat([0])));
    var padL = 34, padB = 24, padT = 10, padR = 10;
    var iw = w - padL - padR, ih = h - padT - padB;
    var bw = Math.min(46, (iw / Math.max(1, values.length)) * 0.6);
    var n = values.length || 1;
    var stepX = iw / n;
    values.forEach(function (v, i) {
      var bh = (v / max) * ih;
      ctx.fillStyle = '#7c3aed';
      ctx.fillRect(padL + i * stepX + (stepX - bw) / 2, padT + ih - bh, bw, bh);
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      if (labels[i]) ctx.fillText(labels[i], padL + i * stepX + stepX / 2, h - 8);
    });
    ctx.strokeStyle = 'rgba(100,116,139,0.2)';
    for (var g = 1; g <= 4; g++) {
      ctx.beginPath(); ctx.moveTo(padL, padT + ih - (g / 4) * ih); ctx.lineTo(w - padR, padT + ih - (g / 4) * ih); ctx.stroke();
    }
  }

  function chartHBar(canvas, items) { // items: [{label, value}]
    var s = setupCanvas(canvas);
    if (!s) return;
    var ctx = s.ctx, w = s.w, h = s.h;
    if (!items || !items.length) return;
    var max = niceMax(Math.max.apply(null, items.map(function (i) { return i.value; })));
    var rowH = h / items.length;
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    items.forEach(function (it, i) {
      var y = i * rowH + 4;
      ctx.fillStyle = '#334155';
      ctx.fillText(it.label.length > 18 ? it.label.slice(0, 17) + '…' : it.label, 0, y + 12);
      var trackW = w - 100;
      ctx.fillStyle = 'rgba(100,116,139,0.25)';
      ctx.fillRect(0, y + 16, trackW, 8);
      var bw = Math.max(0, Math.min(trackW, (it.value / max) * trackW));
      ctx.fillStyle = '#6d28d9';
      ctx.fillRect(0, y + 16, bw, 8);
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'right';
      ctx.fillText(String(it.value), w - 6, y + 12);
      ctx.textAlign = 'left';
    });
  }

  window.Chart = {
    line: function (canvas, labels, values) { chartLine(canvas, labels, values); },
    bar: function (canvas, labels, values) { chartBar(canvas, labels, values); },
    hbar: function (canvas, items) { chartHBar(canvas, items); }
  };
})(this);

/*
  sozlib.js – Mathematische Bibliothek für SozMath v7
  Inklusive Kopfrechnen, Winkel-Zeichner und Goldener Schnitt / Fibonacci-Spirale
*/
(function(exports) {
  'use strict';

  var PHI = (1 + Math.sqrt(5)) / 2; // ~1.618033988749895

  // --- 1. SozMath & SozCalc ---
  function SozMath(rangeValue) {
    this.rangeValue = rangeValue || 10;
  }
  SozMath.prototype.getRandomNumber = function() {
    return Math.floor(Math.random() * (this.rangeValue - 1)) + 2;
  };

  function SozCalc(val1, val2) {
    this.v1 = val1;
    this.v2 = val2;
  }
  SozCalc.prototype.multiply = function() {
    return this.v1 * this.v2;
  };

  // --- 2. SozArc (Winkel) ---
  var SozArc = {
    getAngleCategory: function(deg) {
      if (deg === 0) return { name: 'Nullwinkel', desc: 'Schenkel liegen aufeinander (0°).' };
      if (deg < 90) return { name: 'Spitzer Winkel', desc: 'Größer als 0° und kleiner als 90°.' };
      if (deg === 90) return { name: 'Rechter Winkel', desc: 'Exakt 90° (exakt rechtwinklig).' };
      if (deg < 180) return { name: 'Stumpfer Winkel', desc: 'Größer als 90° und kleiner als 180°.' };
      if (deg === 180) return { name: 'Gestreckter Winkel', desc: 'Exakt 180° (gerade Linie).' };
      if (deg < 360) return { name: 'Überstumpfer Winkel', desc: 'Größer als 180° und kleiner als 360°.' };
      return { name: 'Vollwinkel', desc: 'Exakt 360° (vollständige Umdrehung).' };
    },
    drawAngle: function(canvas, deg, opts) {
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      var w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      var cx = w / 2, cy = h / 2 + 30;
      var radius = 140;
      opts = opts || { showCategoryName: true, showSector: true, showLabels: true };

      var rad = (deg * Math.PI) / 180;

      // Fill Sector
      if (opts.showSector && deg > 0) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius * 0.75, 0, -rad, true);
        ctx.closePath();
        ctx.fillStyle = 'rgba(13, 148, 136, 0.15)';
        ctx.fill();
      }

      // Base Ray (0 deg - Right)
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + radius + 30, cy);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Rotated Ray
      var rx = cx + (radius + 30) * Math.cos(-rad);
      var ry = cy + (radius + 30) * Math.sin(-rad);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(rx, ry);
      ctx.strokeStyle = '#0d9488';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Arc curve
      if (deg > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, 45, 0, -rad, true);
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        if (deg === 90) {
          var dotRad = 22.5 * Math.PI / 180;
          ctx.beginPath();
          ctx.arc(cx + 25 * Math.cos(-dotRad), cy + 25 * Math.sin(-dotRad), 3, 0, 2 * Math.PI);
          ctx.fillStyle = '#d97706';
          ctx.fill();
        }
      }

      // Vertex point S
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#0f172a';
      ctx.fill();

      if (opts.showLabels) {
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('S (Scheitel)', cx - 35, cy + 20);
        ctx.fillText('A', cx + radius + 35, cy + 5);
        ctx.fillText('B', rx + 10, ry);
      }

      if (opts.showCategoryName) {
        ctx.fillStyle = '#0d9488';
        ctx.font = 'bold 16px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        var cat = SozArc.getAngleCategory(deg);
        ctx.fillText(cat.name + ' (' + deg + '°)', w / 2, 35);
      }
    }
  };

  // --- 3. SozGolden ---
  var SozGolden = {
    PHI: PHI,
    getFibonacciSequence: function(count) {
      var seq = [1, 1];
      if (count <= 1) return [1];
      if (count === 2) return seq;
      for (var i = 2; i < count; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
      }
      return seq;
    },
    drawGoldenSection: function(canvas, splitPercent) {
      if (!canvas) return null;
      var ctx = canvas.getContext('2d');
      var w = canvas.width;
      var h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      var margin = 45;
      var lineY = h / 2 - 10;
      var lineLen = w - margin * 2;

      var splitX = margin + (lineLen * (splitPercent / 100));

      // Base line background
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(margin, lineY);
      ctx.lineTo(margin + lineLen, lineY);
      ctx.stroke();

      // Segment A (Teilstück a - Gold/Teal)
      ctx.beginPath();
      ctx.strokeStyle = '#d97706';
      ctx.moveTo(margin, lineY);
      ctx.lineTo(splitX, lineY);
      ctx.stroke();

      // Segment B (Teilstück b - Sky Blue)
      ctx.beginPath();
      ctx.strokeStyle = '#0284c7';
      ctx.moveTo(splitX, lineY);
      ctx.lineTo(margin + lineLen, lineY);
      ctx.stroke();

      // End Markers
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(margin - 3, lineY - 16, 6, 32);
      ctx.fillRect(margin + lineLen - 3, lineY - 16, 6, 32);

      // Split Divider Marker
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(splitX - 4, lineY - 20, 8, 40);

      // Text Labels
      ctx.font = 'bold 15px -apple-system, sans-serif';

      var lenA = splitPercent;
      var lenB = 100 - splitPercent;
      var ratioAB = lenB > 0 ? (lenA / lenB) : 0;
      var ratioTotalA = lenA > 0 ? (100 / lenA) : 0;
      var diffFromPhi = Math.abs(ratioAB - PHI);

      ctx.fillStyle = '#d97706';
      ctx.textAlign = 'center';
      ctx.fillText('Teilstück a (' + lenA.toFixed(1) + '%)', margin + (lineLen * splitPercent / 200), lineY - 26);

      ctx.fillStyle = '#0284c7';
      ctx.fillText('Teilstück b (' + lenB.toFixed(1) + '%)', splitX + (lineLen * (100 - splitPercent) / 200), lineY - 26);

      // Formulas at bottom
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('Verhältnis a / b = ' + ratioAB.toFixed(3) + '   |   Gesamt (a+b) / a = ' + ratioTotalA.toFixed(3), w / 2, lineY + 55);

      var hintText = '';
      if (splitPercent < 61.5) {
        hintText = '💡 <strong>Tipp:</strong> Schiebe den Regler etwas weiter nach <strong>rechts</strong> (Richtung ~61,8%), um näher an den Goldenen Schnitt (&Phi; &approx; 1,618) zu kommen!';
      } else if (splitPercent > 62.1) {
        hintText = '💡 <strong>Tipp:</strong> Schiebe den Regler etwas weiter nach <strong>links</strong> (Richtung ~61,8%), um näher an den Goldenen Schnitt (&Phi; &approx; 1,618) zu kommen!';
      } else {
        hintText = '✨ <strong>Perfekt!</strong> Du liegst exakt im Bereich des Goldenen Schnitts (&Phi; &approx; 1,618)!';
      }

      return {
        ratioAB: ratioAB,
        ratioTotalA: ratioTotalA,
        diffFromPhi: diffFromPhi,
        hintText: hintText
      };
    },
    drawFibonacciSpiral: function(canvas, steps) {
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      var w = canvas.width;
      var h = canvas.height;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      var fibs = SozGolden.getFibonacciSequence(steps);

      var scale = 14;
      if (steps > 5) scale = 10;
      if (steps > 7) scale = 6.5;
      if (steps > 9) scale = 4.2;

      var colors = ['#ccfbf1', '#bae6fd', '#dcfce7', '#fef3c7', '#f3e8ff', '#ffedd5', '#ffe4e6', '#e0e7ff', '#f1f5f9', '#ecfdf5'];

      var squares = [];
      var minX = 0, minY = 0, maxX = scale, maxY = scale;

      for (var i = 0; i < fibs.length; i++) {
        var f = fibs[i];
        var s = f * scale;
        var x = 0, y = 0;

        if (i === 0) {
          x = 0; y = 0;
          minX = 0; minY = 0; maxX = s; maxY = s;
        } else if (i % 4 === 1) { // BELOW
          x = minX; y = maxY; maxY += s;
        } else if (i % 4 === 2) { // RIGHT
          x = maxX; y = minY; maxX += s;
        } else if (i % 4 === 3) { // ABOVE
          x = minX; y = minY - s; minY -= s;
        } else if (i % 4 === 0) { // LEFT
          x = minX - s; y = minY; minX -= s;
        }

        squares.push({ i: i, fib: f, x: x, y: y, s: s });
      }

      // Compute bounding box and center offset
      var totalW = maxX - minX;
      var totalH = maxY - minY;
      var offsetX = (w - totalW) / 2 - minX;
      var offsetY = (h - totalH) / 2 - minY;

      // Draw squares first
      for (var j = 0; j < squares.length; j++) {
        var sq = squares[j];
        var sx = sq.x + offsetX;
        var sy = sq.y + offsetY;

        ctx.fillStyle = colors[j % colors.length];
        ctx.fillRect(sx, sy, sq.s, sq.s);

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(sx, sy, sq.s, sq.s);

        if (sq.s > 14) {
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold ' + Math.min(14, Math.max(10, sq.s * 0.3)) + 'px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(sq.fib.toString(), sx + sq.s / 2, sy + sq.s / 2);
        }
      }

      // Draw continuous spiral arc
      ctx.strokeStyle = '#e11d48'; // Rosé Red
      ctx.lineWidth = 3.5;
      ctx.beginPath();

      for (var k = 0; k < squares.length; k++) {
        var sq2 = squares[k];
        var x2 = sq2.x + offsetX;
        var y2 = sq2.y + offsetY;
        var s2 = sq2.s;
        var idx = sq2.i;

        var cx = x2, cy = y2, sa = 0, ea = 0, ccw = true;

        if (idx % 4 === 0) {
          cx = x2 + s2; cy = y2 + s2; sa = 1.5 * Math.PI; ea = 1.0 * Math.PI; ccw = true;
        } else if (idx % 4 === 1) {
          cx = x2 + s2; cy = y2; sa = 1.0 * Math.PI; ea = 0.5 * Math.PI; ccw = true;
        } else if (idx % 4 === 2) {
          cx = x2; cy = y2; sa = 0.5 * Math.PI; ea = 0.0; ccw = true;
        } else if (idx % 4 === 3) {
          cx = x2; cy = y2 + s2; sa = 2.0 * Math.PI; ea = 1.5 * Math.PI; ccw = true;
        }

        ctx.arc(cx, cy, s2, sa, ea, ccw);
      }
      ctx.stroke();
    }
  };

  exports.SozMath = SozMath;
  exports.SozCalc = SozCalc;
  exports.SozArc = SozArc;
  exports.SozGolden = SozGolden;
})(window);

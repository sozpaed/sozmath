/*
  sozlib.js – Mathematische Klassen- und Visualisierungsbibliothek
  Entwickelt für sozmath (Realschule & Gymnasium Informatik/Mathe)
  Autor: Christian Leeser (Refactored & Moderner ES6-Standard)
*/

class SozMath {
  static getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static getRandomNumber(max) {
    return Math.floor(Math.random() * max) + 1;
  }

  static formatPercent(value, total, decimals = 1) {
    if (!total || total === 0) return '0%';
    return ((value / total) * 100).toFixed(decimals) + '%';
  }
}

class SozCalc {
  constructor(val1, val2) {
    this.val1 = Number(val1);
    this.val2 = Number(val2);
  }

  get getResultOfMultiplication() {
    return this.val1 * this.val2;
  }

  get getResultOfAddition() {
    return this.val1 + this.val2;
  }
}

class SozArc {
  static getAngleCategory(angleDeg) {
    var a = angleDeg % 360;
    if (a < 0) a += 360;

    if (a === 0) return { name: 'Nullwinkel', code: 'null', desc: '0° – Die beiden Schenkel liegen aufeinander.' };
    if (a > 0 && a < 90) return { name: 'Spitzer Winkel', code: 'spitz', desc: 'Zwischen 0° und 90°.' };
    if (a === 90) return { name: 'Rechter Winkel', code: 'recht', desc: 'Exakt 90° – Die Schenkel stehen senkrecht aufeinander.' };
    if (a > 90 && a < 180) return { name: 'Stumpfer Winkel', code: 'stumpf', desc: 'Zwischen 90° und 180°.' };
    if (a === 180) return { name: 'Gestreckter Winkel', code: 'gestreckt', desc: 'Exakt 180° – Die Schenkel bilden eine gerade Linie.' };
    if (a > 180 && a < 360) return { name: 'Überstumpfer Winkel', code: 'ueberstumpf', desc: 'Zwischen 180° und 360°.' };
    if (a === 360) return { name: 'Vollwinkel', code: 'voll', desc: 'Exakt 360° – Eine vollständige Drehung.' };
    return { name: 'Winkel', code: 'unk', desc: '' };
  }

  static drawAngle(canvasElem, angleDeg, opts = {}) {
    if (!canvasElem || !canvasElem.getContext) return;
    var ctx = canvasElem.getContext('2d');
    var w = canvasElem.width;
    var h = canvasElem.height;

    ctx.clearRect(0, 0, w, h);

    var cx = w / 2;
    var cy = h / 2;
    var len = Math.min(w, h) * 0.38;
    var radius = len * 0.45;

    var rad = (angleDeg * Math.PI) / 180;

    // Background grid / axis (optional)
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - len - 20, cy); ctx.lineTo(cx + len + 20, cy);
    ctx.moveTo(cx, cy - len - 20); ctx.lineTo(cx, cy + len + 20);
    ctx.stroke();

    // Fill sector if enabled
    if (opts.showSector) {
      ctx.fillStyle = 'rgba(13, 148, 136, 0.15)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, 0, -rad, true);
      ctx.closePath();
      ctx.fill();
    }

    // Draw Arc
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, -rad, true);
    ctx.stroke();

    // Ray 1 (Base horizontal line to the right, 0 deg)
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + len, cy);
    ctx.stroke();

    // Ray 2 (Rotated line)
    var bx = cx + len * Math.cos(-rad);
    var by = cy + len * Math.sin(-rad);
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Vertex Point S
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
    ctx.fill();

    // Points A and B on rays
    if (opts.showLabels) {
      ctx.font = 'bold 16px sans-serif';
      ctx.fillStyle = '#0f172a';
      ctx.fillText('S', cx - 18, cy + 20);
      ctx.fillText('A', cx + len + 8, cy + 5);
      ctx.fillText('B', bx + (bx >= cx ? 8 : -20), by + (by >= cy ? 20 : -10));
    }

    // Angle degree text inside arc
    var midRad = -rad / 2;
    var tx = cx + (radius * 0.65) * Math.cos(midRad);
    var ty = cy + (radius * 0.65) * Math.sin(midRad);

    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = '#0f766e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(angleDeg + '°', tx, ty);

    // Angle category title on top
    if (opts.showCategoryName) {
      var cat = SozArc.getAngleCategory(angleDeg);
      ctx.font = 'bold 18px sans-serif';
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(cat.name + ' (' + angleDeg + '°)', cx, 30);
    }
  }
}

class SozCube {
  static rollOne() {
    return SozMath.getRandomInt(1, 6);
  }

  static rollMultiple(count) {
    var res = [];
    for (var i = 0; i < count; i++) {
      res.push(SozCube.rollOne());
    }
    return res;
  }

  static simulateSingleDice(rollsCount) {
    var counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    for (var i = 0; i < rollsCount; i++) {
      var val = SozCube.rollOne();
      counts[val]++;
    }
    return counts;
  }

  static simulateDoubleDice(rollsCount) {
    var matrix = {};
    for (var r = 1; r <= 6; r++) {
      matrix[r] = {};
      for (var c = 1; c <= 6; c++) {
        matrix[r][c] = 0;
      }
    }
    for (var i = 0; i < rollsCount; i++) {
      var d1 = SozCube.rollOne();
      var d2 = SozCube.rollOne();
      matrix[d1][d2]++;
    }
    return matrix;
  }

  static simulateTripleDice(rollsCount) {
    var sums = {};
    for (var s = 3; s <= 18; s++) sums[s] = 0;
    for (var i = 0; i < rollsCount; i++) {
      var sum = SozCube.rollOne() + SozCube.rollOne() + SozCube.rollOne();
      sums[sum]++;
    }
    return sums;
  }
}

window.SozMath = SozMath;
window.SozCalc = SozCalc;
window.SozArc = SozArc;
window.SozCube = SozCube;

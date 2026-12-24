// Run with Node and Playwright's Chromium. No browser or drawing code ships
// with the pages. The two PNGs are static, including the type and the mark.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root, file));
const logo = read('images/mwd-wordmark.svg').toString();
const display = read('fonts/danko-digital-normal.woff2').toString('base64');

async function render({ card, logo, display }) {
  const [width, height] = card ? [1200, 630] : [1584, 396];
  const scale = 4;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';

  function gradient(ramp, stops) {
    stops.forEach(([at, color]) => ramp.addColorStop(at, color));
    return ramp;
  }

  const sky = gradient(ctx.createLinearGradient(0, 0, width, height), card
    ? [[0, '#0B294B'], [.55, '#091B34'], [1, '#142B51']]
    : [[0, '#D1E8F5'], [.42, '#F5F8FC'], [.78, '#FCFCFC'], [1, '#E7F2FF']]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  const light = gradient(ctx.createRadialGradient(width*.23, height*.94, 0,
    width*.23, height*.94, width*.46), [[0, card ? '#2357CDBB' : '#BBDEFF88'], [1, '#367BEE00']]);
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);

  // The plotting grid falls away behind the lettering.
  ctx.fillStyle = card ? '#8DCBFF' : '#3366AE';
  for (let x = 12; x < width; x += 24) {
    for (let y = 12; y < height; y += 24) {
      const distance = Math.hypot((x-(card ? 600 : 1152))/390, (y-(card ? 246 : 162))/180);
      ctx.globalAlpha = Math.min(1, Math.max(0, distance-.6)) * .39;
      ctx.beginPath();
      ctx.arc(x, y, card ? 1.17 : 1.05, 0, Math.PI*2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Adapted from the Local Models landscape. Each peak is defined in
  // surface coordinates. Depth shifts the rows sideways in projection.
  function project(x, z) {
    const peak = (a, b, u, v) => Math.exp(-(((x-a)/u)**2 + ((z-b)/v)**2));
    if (card) {
      const rise = 208*peak(30,.37,215,.27) + 94*peak(355,.81,234,.255)
        + 320*peak(1190,.39,229,.24) + 163*peak(885,.68,195,.25)
        + 82*peak(650,.95,245,.22);
      return [x+(z-.5)*275, 451+z*310-rise+19*Math.sin(x/88+z*8)+10*Math.cos(x/149-z*11)];
    }
    const rise = 219*peak(566,.325,146,.216) + 152*peak(805,.23,123,.205)
      + 168*peak(271,.5,155,.226) + 110*peak(-55,.32,180,.22)
      + 134*peak(630,.84,218,.246) + 127*peak(927,.67,167,.26)
      + 142*peak(1568,.48,171,.26) + 101*peak(1320,.9,250,.31);
    const horizon = 225 + 98 / (1 + Math.exp((950-x)/100));
    return [x+(z-.5)*202, horizon+z*244-rise+12*Math.sin(x/64+z*9)+11*Math.cos(x/110-z*10)];
  }

  const line = gradient(ctx.createLinearGradient(0, 0, width, 0), card
    ? [[0, '#A3ECFF'], [.26, '#55C4FA'], [.51, '#4787FA'], [.8, '#55C4FA'], [1, '#B0F0FF']]
    : [[0, '#4F99E9'], [.3, '#234FE3'], [.5, '#184BE1'], [.68, '#3465ED'], [.86, '#6DADF2'], [1, '#286DB4']]);
  const surface = gradient(ctx.createLinearGradient(0, 35, 0, height), card
    ? [[0, '#1786C0'], [.56, '#0D4F92'], [.87, '#0C3068'], [1, '#081E46']]
    : [[0, '#C0DEFF'], [.31, '#D1E8F5'], [.72, '#EAF3FF'], [1, '#FFFFFF']]);

  // Sweep back to front to hide the grid on the far side of each ridge.
  const count = card ? 44 : 45;
  const step = card ? 16 : 14;
  const row = z => Array.from({length: Math.ceil((width+380)/step)}, (_,i) => project(i*step-182, z));
  let previous = row(0);
  // A few extra rows keep the near edge below the crop, even on peaks.
  for (let i = 1; i <= count + 4; i++) {
    const next = row(i/count);
    ctx.beginPath();
    previous.forEach(p => ctx.lineTo(...p));
    for (let j = next.length-1; j >= 0; j--) ctx.lineTo(...next[j]);
    ctx.closePath();
    ctx.fillStyle = surface;
    ctx.fill();
    ctx.beginPath();
    if (i === 1) {
      previous.forEach(p => ctx.lineTo(...p));
      ctx.moveTo(...next[0]);
    }
    next.forEach(p => ctx.lineTo(...p));
    previous.forEach((p, j) => {
      ctx.moveTo(...p);
      ctx.lineTo(...next[j]);
    });
    ctx.strokeStyle = line;
    ctx.lineWidth = (card ? 1.07 : .93) + i/count*.35;
    ctx.globalAlpha = (card ? .67 : .87) + .1*i/count;
    ctx.stroke();
    ctx.globalAlpha = 1;
    previous = next;
  }

  const nodes = card
    ? [[166, .45, 78], [826, .64, 62], [1122, .39, 100]]
    : [[266, .5, 53], [574, .33, 36], [812, .26, 54], [902, .65, 48], [1530, .48, 52]];
  for (const [x,z,length] of nodes) {
    const [a,b] = project(x,z);
    const r = card ? 7 : 5.8;
    ctx.fillStyle = ctx.strokeStyle = card ? '#84D9FF' : '#214EDA';
    ctx.lineWidth = card ? 1.7 : 1.5;
    ctx.setLineDash([3,4]);
    ctx.beginPath();
    ctx.moveTo(a, b-length);
    ctx.lineTo(a, b);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillRect(a-r*.46, b-length-r*.46, r*.92, r*.92);
    ctx.strokeStyle = card ? '#091B34' : '#FFFFFF';
    ctx.lineWidth = card ? 3 : 2.5;
    ctx.beginPath();
    ctx.arc(a,b,r,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
  }

  const mark = new Image();
  const svg = card ? logo.replaceAll('#142033','#F5F5F6').replace('#286DB4','#55C4FA') : logo;
  mark.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await mark.decode();
  if (card) {
    ctx.drawImage(mark, 348, 141, 504, 134.4);
    const type = await new FontFace('Danko Digital', 'url(data:font/woff2;base64,'+display+')').load();
    document.fonts.add(type);
    ctx.font = '400 54px "Danko Digital"';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '-1.45px';
    ctx.fillStyle = '#F5F5F6';
    ctx.fillText('Michael W. Danko', 600, 357);
  } else {
    ctx.drawImage(mark, 969, 103, 405, 108);
  }

  const output = document.createElement('canvas');
  output.width = width;
  output.height = height;
  const target = output.getContext('2d', {alpha:false});
  target.imageSmoothingQuality = 'high';
  target.drawImage(canvas, 0, 0, width, height);
  return output.toDataURL().split(',')[1];
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const card of [false, true]) {
      const data = await page.evaluate(render, {card, logo, display});
      const file = card ? 'images/mwd-link-preview.png' : 'images/mwd-profile-banner.png';
      fs.writeFileSync(path.join(root, file), Buffer.from(data, 'base64'));
    }
  } finally {
    await browser.close();
  }
})();

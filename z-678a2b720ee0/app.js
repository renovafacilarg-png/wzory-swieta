'use strict';

const byId = id => document.getElementById(id);
const widthSlider = byId('width');
const widthNumber = byId('width-number');
const photoInput = byId('photo');
const rgbCanvas = document.createElement('canvas');
const rgbContext = rgbCanvas.getContext('2d', { willReadFrequently: true });
const palette = DMC.map(([code, name, hex]) => ({
  code, name, hex, lab: toLab(...hex.slice(1).match(/../g).map(channel => parseInt(channel, 16)))
}));
const marks = [
  'M.32 .32L.68 .68M.68 .32L.32 .68',
  'M.5 .3V.7M.3 .5H.7',
  'M.5 .26L.73 .69H.27Z',
  'M.5 .25L.74 .5L.5 .75L.26 .5Z',
  'M.31 .31H.69V.69H.31Z',
  'M.7 .5a.2 .2 0 1 1-.4 0a.2 .2 0 1 1 .4 0Z',
  'M.48 .5h.04',
  'M.31 .68L.69 .32',
  'M.31 .32L.69 .68',
  'M.3 .5H.7',
  'M.5 .28V.72',
  'M.28 .32H.72M.5 .32V.72',
  'M.31 .29V.69H.7',
  'M.3 .32L.5 .7L.7 .32',
  'M.32 .3L.68 .5L.32 .7',
  'M.3 .7V.3H.7V.7'
];
let source;
let pattern;
let revision = 0;
let pending = 0;
let printReady = false;

function toLab(r, g, b) {
  const linear = value => {
    const channel = value / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  };
  const f = value => value > .008856 ? Math.cbrt(value) : 7.787 * value + 16 / 116;
  const [red, green, blue] = [r, g, b].map(linear);
  const x = f((.4124564 * red + .3575761 * green + .1804375 * blue) / .95047);
  const y = f(.2126729 * red + .7151522 * green + .072175 * blue);
  const z = f((.0193339 * red + .119192 * green + .9503041 * blue) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

function nearest(lab, candidates) {
  let bestDistance = Infinity;
  let best;
  for (const entry of candidates) {
    const [l, a, b] = entry.lab;
    const distance = (l - lab[0]) ** 2 + (a - lab[1]) ** 2 + (b - lab[2]) ** 2;
    if (distance < bestDistance) {
      best = entry;
      bestDistance = distance;
    }
  }
  return best;
}

function makeBox(bins) {
  const low = [255, 255, 255];
  const high = [0, 0, 0];
  const sum = [0, 0, 0];
  let count = 0;
  for (const bin of bins) {
    count += bin.count;
    for (let channel = 0; channel < 3; channel++) {
      low[channel] = Math.min(low[channel], bin.rgb[channel]);
      high[channel] = Math.max(high[channel], bin.rgb[channel]);
      sum[channel] += bin.rgb[channel] * bin.count;
    }
  }
  const ranges = high.map((value, channel) => value - low[channel]);
  const spread = Math.max(...ranges);
  return { bins, count, channel: ranges.indexOf(spread), score: spread ** 2 * count, mean: sum.map(value => value / count) };
}

function medianCut(bins, limit) {
  const boxes = [makeBox(bins)];
  while (boxes.length < limit) {
    boxes.sort((a, b) => b.score - a.score);
    const box = boxes[0];
    if (box.bins.length < 2) break;
    box.bins.sort((a, b) => a.rgb[box.channel] - b.rgb[box.channel]);
    let split = 0;
    let weight = 0;
    do {
      weight += box.bins[split++].count;
    } while (weight < box.count / 2 && split < box.bins.length - 1);
    boxes.splice(0, 1, makeBox(box.bins.slice(0, split)), makeBox(box.bins.slice(split)));
  }
  return boxes.map(box => nearest(toLab(...box.mean), palette));
}

function quantize(pixels, limit, brightness, contrast) {
  const bins = new Map();
  const keys = new Uint16Array(pixels.length / 4);
  const factor = (100 + contrast) / (100 - contrast);
  const adjust = channel => Math.max(0, Math.min(255, Math.round((channel - 128) * factor + 128 + brightness * 2.55)));
  for (let i = 0; i < keys.length; i++) {
    const r = adjust(pixels[i * 4]);
    const g = adjust(pixels[i * 4 + 1]);
    const b = adjust(pixels[i * 4 + 2]);
    const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    keys[i] = key;
    if (!bins.has(key)) bins.set(key, { rgb: [0, 0, 0], count: 0 });
    const bin = bins.get(key);
    bin.rgb[0] += r;
    bin.rgb[1] += g;
    bin.rgb[2] += b;
    bin.count++;
  }
  for (const bin of bins.values()) {
    bin.rgb = bin.rgb.map(value => value / bin.count);
    bin.lab = toLab(...bin.rgb);
  }
  const selected = [...new Set(medianCut([...bins.values()], limit))];
  const counts = new Map(selected.map(entry => [entry, 0]));
  for (const bin of bins.values()) {
    bin.thread = nearest(bin.lab, selected);
    counts.set(bin.thread, counts.get(bin.thread) + bin.count);
  }
  const threads = [...counts].filter(([, count]) => count).sort((a, b) => b[1] - a[1])
    .map(([thread, count]) => ({ ...thread, count, thread }));
  const indices = new Map(threads.map(({ thread }, index) => [thread, index]));
  return { threads, cells: Uint8Array.from(keys, key => indices.get(bins.get(key).thread)) };
}

function updatePattern() {
  clearTimeout(pending);
  pending = 0;
  if (!source) return;
  const width = widthSlider.valueAsNumber;
  const square = document.querySelector('input[name="crop"]:checked').value === 'square';
  const sw = square ? Math.min(source.width, source.height) : source.width;
  const sh = square ? sw : source.height;
  const height = Math.max(1, Math.round(width * sh / sw));
  if (width * height > 300000 || height > 16000) {
    clearPattern();
    showError('To zdjęcie ma bardzo wąski kadr. Wybierz kwadrat lub zmniejsz szerokość wzoru.');
    return;
  }
  rgbCanvas.width = width;
  rgbCanvas.height = height;
  rgbContext.fillStyle = '#fff';
  rgbContext.fillRect(0, 0, width, height);
  rgbContext.imageSmoothingQuality = 'high';
  rgbContext.drawImage(source, (source.width - sw) / 2, (source.height - sh) / 2, sw, sh, 0, 0, width, height);
  const pixels = rgbContext.getImageData(0, 0, width, height).data;
  const result = quantize(pixels, byId('colors').valueAsNumber, byId('brightness').valueAsNumber, byId('contrast').valueAsNumber);
  pattern = { width, height, ...result };
  printReady = false;
  byId('printout').replaceChildren();
  byId('chart').replaceChildren();
  showError('');
  byId('pattern-status').textContent = `${width} × ${height} krzyżyków · Kolory DMC: ${pattern.threads.length}`;
  for (const element of document.querySelectorAll('.actions, .view-options, #results')) element.hidden = false;
  byId('empty').hidden = true;
  document.body.classList.add('has-pattern');
  byId('legend').innerHTML = legendMarkup();
  byId('sizes').innerHTML = sizesMarkup();
  updateView();
}

function clearPattern() {
  pattern = null;
  printReady = false;
  for (const element of document.querySelectorAll('.actions, .view-options, #results, #chart, #embroidery')) element.hidden = true;
  document.body.classList.remove('has-pattern');
  byId('chart').replaceChildren();
  byId('printout').replaceChildren();
  byId('empty').hidden = false;
  byId('pattern-status').textContent = 'Wybierz zdjęcie, aby zobaczyć wzór.';
}

function updateView() {
  if (!pattern) return;
  const chart = byId('chart');
  const showChart = document.querySelector('input[name="view"]:checked').value === 'chart';
  chart.hidden = !showChart;
  byId('embroidery').hidden = showChart;
  if (showChart && !chart.firstChild) {
    chart.innerHTML = chartSvg(0, 0, pattern.width, pattern.height, 13, 'px');
  }
  if (!showChart) drawEmbroidery();
}

function drawEmbroidery(canvas = byId('embroidery')) {
  const { width, height, cells, threads } = pattern;
  const size = Math.max(1, Math.min(12, Math.floor(3200 / Math.max(width, height))));
  canvas.width = width * size;
  canvas.height = height * size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ede3d2';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (size < 4) {
    const raster = ctx.createImageData(width, height);
    const colors = threads.map(({ hex }) => hex.slice(1).match(/../g).map(value => parseInt(value, 16)));
    for (let i = 0; i < cells.length; i++) raster.data.set([...colors[cells[i]], 255], i * 4);
    const thumbnail = document.createElement('canvas');
    thumbnail.width = width;
    thumbnail.height = height;
    thumbnail.getContext('2d').putImageData(raster, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(thumbnail, 0, 0, canvas.width, canvas.height);
    return;
  }
  ctx.lineCap = 'round';
  for (let i = 0; i < cells.length; i++) {
    const x = (i % width) * size;
    const y = Math.floor(i / width) * size;
    ctx.fillStyle = threads[cells[i]].hex;
    ctx.fillRect(x + .4, y + .4, size - .8, size - .8);
    ctx.lineWidth = size * .35;
    ctx.strokeStyle = '#221b1b28';
    ctx.beginPath();
    ctx.moveTo(x + size * .22, y + size * .23);
    ctx.lineTo(x + size * .78, y + size * .77);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff46';
    ctx.beginPath();
    ctx.moveTo(x + size * .78, y + size * .22);
    ctx.lineTo(x + size * .22, y + size * .78);
    ctx.stroke();
  }
}

const printChartInset = { left: 0, right: 0, top: .85, bottom: .65 };

function chartSvg(x0, y0, cols, rows, scale, unit, colors) {
  const { width, height, cells } = pattern;
  const { left, right, top, bottom } = colors ? printChartInset : { left: 2, right: 2, top: 2, bottom: 2 };
  const viewWidth = cols + left + right;
  const viewHeight = rows + top + bottom;
  const minor = [];
  const major = [];
  const labels = [];
  const symbols = marks.map(() => []);
  for (let x = 0; x <= cols; x++) {
    const position = x0 + x;
    (position % 10 === 0 || position === width ? major : minor).push(`M${x} 0v${rows}`);
    if (position % 10 === 0 && position > 0) {
      const labelX = colors ? Math.min(Math.max(x, .85), cols - .85) : x - .35;
      labels.push(`<text x="${labelX}" y="-.32">${position}</text>`);
    }
  }
  for (let y = 0; y <= rows; y++) {
    const position = y0 + y;
    (position % 10 === 0 || position === height ? major : minor).push(`M0 ${y}h${cols}`);
    if (position % 10 === 0 && position > 0) {
      labels.push(colors
        ? `<text x=".07" y="${y + .17}" text-anchor="start" font-size=".45" stroke="white" stroke-width=".09" paint-order="stroke">${position}</text>`
        : `<text x="-1.02" y="${y - .35}">${position}</text>`);
    }
  }
  const arrows = [];
  const cx = width / 2 - x0;
  const cy = height / 2 - y0;
  if (cx >= 0 && cx <= cols) arrows.push(`M${cx} -.08l-.25-.32h.5Z M${cx} ${rows + .08}l-.25 .32h.5Z`);
  if (cy >= 0 && cy <= rows) {
    arrows.push(colors
      ? `M.34 ${cy}l-.32-.25v.5Z M${cols - .34} ${cy}l.32-.25v.5Z`
      : `M-.08 ${cy}l-.32-.25v.5Z M${cols + .08} ${cy}l.32-.25v.5Z`);
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      symbols[cells[(y + y0) * width + x + x0]].push([x, y]);
    }
  }
  const lines = symbols.map((points, index) => {
    if (!points.length) return '';
    const path = marks[index];
    const paths = points.map(([x, y]) => `<path transform="translate(${x} ${y})" d="${path}"/>`).join('');
    return colors ? `<g stroke="${colors[index].ink}">${paths}</g>` : paths;
  }).join('');
  const backgrounds = colors ? symbols.map((points, index) => points.length
    ? `<path fill="${colors[index].background}" d="${points.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join(' ')}"/>`
    : '').join('') : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${colors ? 'Kolorowa' : 'Czarno-biała'} siatka wzoru"
    viewBox="-${left} -${top} ${viewWidth} ${viewHeight}" width="${viewWidth * scale}${unit}" height="${viewHeight * scale}${unit}">
    <rect x="-${left}" y="-${top}" width="${viewWidth}" height="${viewHeight}" fill="white"/>
    ${backgrounds}
    <path d="${minor.join(' ')}" fill="none" stroke="#aaa" stroke-width=".035"/>
    <path d="${major.join(' ')}" fill="none" stroke="#252525" stroke-width=".085"/>
    <rect width="${cols}" height="${rows}" fill="none" stroke="#252525" stroke-width=".06"/>
    <g fill="none" stroke="#111" stroke-width=".125" stroke-linecap="round" stroke-linejoin="round">${lines}</g>
    <g fill="#111" font-family="Arial,sans-serif" font-size=".66" text-anchor="middle">${labels.join('')}</g>
    <path d="${arrows.join(' ')}" fill="#111"/>
  </svg>`;
}

const fmt = new Intl.NumberFormat('pl-PL');
const cm = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function legendSymbol(index) {
  return `<svg class="symbol" aria-label="Symbol ${index + 1}" role="img" viewBox="0 0 1 1"><path d="${marks[index]}" fill="none" stroke="currentColor" stroke-width=".125" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

function legendSwatch(hex) {
  return `<span class="swatch" style="background-color:${hex}" aria-hidden="true"></span>`;
}

function legendMarkup() {
  const rows = pattern.threads.map(({ hex, code, name, count }, index) => `<tr>
    <td>${legendSymbol(index)}</td>
    <td>${legendSwatch(hex)}</td>
    <td>${code === 'White' ? 'Blanc' : code}</td><td>${name}</td><td>${fmt.format(count)}</td></tr>`);
  return `<thead><tr><th>Symbol</th><th>Kolor</th><th>DMC</th><th>Odcień</th><th>Liczba</th></tr></thead>
    <tbody>${rows.join('')}</tbody><tfoot><tr><th colspan="4">Razem krzyżyków</th><td>${fmt.format(pattern.cells.length)}</td></tr></tfoot>`;
}

function sizesMarkup() {
  const rows = [11, 14, 16, 18].map(count => {
    const w = pattern.width / count * 2.54;
    const h = pattern.height / count * 2.54;
    return `<tr><th scope="row">Aida ${count}</th><td>${cm.format(w)} × ${cm.format(h)}</td><td>${Math.ceil(w + 10)} × ${Math.ceil(h + 10)}</td></tr>`;
  });
  return `<thead><tr><th>Kanwa</th><th>Haft (cm)</th><th>Do przycięcia (cm)</th></tr></thead><tbody>${rows.join('')}</tbody>`;
}

function tiles(length, capacity, overlap) {
  if (length <= capacity) return [[0, length]];
  const count = Math.ceil((length - overlap) / (capacity - overlap));
  const step = Math.ceil((length - overlap) / count);
  return Array.from({ length: count }, (_, index) => {
    const start = index * step;
    return [start, Math.min(length - start, step + overlap)];
  });
}

function printColors(hex) {
  const channels = hex.slice(1).match(/../g).map(value => Math.round(parseInt(value, 16) * .55 + 255 * .45));
  const luminance = channels.reduce((sum, value, index) => {
    const channel = value / 255;
    const linear = channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    return sum + linear * [.2126, .7152, .0722][index];
  }, 0);
  const contrastWithBlack = (luminance + .05) / .05;
  const contrastWithWhite = 1.05 / (luminance + .05);
  return { background: `rgb(${channels.join(',')})`, ink: contrastWithBlack >= contrastWithWhite ? '#000' : '#fff' };
}

function printOverview(sheets, overlap, pageWidth) {
  const { width, height, threads } = pattern;
  const maxHeight = threads.length > 8 ? 237 : 244;
  const scale = Math.min(pageWidth / width, maxHeight / height);
  const mapWidth = width * scale;
  const mapHeight = height * scale;
  const map = sheets.map(({ x, y, w, h }, index) => {
    // Draw shared boundaries halfway through the overlapping stitches.
    const left = (x === 0 ? 0 : x + overlap / 2) * scale;
    const top = (y === 0 ? 0 : y + overlap / 2) * scale;
    const right = (x + w === width ? width : x + w - overlap / 2) * scale;
    const bottom = (y + h === height ? height : y + h - overlap / 2) * scale;
    const tileWidth = right - left;
    const tileHeight = bottom - top;
    const label = `Arkusz ${index + 1}`;
    const fontSize = Math.min(3.2, tileWidth / (label.length * .68), tileHeight * .55);
    const centerX = left + tileWidth / 2;
    const centerY = top + tileHeight / 2;
    const labelWidth = label.length * fontSize * .66;
    return `<rect class="print-map-tile" x="${left}" y="${top}" width="${tileWidth}" height="${tileHeight}" stroke-width=".3"/>
      <rect x="${centerX - labelWidth / 2}" y="${centerY - fontSize * .65}" width="${labelWidth}" height="${fontSize * 1.3}" rx="${fontSize * .2}" fill="white" fill-opacity=".9"/>
      <text x="${centerX}" y="${centerY}" font-size="${fontSize}">${label}</text>`;
  }).join('');
  const legend = threads.map(({ hex, code }, index) => `<li>${legendSwatch(hex)}${legendSymbol(index)} ${code === 'White' ? 'Blanc' : code}</li>`).join('');
  return `<h1>Podgląd całego wzoru</h1>
    <p>${width} × ${height} krzyżyków · Aida 14: ${cm.format(width / 14 * 2.54)} × ${cm.format(height / 14 * 2.54)} cm</p>
    <div class="print-map" style="width:${mapWidth}mm;height:${mapHeight}mm">
      <canvas role="img" aria-label="Podgląd haftu w kolorze"></canvas>
      <svg viewBox="0 0 ${mapWidth} ${mapHeight}" role="img" aria-label="Rozkład arkuszy"
        text-anchor="middle" dominant-baseline="central">${map}</svg>
    </div>
    <ul class="print-legend" aria-label="Skrócona legenda DMC">${legend}</ul>`;
}

function preparePrint() {
  if (!pattern || printReady) return;
  const { width, height } = pattern;
  const overlap = 2;
  const pageWidth = 190;
  const chartHeight = 246;
  const minCell = 4.5;
  const horizontalInset = printChartInset.left + printChartInset.right;
  const verticalInset = printChartInset.top + printChartInset.bottom;
  const columns = tiles(width, Math.floor(pageWidth / minCell - horizontalInset), overlap);
  const rows = tiles(height, Math.floor(chartHeight / minCell - verticalInset), overlap);
  const sheets = rows.flatMap(([y, h], row) => columns.map(([x, w], col) => ({ x, y, w, h, row, col })));
  const scale = Math.min(pageWidth / (Math.max(...columns.map(([, w]) => w)) + horizontalInset),
    chartHeight / (Math.max(...rows.map(([, h]) => h)) + verticalInset));
  const colors = pattern.threads.map(({ hex }) => printColors(hex));
  const charts = sheets.map(({ x, y, w, h, row, col }, index) =>
    `<h1>Arkusz ${index + 1}</h1>
      <p>Rząd ${row + 1}, kolumna ${col + 1} · Wzór: ${width} × ${height} krzyżyków</p>
      <p>Kolumny ${x + 1}–${x + w}, wiersze ${y + 1}–${y + h}.${sheets.length > 1 ? ' Sąsiednie arkusze mają 2 wspólne kratki. Dopasuj je według numeracji.' : ' Strzałki wskazują środek wzoru.'}</p>
      ${chartSvg(x, y, w, h, scale, 'mm', colors)}`);
  const legend = `<h1>Legenda muliny DMC</h1>
      <p>Ze zdjęcia na haft · ${width} × ${height} krzyżyków · Kolory DMC: ${pattern.threads.length}</p>
      <table>${legendMarkup()}</table><h2>Wymiary i kanwa</h2><table>${sizesMarkup()}</table>
      <p>Zapas kanwy: co najmniej 5 cm z każdej strony. Przy zakupie kieruj się numerem DMC.</p>`;
  const pages = [printOverview(sheets, overlap, pageWidth), ...charts, legend];
  const printout = byId('printout');
  printout.innerHTML = pages.map((content, index) => `<section class="print-sheet">${content}
      <footer>Ze zdjęcia na haft · Arkusz ${index + 1} z ${pages.length}</footer></section>`).join('');
  drawEmbroidery(printout.querySelector('.print-map canvas'));
  printReady = true;
}

async function downloadPng() {
  const button = byId('download');
  if (!pattern || button.disabled) return;
  button.disabled = true;
  const current = pattern;
  const scale = Math.max(1, Math.min(20, Math.floor(8192 / (Math.max(current.width, current.height) + 4))));
  const url = URL.createObjectURL(new Blob(
    [chartSvg(0, 0, current.width, current.height, scale, 'px')], { type: 'image/svg+xml;charset=utf-8' }
  ));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext('2d').drawImage(image, 0, 0);
    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw Error('Nie udało się zapisać pliku.');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(png);
    link.download = 'Ze-zdjecia-na-haft.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  } catch {
    showError('Nie udało się zapisać PNG. Spróbuj zmniejszyć szerokość wzoru.');
  } finally {
    URL.revokeObjectURL(url);
    button.disabled = false;
  }
}

function showError(message) {
  const error = byId('photo-error');
  error.textContent = message;
  error.hidden = !message;
}

function samplePhoto() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 520;
  const ctx = canvas.getContext('2d');
  const backdrop = ctx.createLinearGradient(30, 10, 620, 510);
  backdrop.addColorStop(0, '#aec4a1');
  backdrop.addColorStop(.58, '#6c9e89');
  backdrop.addColorStop(1, '#38695f');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, 640, 520);
  function shape(fill, draw) {
    ctx.beginPath();
    draw();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function oval(x, y, rx, ry, fill, angle = 0) {
    shape(fill, () => ctx.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI));
  }
  oval(322, 480, 241, 205, '#36544e');
  oval(321, 531, 167, 235, '#bb5e37');
  oval(273, 416, 73, 121, '#f3d5a9', -.32);
  shape('#9c4a2c', () => {
    ctx.moveTo(304, 187); ctx.quadraticCurveTo(248, 88, 167, 54); ctx.quadraticCurveTo(151, 156, 195, 261);
    ctx.lineTo(433, 258); ctx.quadraticCurveTo(490, 175, 479, 52); ctx.quadraticCurveTo(414, 78, 349, 184);
    ctx.closePath();
  });
  shape('#efb595', () => {
    ctx.moveTo(272, 185); ctx.quadraticCurveTo(215, 107, 183, 88); ctx.quadraticCurveTo(177, 166, 217, 225);
    ctx.lineTo(414, 225); ctx.quadraticCurveTo(458, 156, 463, 87); ctx.quadraticCurveTo(408, 120, 376, 184);
    ctx.closePath();
  });
  const fur = ctx.createLinearGradient(188, 174, 460, 345);
  fur.addColorStop(0, '#e9a35c');
  fur.addColorStop(.5, '#cf7841');
  fur.addColorStop(1, '#9f4e35');
  shape(fur, () => {
    ctx.moveTo(130, 276); ctx.quadraticCurveTo(181, 173, 320, 168); ctx.quadraticCurveTo(454, 168, 509, 276);
    ctx.quadraticCurveTo(436, 309, 321, 397); ctx.quadraticCurveTo(213, 322, 130, 276);
  });
  shape('#f8e7c5', () => {
    ctx.moveTo(137, 277); ctx.quadraticCurveTo(238, 260, 321, 351); ctx.quadraticCurveTo(401, 272, 502, 275);
    ctx.quadraticCurveTo(408, 313, 321, 397); ctx.quadraticCurveTo(228, 325, 137, 277);
  });
  oval(254, 254, 18, 12, '#382923', .2);
  oval(387, 254, 18, 12, '#382923', -.2);
  oval(250, 250, 5, 4, '#fff0cf');
  oval(383, 250, 5, 4, '#fff0cf');
  oval(321, 355, 23, 15, '#382923');
  return canvas;
}

function sampleLogo() {
  const canvas = document.createElement('canvas');
  canvas.width = 150;
  canvas.height = 38;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const logoColors = ['B5200', '797', '820', '973'].map(code => palette.find(thread => thread.code === code));
  const [white, blue, shadow, yellow] = logoColors;
  ctx.fillStyle = white.hex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = yellow.hex;
  ctx.beginPath();
  ctx.ellipse(127, 19, 20, 13, -.25, 0, 2 * Math.PI);
  ctx.fill();
  ctx.font = '900 38px Arial, sans-serif';
  ctx.fillStyle = shadow.hex;
  ctx.fillText('HAFT', 5, 34, 109);
  ctx.fillStyle = blue.hex;
  ctx.fillText('HAFT', 3, 31, 109);

  // Snap antialiased edges to the four source colors.
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const rgb = new Map(logoColors.map(thread => [thread, thread.hex.slice(1).match(/../g).map(value => parseInt(value, 16))]));
  for (let i = 0; i < image.data.length; i += 4) {
    const thread = nearest(toLab(image.data[i], image.data[i + 1], image.data[i + 2]), logoColors);
    image.data.set(rgb.get(thread), i);
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

photoInput.addEventListener('change', async () => {
  const file = photoInput.files[0];
  if (!file) return;
  const request = ++revision;
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (request !== revision) return;
    source = image;
    byId('photo-name').textContent = file.name;
    updatePattern();
  } catch {
    if (request !== revision) return;
    source = null;
    byId('photo-name').textContent = 'Z aparatu lub galerii';
    clearPattern();
    showError('Nie udało się otworzyć zdjęcia. Wybierz plik JPG, PNG lub WebP.');
  } finally {
    URL.revokeObjectURL(url);
    if (request === revision) photoInput.value = '';
  }
});

function schedulePattern() {
  clearTimeout(pending);
  pending = setTimeout(updatePattern, 100);
}

widthSlider.addEventListener('input', () => {
  widthNumber.value = widthSlider.value;
  schedulePattern();
});
widthNumber.addEventListener('input', () => {
  if (!widthNumber.value || !widthNumber.validity.valid) return;
  widthSlider.value = widthNumber.value;
  schedulePattern();
});
widthNumber.addEventListener('change', () => {
  const width = widthNumber.valueAsNumber;
  widthSlider.value = Number.isFinite(width) ? Math.round(width) : widthSlider.value;
  widthNumber.value = widthSlider.value;
  schedulePattern();
});
for (const id of ['colors', 'brightness', 'contrast']) {
  byId(id).addEventListener('input', event => {
    byId(id + '-value').value = event.target.value;
    schedulePattern();
  });
}
for (const input of document.querySelectorAll('input[name="crop"]')) input.addEventListener('change', updatePattern);
for (const input of document.querySelectorAll('input[name="view"]')) input.addEventListener('change', updateView);
byId('print').addEventListener('click', () => {
  if (pending) updatePattern();
  if (!pattern) return;
  preparePrint();
  window.print();
});
window.addEventListener('beforeprint', () => {
  if (pending) updatePattern();
  preparePrint();
});
byId('download').addEventListener('click', () => {
  if (pending) updatePattern();
  downloadPng();
});

const demo = new URLSearchParams(location.search).get('demo');
if (demo === '1' || demo === 'logo') {
  source = demo === 'logo' ? sampleLogo() : samplePhoto();
  byId('photo-name').textContent = demo === 'logo' ? 'Przykładowe logo' : 'Zdjęcie przykładowe';
  if (demo === 'logo') {
    widthSlider.value = widthNumber.value = 150;
    byId('colors').value = byId('colors-value').value = 4;
  }
  updatePattern();
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Tryb offline jest niedostępny.', error));
}

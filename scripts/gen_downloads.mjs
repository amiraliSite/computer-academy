// تولید فایل‌های دانلودی برای همه موضوعات — PDF (با Chrome) + پاورپوینت (pptxgenjs)
// خروجی: out/downloads/pdf/<id>.pdf و out/downloads/pptx/<id>.pptx
import pptxgen from 'pptxgenjs';
import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, '..');
const OUT = path.join(REPO, 'out');
const IMG_DIR = '/tmp/pptx-imgs';
const PDF_DIR = path.join(OUT, 'downloads', 'pdf');
const PPTX_DIR = path.join(OUT, 'downloads', 'pptx');
const PORT = 4173;
const BASE = '/computer-academy';
const SITE = 'amiralisite.github.io/computer-academy';
const AUTHOR = 'امیرعلی محمدی — بیش از ۳ سال سابقه در طراحی وب';

fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(PPTX_DIR, { recursive: true });

const { TOPICS, CATEGORIES } = await import('/tmp/topics-bundle.mjs');
console.log(`topics: ${TOPICS.length}, categories: ${CATEGORIES.length}`);

const catOf = (id) => CATEGORIES.find((c) => c.id === id);
const faNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const imgJpg = (webpUrl) => {
  const name = path.basename(webpUrl, '.webp');
  const p = path.join(IMG_DIR, `${name}.jpg`);
  return fs.existsSync(p) ? p : null;
};
// تصاویر هم‌دسته برای گالری پایان PDF و اسلایدها
const catImages = (topic, n = 3) => {
  const urls = TOPICS.filter((t) => t.cat === topic.cat)
    .map((t) => t.img)
    .filter((v, i, a) => a.indexOf(v) === i);
  const own = urls.indexOf(topic.img);
  if (own >= 0) urls.splice(own, 1);
  urls.unshift(topic.img);
  return urls.slice(0, n).map(imgJpg).filter(Boolean);
};

/* ---------------- سرور استاتیک برای رندر PDF ---------------- */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.txt': 'text/plain', '.pdf': 'application/pdf', '.pptx': 'application/vnd.ms-powerpoint',
};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.startsWith(BASE)) p = p.slice(BASE.length) || '/';
  let fp = path.join(OUT, p);
  if (!fp.startsWith(OUT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  if (!fs.existsSync(fp)) fp = path.join(OUT, '404.html');
  if (!fs.existsSync(fp)) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
console.log(`static server on :${PORT}`);

/* ---------------- PPTX ---------------- */
const DARK = '0B1022', DARK2 = '111A33', TEXT = 'EEF1FA', MUTED = '9AA4C0';
const faText = (opts) => ({ fontFace: 'Vazirmatn', rtlMode: true, align: 'right', ...opts });

function chapterSlide(ppt, topic, cat, ch, idx, thumb) {
  const s = ppt.addSlide();
  s.background = { color: DARK };
  // نوار عنوان فصل
  s.addText(`${faNum(idx + 1)}.  ${ch.t}`, faText({
    x: 0.55, y: 0.42, w: 12.2, h: 1.05, fontSize: 20, bold: true, color: TEXT,
    fill: { color: DARK2 }, lineSpacingMultiple: 1.15, margin: [12, 14, 12, 14], fit: 'shrink',
  }));
  // متن فصل
  let y = 1.75;
  s.addText(ch.body, faText({
    x: 0.55, y, w: 12.2, h: 2.9, fontSize: 12.5, color: TEXT, lineSpacingMultiple: 1.4,
    valign: 'top', fit: 'shrink',
  }));
  y += 3.0;
  // کد نمونه
  if (ch.code) {
    s.addShape('roundRect', { x: 0.55, y, w: 12.2, h: 1.75, fill: { color: DARK2 }, line: { color: '2A3555', width: 1 }, rectRadius: 0.08 });
    s.addText(ch.code, {
      x: 0.75, y: y + 0.08, w: 11.8, h: 1.6, fontSize: 10, fontFace: 'Consolas',
      color: '7DD3FC', align: 'left', valign: 'top', lineSpacingMultiple: 1.15, fit: 'shrink',
    });
    y += 1.95;
  }
  // نکته طلایی
  if (ch.tip && y < 6.35) {
    s.addShape('roundRect', { x: 0.55, y: Math.min(y, 6.3), w: 12.2, h: 0.85, fill: { color: '3A2B10' }, line: { color: 'F59E0B', width: 1 }, rectRadius: 0.08 });
    s.addText(`نکته:  ${ch.tip}`, faText({
      x: 0.75, y: Math.min(y, 6.3) + 0.05, w: 11.8, h: 0.75, fontSize: 11, color: 'FBBF24',
      valign: 'middle', fit: 'shrink',
    }));
  }
  // تصویر موضوع + فوتر
  if (thumb) s.addImage({ path: thumb, x: 11.55, y: 6.72, w: 1.35, h: 0.62, sizing: { type: 'cover', w: 1.35, h: 0.62 } });
  s.addText(`آکادمی کامپیوتر  |  ${SITE}`, faText({ x: 0.55, y: 6.95, w: 8.5, h: 0.4, fontSize: 9, color: MUTED, align: 'left', rtlMode: false }));
  s.addText(`${cat?.name || ''} — فصل ${faNum(idx + 1)} از ${faNum(topic.chapters.length)}`, faText({ x: 9.0, y: 6.95, w: 3.78, h: 0.4, fontSize: 9, color: MUTED }));
  return s;
}

function buildPptx(topic) {
  const cat = catOf(topic.cat);
  const ppt = new pptxgen();
  ppt.layout = 'LAYOUT_WIDE';
  ppt.rtlMode = true;
  ppt.author = AUTHOR;
  ppt.title = topic.title;
  const color = (cat?.color || '#8b5cf6').replace('#', '').toUpperCase();
  const thumbs = catImages(topic, 3);
  const thumb = thumbs[0];

  // اسلاید جلد
  const cover = ppt.addSlide();
  cover.background = { color: DARK };
  if (thumb) cover.addImage({ path: thumb, x: 0.45, y: 0.9, w: 5.3, h: 5.7, sizing: { type: 'cover', w: 5.3, h: 5.7 } });
  cover.addText(cat?.name || '', faText({ x: 6.1, y: 0.95, w: 6.8, h: 0.5, fontSize: 14, bold: true, color }));
  cover.addText(topic.title, faText({ x: 6.1, y: 1.5, w: 6.8, h: 1.5, fontSize: 30, bold: true, color: TEXT, lineSpacingMultiple: 1.2, fit: 'shrink' }));
  cover.addText(topic.tagline, faText({ x: 6.1, y: 3.15, w: 6.8, h: 1.5, fontSize: 14, color: MUTED, lineSpacingMultiple: 1.45, fit: 'shrink' }));
  cover.addText(`${faNum(topic.chapters.length)} فصل آموزشی   •   ${topic.read}   •   سطح ${topic.level}`, faText({ x: 6.1, y: 4.75, w: 6.8, h: 0.5, fontSize: 12.5, bold: true, color: '22D3EE' }));
  cover.addShape('roundRect', { x: 6.1, y: 5.5, w: 6.8, h: 1.35, fill: { color: DARK2 }, rectRadius: 0.09, line: { color: '2A3555', width: 1 } });
  cover.addText([
    { text: 'آکادمی کامپیوتر — صفر تا صد دنیای کامپیوتر به فارسی\n', options: { fontSize: 11.5, bold: true, color: TEXT, breakLine: true } },
    { text: `سازنده: ${AUTHOR}`, options: { fontSize: 10, color: MUTED } },
  ], faText({ x: 6.25, y: 5.55, w: 6.5, h: 1.25, valign: 'middle', lineSpacingMultiple: 1.5 }));
  cover.addText(SITE, { x: 0.55, y: 7.02, w: 5.2, h: 0.35, fontSize: 9.5, color: MUTED, fontFace: 'Vazirmatn', align: 'left' });

  // اسلاید فصل‌ها
  topic.chapters.forEach((ch, i) => chapterSlide(ppt, topic, cat, ch, i, thumb));

  // اسلاید پایانی
  const fin = ppt.addSlide();
  fin.background = { color: DARK };
  if (thumbs[1]) fin.addImage({ path: thumbs[1], x: 8.3, y: 1.6, w: 4.3, h: 4.3, sizing: { type: 'cover', w: 4.3, h: 4.3 } });
  fin.addText('قدم بعدی رو بردار!', faText({ x: 0.7, y: 2.0, w: 7.2, h: 1.0, fontSize: 32, bold: true, color: TEXT }));
  fin.addText('همین حالا شروع کن: چیزی که یاد گرفتی رو عملی کن و سراغ موضوع بعدی برو.', faText({ x: 0.7, y: 3.2, w: 7.2, h: 1.0, fontSize: 14, color: MUTED, lineSpacingMultiple: 1.5 }));
  fin.addText('https://' + SITE, faText({ x: 0.7, y: 4.4, w: 7.2, h: 0.5, fontSize: 13, bold: true, color: '22D3EE', rtlMode: false, align: 'left' }));
  fin.addText(`سازنده: ${AUTHOR}`, faText({ x: 0.7, y: 5.0, w: 7.2, h: 0.5, fontSize: 11.5, color: MUTED }));

  return ppt.write({ outputType: 'nodebuffer' });
}

/* ---------------- PDF ---------------- */
async function buildPdf(browser, topic) {
  const cat = catOf(topic.cat);
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 1400, deviceScaleFactor: 2 });
  await page.goto(`http://127.0.0.1:${PORT}${BASE}/topic/${topic.id}/`, { waitUntil: 'networkidle0', timeout: 60000 });

  const gallery = catImages(topic, 3);
  await page.evaluate((imgs) => {
    document.documentElement.dataset.theme = 'light';
    document.querySelectorAll('details').forEach((d) => (d.open = true));
    const style = document.createElement('style');
    style.textContent = `
      .site-header, .site-footer, .reading-progress, .tv-dl, .tv-dl-inline,
      .tv-nav, .tv-related, .hero-cta-row, .slider-dots, .slider-arrow { display: none !important; }
      body { padding-top: 0 !important; }
      .reveal { opacity: 1 !important; transform: none !important; }
      .chapter-head { break-after: avoid; break-inside: avoid; }
      .code-block, .tip-box { break-inside: avoid; }
      .tv-hero { min-height: 340px !important; }
      .pdf-gallery { margin-top: 36px; break-inside: avoid; }
      .pdf-gallery h3 { font-size: 17px; margin-bottom: 12px; color: #131a33; }
      .pdf-gallery-row { display: flex; gap: 10px; }
      .pdf-gallery-row img { width: 33%; height: 150px; object-fit: cover; border-radius: 12px; }
      .pdf-credit { margin-top: 26px; padding: 15px 20px; border-radius: 12px; background: #eef2fb;
        color: #131a33; font-weight: 700; font-size: 13.5px; line-height: 1.9; }
    `;
    document.head.appendChild(style);
    const body = document.querySelector('.tv-body');
    const gal = document.createElement('div');
    gal.className = 'pdf-gallery';
    gal.innerHTML = `<h3>تصاویر مرتبط با این موضوع</h3><div class="pdf-gallery-row">${imgs
      .map((u) => `<img src="${u}" alt="" />`)
      .join('')}</div>`;
    body.appendChild(gal);
    const credit = document.createElement('div');
    credit.className = 'pdf-credit';
    credit.innerHTML = `آکادمی کامپیوتر — آموزش صفر تا صد دنیای کامپیوتر به فارسی<br />سازنده: امیرعلی محمدی — بیش از ۳ سال سابقه در طراحی وب<br />https://amiralisite.github.io/computer-academy`;
    body.appendChild(credit);
  }, gallery);

  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 350));
  const buf = await page.pdf({
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div style="font-size:8px;color:#8a93ad;width:100%;text-align:center;font-family:sans-serif;">Computer Academy — Zero to Hero</div>',
    footerTemplate: '<div style="font-size:8px;color:#8a93ad;width:100%;text-align:center;font-family:sans-serif;">amiralisite.github.io/computer-academy — page <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
    margin: { top: '15mm', bottom: '15mm', left: '10mm', right: '10mm' },
  });
  await page.close();
  return buf;
}

/* ---------------- اجرا ---------------- */
const browser = await puppeteer.launch({
  executablePath: '/home/z/.agent-browser/browsers/chrome-158.0.8127.107/chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--hide-scrollbars'],
});

let pdfBytes = 0, pptxBytes = 0;
const pdfFails = [], pptxFails = [];
// اجرای موازی سبک برای ۱۴۴ موضوع — هر دسته ۴ کار هم‌زمان
const CONC = 4;
const cursor = { i: 0 };
async function worker(wid) {
  while (true) {
    const i = cursor.i++;
    if (i >= TOPICS.length) return;
    const t = TOPICS[i];
    try {
      const pdf = await buildPdf(browser, t);
      fs.writeFileSync(path.join(PDF_DIR, `${t.id}.pdf`), pdf);
      pdfBytes += pdf.length;
      console.log(`[${i + 1}/${TOPICS.length}] PDF  ${t.id}  ${(pdf.length / 1024).toFixed(0)}KB (w${wid})`);
    } catch (e) {
      pdfFails.push(t.id);
      console.log(`PDF FAIL ${t.id}: ${e.message.slice(0, 90)}`);
    }
    try {
      const pptx = await buildPptx(t);
      fs.writeFileSync(path.join(PPTX_DIR, `${t.id}.pptx`), pptx);
      pptxBytes += pptx.length;
    } catch (e) {
      pptxFails.push(t.id);
      console.log(`PPTX FAIL ${t.id}: ${e.message.slice(0, 90)}`);
    }
  }
}
await Promise.all(Array.from({ length: CONC }, (_, w) => worker(w)));
await browser.close();
server.close();
console.log(`\n=== SUMMARY ===`);
console.log(`PDF : ${TOPICS.length - pdfFails.length}/${TOPICS.length}  ${(pdfBytes / 1048576).toFixed(1)}MB  fails: ${pdfFails.join(',') || 'none'}`);
console.log(`PPTX: ${TOPICS.length - pptxFails.length}/${TOPICS.length}  ${(pptxBytes / 1048576).toFixed(1)}MB  fails: ${pptxFails.join(',') || 'none'}`);

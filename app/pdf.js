// Yazdır-Çöz sayfalarından gerçek (vektör) PDF dosyası üretir.
// Neden: iPhone'da ana ekrana eklenen uygulamada window.print() hiçbir şey yapmaz; telefonda
// paylaşmak (WhatsApp, Dosyalar…) için de bir dosya gerekir. Kütüphane yok, internet gerekmez.
// Yöntem: sayfa tarayıcıda A4 genişliğinde görünmez biçimde dizilir, her kelimenin ve çizginin
// konumu ölçülür, PDF'nin yerleşik yazı tipleriyle (Helvetica, Courier) aynı yerlere çizilir.
'use strict';

const KagitPdf = (() => {
  const PT = 0.75;                   // 1 CSS piksel = 0,75 pt
  const SAYFA = [595.28, 841.89];    // A4 (pt)
  const KENAR_MM = 14;               // .sayfa iç boşluğuyla aynı

  // Helvetica ve Helvetica-Bold harf genişlikleri (32–126, 1000 birim / em)
  const W_N = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,
    1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,
    333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const W_B = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,
    975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,
    333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];

  // WinAnsi + Türkçe harfler (/Differences ile cp1254 yerleşimi)
  const TR = { 'Ğ': 0xD0, 'İ': 0xDD, 'Ş': 0xDE, 'ğ': 0xF0, 'ı': 0xFD, 'ş': 0xFE };
  const CP = { '€': 0x80, '‚': 0x82, '„': 0x84, '…': 0x85, '†': 0x86, '‰': 0x89, '‹': 0x8B, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94,
    '•': 0x95, '–': 0x96, '—': 0x97, '™': 0x99, '›': 0x9B, 'Š': 0x8A, 'š': 0x9A, 'Œ': 0x8C, 'œ': 0x9C, 'Ÿ': 0x9F, 'Ž': 0x8E, 'ž': 0x9E };
  const SEMBOL = { '→': [0xAE, 987], '←': [0xAC, 987], '↑': [0xAD, 603], '↓': [0xAF, 603], '≈': [0xBB, 549], '≤': [0xA3, 549], '≥': [0xB3, 549] };
  const OZEL_G = { '–': 556, '—': 1000, '…': 1000, '•': 350, '‘': 222, '’': 222, '“': 333, '”': 333, '×': 584, '·': 278, '°': 400, '«': 556, '»': 556, 'ı': 278 };

  function bayt(ch) {
    const c = ch.charCodeAt(0);
    if (c >= 32 && c < 127) return c;
    if (TR[ch]) return TR[ch];
    if (CP[ch]) return CP[ch];
    if (c >= 0xA0 && c <= 0xFF && ![0xD0, 0xDD, 0xDE, 0xF0, 0xFD, 0xFE].includes(c)) return c;
    const sade = ch.normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (sade !== ch && sade.length === 1) return bayt(sade);
    return 63; // ?
  }
  function genislik(ch, kalin, mono) {
    if (mono) return 600;
    const c = ch.charCodeAt(0), t = kalin ? W_B : W_N;
    if (c >= 32 && c < 127) return t[c - 32];
    if (OZEL_G[ch]) return kalin && /[‘’“”]/.test(ch) ? OZEL_G[ch] * 1.4 : OZEL_G[ch];
    const sade = ch.normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (sade.length === 1 && sade.charCodeAt(0) < 127) return t[sade.charCodeAt(0) - 32];
    return 556;
  }

  // Papağanlı logo (app/ikon.svg) vektör olarak: 512 birimlik kare, y aşağı doğru
  const LOGO = [
    ['dolgu', '#5aa58b', 'M150 430c-10-120 10-250 120-290 70-26 140 6 150 80 6 44-20 70-56 78-30 6-46 30-40 62l14 70l10 170H146z'],
    ['cizgi', '#448a74', 'M196 600V430c0-80 20-150 80-176', 14],
    ['dolgu', '#e8a54b', 'M372 214c44 0 76 26 76 62 0 22-14 36-30 30-12-4-14-20-30-26-12-4-26 0-34-10-12-16-2-56 18-56z'],
    ['daire', '#ffffff', 318, 200, 30], ['daire', '#1f2328', 326, 200, 14], ['daire', '#ffffff', 331, 195, 5],
    ['cizgi', '#f3d36b', 'M226 156c10-40 40-66 80-74', 22],
  ];
  function yolCevir(d) {
    const t = d.match(/[MmLlHhVvCcZz]|-?\d*\.?\d+/g); let i = 0, x = 0, y = 0, kom = '';
    const o = [], s = () => +t[i++];
    while (i < t.length) {
      if (/[a-z]/i.test(t[i])) kom = t[i++];
      const rel = kom === kom.toLowerCase();
      switch (kom.toUpperCase()) {
        case 'M': { const a = s(), b = s(); x = rel ? x + a : a; y = rel ? y + b : b; o.push(`${x} ${y} m`); kom = rel ? 'l' : 'L'; break; }
        case 'L': { const a = s(), b = s(); x = rel ? x + a : a; y = rel ? y + b : b; o.push(`${x} ${y} l`); break; }
        case 'H': { const a = s(); x = rel ? x + a : a; o.push(`${x} ${y} l`); break; }
        case 'V': { const b = s(); y = rel ? y + b : b; o.push(`${x} ${y} l`); break; }
        case 'C': { const p = [s(), s(), s(), s(), s(), s()].map((v, k) => rel ? v + (k % 2 ? y : x) : v);
          o.push(`${p.join(' ')} c`); x = p[4]; y = p[5]; break; }
        case 'Z': o.push('h'); break;
        default: i++;
      }
    }
    return o.join(' ');
  }
  function daire(cx, cy, r) {
    const k = r * 0.5523;
    return `${cx + r} ${cy} m ${cx + r} ${cy + k} ${cx + k} ${cy + r} ${cx} ${cy + r} c ${cx - k} ${cy + r} ${cx - r} ${cy + k} ${cx - r} ${cy} c `
      + `${cx - r} ${cy - k} ${cx - k} ${cy - r} ${cx} ${cy - r} c ${cx + k} ${cy - r} ${cx + r} ${cy - k} ${cx + r} ${cy} c h`;
  }
  const hexRgb = h => [1, 3, 5].map(i => sayi(parseInt(h.slice(i, i + 2), 16) / 255)).join(' ');
  function logoCiz(X, Y, w, h) { // X,Y: sol üst köşe (pt)
    const r = 112, k = r * 0.5523, q = 512 - r;
    const kare = `${r} 0 m ${q} 0 l ${q + k} 0 512 ${r - k} 512 ${r} c 512 ${q} l 512 ${q + k} ${q + k} 512 ${q} 512 c `
      + `${r} 512 l ${r - k} 512 0 ${q + k} 0 ${q} c 0 ${r} l 0 ${r - k} ${r - k} 0 ${r} 0 c h`;
    const o = [`q ${sayi(w / 512)} 0 0 ${sayi(-h / 512)} ${sayi(X)} ${sayi(Y)} cm`, `${hexRgb('#2f6f5e')} rg ${kare} f`, `${kare} W n`, '1 J 1 j [] 0 d'];
    for (const [tur, renk, a, b, c] of LOGO) {
      if (tur === 'dolgu') o.push(`${hexRgb(renk)} rg ${yolCevir(a)} f`);
      else if (tur === 'cizgi') o.push(`${b} w ${hexRgb(renk)} RG ${yolCevir(a)} S`);
      else o.push(`${hexRgb(renk)} rg ${daire(a, b, c)} f`);
    }
    o.push('Q');
    return o.join('\n');
  }

  const sayi = n => (Math.round(n * 100) / 100).toString();
  function renk(s) {
    const m = String(s).match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0] / 255, g: p[1] / 255, b: p[2] / 255, a: p.length > 3 ? p[3] : 1 };
  }
  const rgb = c => `${sayi(c.r)} ${sayi(c.g)} ${sayi(c.b)}`;
  function pdfMetin(baytlar) {
    let s = '';
    for (const b of baytlar) {
      if (b === 40 || b === 41 || b === 92) s += '\\' + String.fromCharCode(b);
      else if (b < 32 || b > 126) s += '\\' + b.toString(8).padStart(3, '0');
      else s += String.fromCharCode(b);
    }
    return '(' + s + ')';
  }

  // Yazı tipinin üst çizgisinden taban çizgisine oran (tarayıcının kullandığı yazı tipiyle ölçülür)
  const oranlar = new Map();
  function tabanOrani(kap, aile, agirlik) {
    const anahtar = aile + '|' + agirlik;
    if (oranlar.has(anahtar)) return oranlar.get(anahtar);
    const d = document.createElement('div');
    d.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;line-height:1;font-size:100px';
    d.style.fontFamily = aile; d.style.fontWeight = agirlik;
    d.innerHTML = 'Hg<span style="display:inline-block;width:1px;height:0"></span>';
    kap.appendChild(d);
    const r = document.createRange(); r.selectNodeContents(d.firstChild);
    const oran = (d.lastChild.getBoundingClientRect().bottom - r.getBoundingClientRect().top) / 100;
    d.remove();
    const sonuc = oran > 0.5 && oran < 1.3 ? oran : 0.9;
    oranlar.set(anahtar, sonuc);
    return sonuc;
  }

  // Bir .sayfa öğesini ölçüp çizim listesine çevir (koordinatlar CSS px, sayfanın içerik üstüne göre)
  function olc(sayfa, kap) {
    const sr = sayfa.getBoundingClientRect(), cs0 = getComputedStyle(sayfa);
    const x0 = sr.left, y0 = sr.top + parseFloat(cs0.paddingTop);
    const ogeler = [], butunler = [];
    let antetAlt = 0;
    const bloklar = 'li, h1, h2, h3, p, .k-banka, .k-baslik, .k-alt, .k-izgara > div, .k-soz > div';
    const H = (297 - 2 * KENAR_MM) / 25.4 * 96;

    for (const el of sayfa.querySelectorAll('*')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const x = r.left - x0, y = r.top - y0;
      if (el.matches(bloklar)) butunler.push([y, y + r.height]);
      if (el.matches('.k-antet')) { antetAlt = y + r.height; butunler.push([y, y + r.height]); }
      if (el.matches('img[data-pdf-logo]')) { ogeler.push({ t: 'logo', x, y, w: r.width, h: r.height, ust: y }); continue; }
      if (el.matches('.k-izgara, .k-soz') && r.height < H) butunler.push([y, y + r.height]);
      const zemin = renk(cs.backgroundColor);
      if (zemin && zemin.a > 0.05 && !(zemin.r > 0.97 && zemin.g > 0.97 && zemin.b > 0.97))
        ogeler.push({ t: 'kutu', x, y, w: r.width, h: r.height, c: zemin, ust: y });
      for (const [kenar, x1, y1, x2, y2] of [['Top', 0, 0, 1, 0], ['Bottom', 0, 1, 1, 1], ['Left', 0, 0, 0, 1], ['Right', 1, 0, 1, 1]]) {
        const k = parseFloat(cs['border' + kenar + 'Width']), st = cs['border' + kenar + 'Style'], c = renk(cs['border' + kenar + 'Color']);
        if (!k || st === 'none' || st === 'hidden' || !c || c.a < 0.05) continue;
        const ic = k / 2, yatay = y1 === y2;
        const ax = x + x1 * r.width + (yatay ? 0 : (x1 ? -ic : ic)), ay = y + y1 * r.height + (yatay ? (y1 ? -ic : ic) : 0);
        const bx = x + x2 * r.width + (yatay ? 0 : (x2 ? -ic : ic)), by = y + y2 * r.height + (yatay ? (y2 ? -ic : ic) : 0);
        ogeler.push({ t: 'cizgi', ax, ay, bx, by, k, c, nokta: st === 'dotted' || st === 'dashed', ust: Math.min(ay, by) });
      }
    }

    // Yazılar: kelime kelime
    const yuruyen = document.createTreeWalker(sayfa, NodeFilter.SHOW_TEXT);
    const rng = document.createRange();
    for (let n = yuruyen.nextNode(); n; n = yuruyen.nextNode()) {
      if (!n.data.trim()) continue;
      const cs = getComputedStyle(n.parentElement);
      if (cs.visibility === 'hidden') continue;
      const c = renk(cs.color); if (!c || c.a < 0.05) continue;
      const boy = parseFloat(cs.fontSize), agirlik = parseInt(cs.fontWeight, 10) || 400;
      const mono = /courier|mono|consolas/i.test(cs.fontFamily);
      const oran = tabanOrani(kap, cs.fontFamily, agirlik);
      const ekle = (metin, bas, son) => {
        rng.setStart(n, bas); rng.setEnd(n, son);
        const rs = [...rng.getClientRects()].filter(q => q.width > 0);
        if (!rs.length) return false;
        if (rs.length > 1 && metin.length > 1) return false;
        const q = rs[0];
        ogeler.push({ t: 'yazi', metin, x: q.left - x0, w: q.width, y: q.top - y0, taban: q.top - y0 + oran * boy, boy, kalin: agirlik >= 600, mono, c, ust: q.top - y0 });
        return true;
      };
      for (const m of n.data.matchAll(/\S+/g)) {
        if (ekle(m[0], m.index, m.index + m[0].length)) continue;
        // satır sonunda bölünen kelime: harf harf
        for (let i = 0; i < m[0].length; i++) ekle(m[0][i], m.index + i, m.index + i + 1);
      }
    }
    return { ogeler, butunler, antetAlt, yukseklik: sr.height - parseFloat(cs0.paddingTop) - parseFloat(cs0.paddingBottom) };
  }

  // Sayfa kesme noktaları: bir satırın, ızgaranın ya da başlığın ortasından bölme
  const ICERIK_H = (297 - 2 * KENAR_MM) / 25.4 * 96; // bir A4 sayfanın içerik yüksekliği (CSS px)
  const enAltOf = olcum => Math.max(olcum.yukseklik, ...olcum.ogeler.map(o => (o.t === 'yazi' ? o.y + o.boy * 1.2 : o.ust)));
  function bol(olcum) {
    const H = ICERIK_H;
    const { butunler } = olcum;
    const enAlt = enAltOf(olcum);
    const gecerli = y => !butunler.some(([a, b]) => a < y - 0.5 && b > y + 0.5);
    const adaylar = [...new Set(butunler.flatMap(b => b))].sort((a, b) => a - b);
    const parcalar = [];
    let bas = 0;
    while (enAlt - bas > H) {
      const uygun = adaylar.filter(y => y > bas + 20 && y <= bas + H && gecerli(y));
      const kes = uygun.length ? uygun[uygun.length - 1] : bas + H;
      parcalar.push([bas, kes]);
      const sonraki = olcum.ogeler.filter(o => o.ust >= kes - 0.5).map(o => o.ust);
      bas = sonraki.length ? Math.max(kes, Math.min(...sonraki) - 1) : kes;
    }
    parcalar.push([bas, Infinity]);
    parcalar[0][0] = -Infinity; // sayfanın üst kenarına taşan antet ilk sayfada
    return parcalar;
  }

  function akisYaz(ogeler, bas, kucult = 1, sabit = 0) {
    if (bas === -Infinity) bas = 0;
    if (kucult < 1) {
      // Sayfaya azıcık sığmayan içerik: antet olduğu gibi kalır, altındaki içerik yatayda ortalı küçülür
      const ust = ogeler.filter(o => o.ust < sabit - 0.5), alt = ogeler.filter(o => o.ust >= sabit - 0.5);
      const Ya = SAYFA[1] - (sabit + KENAR_MM / 25.4 * 96) * PT;
      const tx = (1 - kucult) * SAYFA[0] / 2, ty = (1 - kucult) * Ya;
      return `${akisYaz(ust, bas)}\nq ${sayi(kucult)} 0 0 ${sayi(kucult)} ${sayi(tx)} ${sayi(ty)} cm\n${akisYaz(alt, bas)}\nQ`;
    }
    const kenar = KENAR_MM / 25.4 * 96;
    const X = x => sayi(x * PT), Y = y => sayi(SAYFA[1] - (y - bas + kenar) * PT);
    const o = [];
    for (const g of ogeler.filter(g => g.t === 'kutu'))
      o.push(`${rgb(g.c)} rg ${X(g.x)} ${Y(g.y + g.h)} ${sayi(g.w * PT)} ${sayi(g.h * PT)} re f`);
    for (const g of ogeler.filter(g => g.t === 'logo'))
      o.push(logoCiz(g.x * PT, SAYFA[1] - (g.y - bas + kenar) * PT, g.w * PT, g.h * PT));
    for (const g of ogeler.filter(g => g.t === 'cizgi'))
      o.push(`${sayi(g.k * PT)} w ${rgb(g.c)} RG ${g.nokta ? `[${sayi(g.k * PT)} ${sayi(g.k * PT * 2)}] 0 d` : '[] 0 d'} ${X(g.ax)} ${Y(g.ay)} m ${X(g.bx)} ${Y(g.by)} l S`);
    for (const g of ogeler.filter(g => g.t === 'yazi')) {
      // Kelimeyi yazı tipi parçalarına ayır (Türkçe/Latin, ok işaretleri, kutucuk)
      const parca = [];
      for (const ch of g.metin) {
        const tur = ch === '☐' ? 'kutu' : SEMBOL[ch] ? 'sembol' : 'ana';
        const gen = tur === 'kutu' ? 760 : tur === 'sembol' ? SEMBOL[ch][1] : genislik(ch, g.kalin, g.mono);
        const son = parca[parca.length - 1];
        if (son && son.tur === tur && tur !== 'kutu') { son.ch.push(ch); son.gen += gen; } else parca.push({ tur, ch: [ch], gen });
      }
      const birim = g.boy * PT / 1000;
      const dogal = parca.reduce((t, p) => t + p.gen, 0) * birim;
      const olcek = dogal ? Math.min(1.15, Math.max(0.85, (g.w * PT) / dogal)) : 1;
      let x = g.x * PT + (g.w * PT - dogal * olcek) / 2;
      const yb = SAYFA[1] - (g.taban - bas + kenar) * PT;
      const font = g.mono ? (g.kalin ? '/F4' : '/F3') : (g.kalin ? '/F2' : '/F1');
      for (const p of parca) {
        const w = p.gen * birim * olcek;
        if (p.tur === 'kutu') {
          const s = g.boy * PT * 0.62;
          o.push(`${sayi(g.boy * PT * 0.06)} w ${rgb(g.c)} RG [] 0 d ${sayi(x + w * 0.1)} ${sayi(yb - g.boy * PT * 0.05)} ${sayi(s)} ${sayi(s)} re S`);
        } else {
          const baytlar = p.tur === 'sembol' ? p.ch.map(c => SEMBOL[c][0]) : p.ch.map(bayt);
          o.push(`BT ${p.tur === 'sembol' ? '/F5' : font} ${sayi(g.boy * PT)} Tf ${sayi(olcek * 100)} Tz ${rgb(g.c)} rg ${sayi(x)} ${sayi(yb)} Td ${pdfMetin(baytlar)} Tj ET`);
        }
        x += w;
      }
    }
    return o.join('\n');
  }

  function utf16(s) {
    let h = 'FEFF';
    for (const ch of s) { const c = ch.charCodeAt(0); h += c.toString(16).toUpperCase().padStart(4, '0'); }
    return '<' + h + '>';
  }

  function dosyaYaz(akislar, baslik) {
    const nesneler = [];
    const yeni = () => nesneler.push(null);
    const KATALOG = yeni(), SAYFALAR = yeni(), KODLAMA = yeni(), BILGI = yeni();
    const fontlar = [['F1', 'Helvetica'], ['F2', 'Helvetica-Bold'], ['F3', 'Courier'], ['F4', 'Courier-Bold'], ['F5', 'Symbol']].map(([ad, temel]) => {
      const no = yeni();
      nesneler[no - 1] = `<< /Type /Font /Subtype /Type1 /BaseFont /${temel}${temel === 'Symbol' ? '' : ` /Encoding ${KODLAMA} 0 R`} >>`;
      return `/${ad} ${no} 0 R`;
    });
    nesneler[KODLAMA - 1] = '<< /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [208 /Gbreve 221 /Idotaccent 222 /Scedilla 240 /gbreve 253 /dotlessi 254 /scedilla] >>';
    const kaynak = `<< /Font << ${fontlar.join(' ')} >> >>`;
    const kidler = akislar.map(akis => {
      const icerik = yeni(), sayfa = yeni();
      nesneler[icerik - 1] = `<< /Length ${akis.length} >>\nstream\n${akis}\nendstream`;
      nesneler[sayfa - 1] = `<< /Type /Page /Parent ${SAYFALAR} 0 R /MediaBox [0 0 ${SAYFA[0]} ${SAYFA[1]}] /Resources ${kaynak} /Contents ${icerik} 0 R >>`;
      return `${sayfa} 0 R`;
    });
    nesneler[KATALOG - 1] = `<< /Type /Catalog /Pages ${SAYFALAR} 0 R >>`;
    nesneler[SAYFALAR - 1] = `<< /Type /Pages /Kids [${kidler.join(' ')}] /Count ${kidler.length} >>`;
    nesneler[BILGI - 1] = `<< /Title ${utf16(baslik)} /Producer (AnadilimGibi) /Creator (AnadilimGibi) >>`;

    let cikti = '%PDF-1.4\n%âãÏÓ\n';
    const konum = [];
    nesneler.forEach((n, i) => { konum.push(cikti.length); cikti += `${i + 1} 0 obj\n${n}\nendobj\n`; });
    const xref = cikti.length;
    cikti += `xref\n0 ${nesneler.length + 1}\n0000000000 65535 f \n` + konum.map(k => String(k).padStart(10, '0') + ' 00000 n \n').join('');
    cikti += `trailer\n<< /Size ${nesneler.length + 1} /Root ${KATALOG} 0 R /Info ${BILGI} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    const b = new Uint8Array(cikti.length);
    for (let i = 0; i < cikti.length; i++) b[i] = cikti.charCodeAt(i) & 0xFF;
    return b;
  }

  // html: Yazdır-Çöz kaydındaki sayfalar (.sayfa öğeleri). Eşzamanlı çalışır: paylaşım izni kaybolmasın.
  function olustur(html, baslik = 'AnadilimGibi') {
    const kap = document.createElement('div');
    kap.className = 'pdf-kaynak';
    kap.setAttribute('aria-hidden', 'true');
    kap.innerHTML = `<div class="baski">${html}</div>`;
    document.body.appendChild(kap);
    try {
      const akislar = [];
      for (const sayfa of kap.querySelectorAll('.sayfa')) {
        const olcum = olc(sayfa, kap), enAlt = enAltOf(olcum);
        const A = olcum.antetAlt;
        if (enAlt > ICERIK_H && enAlt - A <= (ICERIK_H - A) * 1.25) { akislar.push(akisYaz(olcum.ogeler, 0, (ICERIK_H - A) / (enAlt - A), A)); continue; }
        for (const [bas, son] of bol(olcum)) {
          const secili = olcum.ogeler.filter(o => o.ust >= bas - 0.5 && o.ust < son - 0.5);
          akislar.push(akisYaz(secili, bas));
        }
      }
      return dosyaYaz(akislar, baslik);
    } finally {
      kap.remove();
    }
  }

  return { olustur };
})();

// Bulmacalar: Yazdır-Çöz bulmacalarının ekranda çözülen hâli (çengel bulmaca, sözcük avı).
// Bitirildiğinde tanışılan kelimelerin sonucu tekrar takvimine işlenir; yardım alınan kelime yanlış sayılır.
'use strict';

const Bulmacalar = (() => {
  const TURLER = { capraz: 'Çengel bulmaca', soz: 'Sözcük avı' };
  let D = null;           // aktif bulmaca (P.oyun.bulmaca içinde saklanır)
  let aktif = null;       // çengel: { r, c, yon }
  let kayitZaman = null;

  const ayar = () => (P.oyun.bulmacaAyar ||= { tur: 'capraz', kaynak: 'vade', adet: 10, ipucu: 'karisik', zorluk: 'orta', lv: '', tp: '' });
  const telefon = () => matchMedia('(max-width: 700px)').matches;
  const anahtar = (r, c) => r + ',' + c;
  function sakla(hemen) {
    P.oyun.bulmaca = D;
    clearTimeout(kayitZaman);
    if (hemen) kaydet(); else kayitZaman = setTimeout(kaydet, 700);
  }

  /* ---------- Ekran ---------- */
  function ekran() {
    D = P.oyun.bulmaca || null;
    if (D && !D.kel?.every(k => KID.has(k.id))) D = null; // sözlükten silinen kelime varsa yeniden üret
    const a = ayar();
    const sec = (ad, deger, liste) => `<select name="${ad}">${liste.map(([v, t]) => `<option value="${v}" ${String(deger) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    ana().innerHTML = `
    <section class="panel bm-panel">
      <h1>Bulmacalar</h1>
      <p class="soluk">Bulmacayı ekranda çöz. Bitirdiğinde tanıştığın kelimelerin sonuçları tekrar takvimine işlenir; ipucu ya da harf açtığın kelimeler yakında yeniden karşına gelir. Kâğıda basmak ya da PDF olarak paylaşmak istersen <a href="#kagit" data-git="kagit">Yazdır-Çöz</a>.</p>
      <div class="butonlar bm-turler">${Object.entries(TURLER).map(([k, ad]) => `<button class="${a.tur === k ? 'ana-btn' : 'btn'}" data-bmtur="${k}">${ad}</button>`).join('')}</div>
      <details class="bm-ayar-ac"${D ? '' : ' open'}><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg><span>Seçenekler</span><small>Kelime kaynağı, seviye, kelime sayısı ve ipucu türü</small><svg class="bm-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
      <form id="bmForm" class="oyun-ayar">
        <label>Kelimeler ${sec('kaynak', a.kaynak, [['vade', 'Tekrar zamanı gelenler'], ['bugun', 'Bugün öğrendiklerim'], ['zor', 'En çok zorlandıklarım'], ['hepsi', 'Tanıştığım tüm kelimeler'], ['sozluk', 'Bütün sözlükten']])}</label>
        ${etiketSecimHtml(a.lv, a.tp)}
        <label>Kelime sayısı ${sec('adet', a.adet, [6, 8, 10, 12, 14].map(n => [n, n]))}</label>
        <label>İpucu ${sec('ipucu', a.ipucu, [['karisik', 'Karışık'], ['tr', 'Türkçe anlam'], ['d', 'İngilizce tanım'], ['c', 'Boşluklu cümle']])}</label>
        <label class="bm-zorluk" ${a.tur === 'soz' ? '' : 'hidden'}>Zorluk ${zorlukSecHtml(a.zorluk)}</label>
        <button class="ana-btn">Yeni bulmaca</button>
      </form></details>
    </section>
    <section id="bmAlan"></section>`;
    $('#bmForm').onsubmit = e => {
      e.preventDefault();
      Object.assign(a, Object.fromEntries(new FormData(e.target)));
      a.adet = +a.adet || 10;
      kaydet(); yeni();
    };
    document.querySelectorAll('[data-bmtur]').forEach(b => b.onclick = () => {
      a.tur = b.dataset.bmtur; kaydet();
      document.querySelectorAll('[data-bmtur]').forEach(x => x.className = x === b ? 'ana-btn' : 'btn');
      $('.bm-zorluk').hidden = a.tur !== 'soz';
      if (!D || D.tur !== a.tur || D.bitti) yeni(); else if (confirm('Yarım kalan bulmaca silinip yenisi hazırlansın mı?')) yeni();
      else { a.tur = D.tur; ekran(); }
    });
    if (D && D.tur === a.tur) ciz(); else yeni();
  }

  /* ---------- Üretim ---------- */
  function yeni() {
    const a = ayar(), n = +a.adet || 10;
    let kaynak = a.kaynak, not = '';
    let kel = kaynakKelimeler(kaynak, n + 8, a.lv, a.tp).filter(k => Metin.izgarayaUygun(k.w));
    if (kel.length < 5 && kaynak !== 'sozluk') {
      kaynak = 'sozluk';
      kel = kaynakKelimeler(kaynak, n + 8, a.lv, a.tp).filter(k => Metin.izgarayaUygun(k.w));
      not = 'Bu seçimde yeterli kelime olmadığı için kelimeler bütün sözlükten seçildi.';
    }
    if (kel.length < 4) { $('#bmAlan').innerHTML = `<p class="uyari">Bu seçimle yeterli kelime bulunamadı. Seviye ya da konu seçimini genişletmeyi dene.</p>`; return; }
    const tarih = new Date().toLocaleDateString('tr-TR');
    // Daha önce üretilmiş bir bulmaca çıkarsa (aynı yerleşim) yeniden karıştır: her bulmaca bir kez üretilir
    for (let d = 0; d < 30; d++) {
      const karisik = d ? karistir(kel) : kel;
      if (a.tur === 'soz') {
        const uygun = karisik.filter(k => Metin.harfler(k.w).length <= (telefon() ? 11 : 13)).slice(0, n);
        const s = Izgara.soz(uygun.map(k => ({ ans: Metin.harfler(k.w), k })), { boyut: telefon() ? 10 : 12, zorluk: a.zorluk });
        D = { tur: 'soz', tarih, n: s.n, grid: s.grid.map(sat => sat.join('')), bulunan: [], yardim: [], not,
          iz: 'soz:' + s.grid.map(sat => sat.join('')).join(''),
          kel: s.yerlesen.map(y => ({ id: y.k.id, ans: y.ans, r: y.r, c: y.c, dr: y.dr, dc: y.dc, ip: kagitIpucu(y.k, a.ipucu, true) })), t0: Date.now() };
      } else {
        const uygun = karisik.slice(0, n);
        // Dar ekranda kutular parmakla dokunulacak büyüklükte kalsın (~30 px): sütun sayısı ekrana göre sınırlanır.
        // Uzun kelimeler sığsın diye bulmaca yatayda dar, dikeyde uzun kurulur (yerleşim satır↔sütun çevrilir).
        const sutun = Math.max(8, Math.min(17, Math.floor((innerWidth - 48) / 30))), dar = sutun < 17;
        const yer = Izgara.capraz(uygun.map(k => ({ ans: Metin.harfler(k.w), k })), dar ? { maxGen: 20, maxYuk: sutun } : { maxGen: 17, maxYuk: 17 });
        let kelY = yer.yerlesen.map(y => ({ k: y.k, ans: y.ans, r: y.r, c: y.c, yon: y.yon, no: y.no })), gen = yer.gen, yuk = yer.yuk;
        if (dar) {
          kelY = kelY.map(y => ({ ...y, r: y.c, c: y.r, yon: y.yon === 'A' ? 'D' : 'A' }));
          [gen, yuk] = [yuk, gen];
          const baslar = [...new Set(kelY.map(y => y.r + ',' + y.c))].map(x => x.split(',').map(Number)).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
          const no = new Map(baslar.map((rc, i) => [rc.join(','), i + 1]));
          kelY.forEach(y => y.no = no.get(y.r + ',' + y.c));
        }
        D = { tur: 'capraz', tarih, gen, yuk, g: {}, acik: [], yardim: [], not,
          iz: 'capraz:' + kelY.map(y => `${y.ans}@${y.r},${y.c}${y.yon}`).sort().join('|'),
          kel: kelY.map(y => ({ id: y.k.id, ans: y.ans, r: y.r, c: y.c, yon: y.yon, no: y.no, ip: kagitIpucu(y.k, a.ipucu, true) })), t0: Date.now() };
      }
      D.iz = bulmacaIzi(D.iz);
      if (izYeniMi(D.iz)) break;
    }
    if (!izYeniMi(D.iz)) {
      D = P.oyun.bulmaca || null;
      $('#bmAlan').innerHTML = `<p class="uyari">Bu kelimelerle daha önce üretilmemiş yeni bir bulmaca kalmadı. Kelime sayısını artır ya da başka bir kelime kaynağı seç.</p>`;
      return;
    }
    izEkle(D.iz);
    aktif = null;
    sakla(true);
    ciz();
  }

  function ciz() {
    const alan = $('#bmAlan');
    if (!alan) return;
    if (D.tur === 'soz') Soz.ciz(alan); else Capraz.ciz(alan);
  }

  /* ---------- Bitiş ---------- */
  function bitir(alan) {
    if (!D.islendi) {
      D.islendi = true;
      const mod = D.tur === 'soz' ? 'r' : 'p';
      D.kel.forEach((k, i) => { if (P.w[k.id]) puanla(k.id, P.w[k.id].m[mod] ? mod : 'p', !D.yardim.includes(i)); });
      if (typeof Efekt !== 'undefined') Efekt.cal('tamam');
      // Rozet sayaçları
      const o = (P.oyun[D.tur === 'soz' ? 'sozavi' : 'cengel'] ||= { bitir: 0, yardimsiz: 0, kelime: 0 });
      o.bitir++; o.kelime += D.kel.length - D.yardim.length; if (!D.yardim.length) o.yardimsiz++;
      if (typeof Basari !== 'undefined') Basari.kontrol();
    }
    D.bitti = true; sakla(true);
    const yardimsiz = D.kel.length - D.yardim.length;
    const dk = Math.max(1, Math.round((Date.now() - D.t0) / 60000));
    const sonuc = $('#bmSonuc', alan);
    sonuc.innerHTML = `<div class="sonuc ${yardimsiz === D.kel.length ? 'iyi' : 'kotu'}">
      <b>${yardimsiz === D.kel.length ? 'Tebrikler, bulmacayı yardımsız bitirdin! 🎉' : 'Bulmaca tamamlandı.'}</b>
      <span>${yardimsiz}/${D.kel.length} kelimeyi yardımsız buldun${D.t0 && dk < 600 ? ` · yaklaşık ${dk} dakika` : ''}.</span>
      <button class="ana-btn" data-bm-yeni>Yeni bulmaca</button></div>
      <ul class="bm-ozet">${D.kel.map((k, i) => { const w = KID.get(k.id); return `<li class="${D.yardim.includes(i) ? 'yardim' : ''}"><b>${esc(w.w)}</b> ${sesBtn(w.w)} <span class="soluk">— ${esc(w.tr)}</span>${D.yardim.includes(i) ? ' <span class="etiket">yardımla</span>' : ''}</li>`; }).join('')}</ul>`;
    $('[data-bm-yeni]', sonuc).onclick = () => { yeni(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    sonuc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ================= Çengel bulmaca ================= */
  const Capraz = (() => {
    let cozum, hucreKel, alan, giris, yanlis = new Set();
    // Dokunmatik ekranda telefonun klavyesi yerine sayfanın kendi harf klavyesi kullanılır
    // (telefon klavyesi açılınca tarayıcı sayfayı kendi kaydırıyor, ızgara her harfte oynuyordu)
    let klavyeAcik = false;
    const KLAVYE = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

    function hazirla() {
      cozum = new Map(); hucreKel = new Map();
      D.kel.forEach((k, i) => {
        for (let j = 0; j < k.ans.length; j++) {
          const r = k.r + (k.yon === 'D' ? j : 0), c = k.c + (k.yon === 'A' ? j : 0), key = anahtar(r, c);
          cozum.set(key, k.ans[j]);
          (hucreKel.get(key) || hucreKel.set(key, {}).get(key))[k.yon] = i;
        }
      });
    }
    const kelimeHucreleri = i => { const k = D.kel[i]; return [...k.ans].map((_, j) => [k.r + (k.yon === 'D' ? j : 0), k.c + (k.yon === 'A' ? j : 0)]); };
    const aktifKelime = () => aktif ? hucreKel.get(anahtar(aktif.r, aktif.c))?.[aktif.yon] : undefined;
    const tamamMi = i => kelimeHucreleri(i).every(([r, c]) => D.g[anahtar(r, c)] === cozum.get(anahtar(r, c)));

    function ciz(kap) {
      alan = kap; yanlis = new Set();
      hazirla();
      if (!aktif || !cozum.has(anahtar(aktif.r, aktif.c))) {
        const ilk = D.kel.slice().sort((a, b) => a.no - b.no || (a.yon === 'A' ? -1 : 1))[0];
        aktif = { r: ilk.r, c: ilk.c, yon: ilk.yon };
      }
      let h = '';
      for (let r = 0; r < D.yuk; r++) for (let c = 0; c < D.gen; c++) {
        const key = anahtar(r, c);
        if (!cozum.has(key)) { h += '<div class="bm-b"></div>'; continue; }
        const no = D.kel.find(k => k.r === r && k.c === c)?.no;
        h += `<div class="bm-h" data-r="${r}" data-c="${c}">${no ? `<i>${no}</i>` : ''}<b></b></div>`;
      }
      const liste = yon => D.kel.map((k, i) => [k, i]).filter(([k]) => k.yon === yon).sort((a, b) => a[0].no - b[0].no)
        .map(([k, i]) => `<li data-kel="${i}"><span class="bm-no">${k.no}</span><span>${k.ip} <span class="soluk kucuk">(${k.ans.length})</span></span></li>`).join('');
      kap.innerHTML = `<div class="sahne genis bm">
        ${D.not ? `<p class="bilgi kucuk">${esc(D.not)}</p>` : ''}
        <div class="bm-cubuk-yer"></div>
        <div class="bm-cubuk" aria-live="polite">
          <div class="bm-cubuk-ic"><div class="bm-yon"></div><div class="bm-aktif-ip"></div></div>
          <div class="bm-oklar"><button class="btn kucuk" data-adim="-1" aria-label="Önceki ipucu">‹</button><button class="btn kucuk" data-adim="1" aria-label="Sonraki ipucu">›</button></div>
        </div>
        <div class="bm-duzen">
          <div class="bm-izgara-kap">
            <div class="bm-izgara" style="--n:${D.gen}">${h}</div>
            <input class="bm-giris" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" aria-label="Harf gir" enterkeyhint="next">
          </div>
          <div class="bm-listeler">
            <h3>Soldan sağa</h3><ol>${liste('A')}</ol>
            <h3>Yukarıdan aşağı</h3><ol>${liste('D')}</ol>
          </div>
        </div>
        <div class="butonlar">
          <button class="ana-btn" id="bmKontrol">Kontrol et</button>
          <button class="btn" id="bmHarf">Harf aç</button>
          <button class="btn" id="bmKelime">Kelimeyi aç</button>
          <button class="btn" id="bmCozum">Çözümü göster</button>
        </div>
        <p class="soluk kucuk bm-yardim-not">${dokunmatik() ? 'Bir kutuya dokun, alttaki harflerle yaz. Aynı kutuya yeniden dokunursan ya da ⇅ tuşuna basarsan yön değişir.' : 'Bir kutuya dokun ve yaz. Aynı kutuya yeniden dokunursan ya da boşluk tuşuna basarsan yön değişir.'}</p>
        <div id="bmSonuc"></div>
        <div class="bm-kl-bosluk"></div>
        <div class="bm-klavye" hidden role="group" aria-label="Harf klavyesi">
          <div>${[...KLAVYE[0]].map(h => `<button data-k="${h}">${h}</button>`).join('')}</div>
          <div>${[...KLAVYE[1]].map(h => `<button data-k="${h}">${h}</button>`).join('')}<button class="kl-ozel" data-kapat aria-label="Klavyeyi gizle">▾</button></div>
          <div><button class="kl-ozel" data-yon aria-label="Yön değiştir">⇅</button>${[...KLAVYE[2]].map(h => `<button data-k="${h}">${h}</button>`).join('')}<button class="kl-ozel" data-sil aria-label="Sil">⌫</button></div>
        </div>
      </div>`;
      giris = $('.bm-giris', kap);
      boyutla();
      $('.bm-izgara', kap).addEventListener('click', e => {
        const el = e.target.closest('.bm-h'); if (!el) return;
        const r = +el.dataset.r, c = +el.dataset.c, kk = hucreKel.get(anahtar(r, c));
        if (aktif && aktif.r === r && aktif.c === c) { const o = aktif.yon === 'A' ? 'D' : 'A'; if (kk[o] !== undefined) aktif.yon = o; }
        else aktif = { r, c, yon: kk[aktif?.yon] !== undefined ? aktif.yon : (kk.A !== undefined ? 'A' : 'D') };
        guncelle(true);
      });
      kap.querySelectorAll('.bm-listeler li').forEach(li => li.onclick = () => kelimeyeGit(+li.dataset.kel, true));
      kap.querySelectorAll('[data-adim]').forEach(b => b.onclick = () => ipucuAdim(+b.dataset.adim));
      giris.addEventListener('keydown', tus);
      klavyeKur();
      giris.addEventListener('input', girdi);
      giris.addEventListener('focus', () => { cubukYerles(); setTimeout(gorunurYap, 350); });
      giris.addEventListener('blur', () => setTimeout(cubukYerles, 120));
      // Yazarken ızgaraya, ipuçlarına ve düğmelere dokunmak klavyeyi kapatmasın
      kap.querySelectorAll('.bm-izgara, .bm-cubuk, .bm-listeler, .butonlar').forEach(el => el.addEventListener('mousedown', e => { if (document.activeElement === giris) e.preventDefault(); }));
      $('#bmKontrol').onclick = kontrol;
      $('#bmHarf').onclick = () => { if (D.bitti || !aktif) return; ac([[aktif.r, aktif.c]], aktifKelime()); ilerle(1); guncelle(true); tamamKontrol(); };
      $('#bmKelime').onclick = () => { const i = aktifKelime(); if (D.bitti || i === undefined) return; ac(kelimeHucreleri(i), i); guncelle(true); tamamKontrol(); };
      $('#bmCozum').onclick = () => {
        if (D.bitti || !confirm('Çözüm gösterilsin mi? Henüz bitmemiş kelimeler yardımla bulunmuş sayılır.')) return;
        D.kel.forEach((_, i) => { if (!tamamMi(i)) ac(kelimeHucreleri(i), i); });
        guncelle(); tamamKontrol();
      };
      guncelle();
      if (D.bitti) bitir(kap);
      window.addEventListener('resize', boyutla);
    }

    function boyutla() {
      const iz = $('.bm-izgara', alan); if (!iz || !iz.isConnected) return window.removeEventListener('resize', boyutla);
      const genislik = iz.parentElement.clientWidth;
      iz.style.setProperty('--h', Math.max(20, Math.min(42, Math.floor(genislik / D.gen))) + 'px');
      konumla();
    }

    function ac(hucreler, i) {
      hucreler.forEach(([r, c]) => { const key = anahtar(r, c); D.g[key] = cozum.get(key); if (!D.acik.includes(key)) D.acik.push(key); yanlis.delete(key); });
      if (i !== undefined && !D.yardim.includes(i)) D.yardim.push(i);
      sakla();
    }

    function kelimeyeGit(i, odak) {
      const k = D.kel[i];
      const bos = kelimeHucreleri(i).find(([r, c]) => !D.g[anahtar(r, c)]) || [k.r, k.c];
      aktif = { r: bos[0], c: bos[1], yon: k.yon };
      tamKelime = true;
      guncelle(odak);
    }
    function ipucuAdim(adim) {
      const sira = D.kel.map((k, i) => i).sort((a, b) => (D.kel[a].yon === D.kel[b].yon ? 0 : D.kel[a].yon === 'A' ? -1 : 1) || D.kel[a].no - D.kel[b].no);
      const simdi = sira.indexOf(aktifKelime());
      kelimeyeGit(sira[(simdi + adim + sira.length) % sira.length], true);
    }

    function ilerle(adim) {
      const dr = aktif.yon === 'D' ? adim : 0, dc = aktif.yon === 'A' ? adim : 0;
      const key = anahtar(aktif.r + dr, aktif.c + dc);
      if (cozum.has(key) && hucreKel.get(key)[aktif.yon] !== undefined) { aktif.r += dr; aktif.c += dc; return true; }
      return false;
    }

    function yaz(harf) {
      if (D.bitti || !aktif) return;
      const key = anahtar(aktif.r, aktif.c);
      if (!D.acik.includes(key)) { D.g[key] = harf; yanlis.delete(key); }
      ilerle(1);
      sakla(); guncelle(); tamamKontrol();
    }
    function sil() {
      if (D.bitti || !aktif) return;
      const key = anahtar(aktif.r, aktif.c);
      if (D.g[key] && !D.acik.includes(key)) delete D.g[key];
      else if (ilerle(-1)) { const k2 = anahtar(aktif.r, aktif.c); if (!D.acik.includes(k2)) delete D.g[k2]; }
      sakla(); guncelle();
    }

    function tus(e) {
      if (e.isComposing) return;
      const k = e.key;
      const yonDegis = y => { if (aktif.yon !== y && hucreKel.get(anahtar(aktif.r, aktif.c))[y] !== undefined) { aktif.yon = y; return true; } return false; };
      if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault();
        const y = k === 'ArrowRight' || k === 'ArrowLeft' ? 'A' : 'D', adim = k === 'ArrowRight' || k === 'ArrowDown' ? 1 : -1;
        if (!yonDegis(y)) {
          // yön içinde kelime olmasa da ızgarada yürü
          const dr = y === 'D' ? adim : 0, dc = y === 'A' ? adim : 0;
          let r = aktif.r + dr, c = aktif.c + dc;
          while (r >= 0 && c >= 0 && r < D.yuk && c < D.gen && !cozum.has(anahtar(r, c))) { r += dr; c += dc; }
          if (cozum.has(anahtar(r, c))) { const kk = hucreKel.get(anahtar(r, c)); aktif = { r, c, yon: kk[aktif.yon] !== undefined ? aktif.yon : (kk.A !== undefined ? 'A' : 'D') }; }
        }
        guncelle(); return;
      }
      if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); sil(); return; }
      if (k === 'Enter' || k === 'Tab') { e.preventDefault(); ipucuAdim(e.shiftKey ? -1 : 1); return; }
      if (k === ' ') { e.preventDefault(); yonDegis(aktif.yon === 'A' ? 'D' : 'A'); guncelle(); return; }
      if (k && k.length === 1) {
        const h = k.toUpperCase();
        e.preventDefault();
        if (/^[A-Z]$/.test(h)) yaz(h);
      }
    }
    // Telefon klavyeleri (Android) keydown'da harfi vermez: input olayından oku
    function girdi() {
      const v = giris.value;
      if (v.length === 0) sil();
      else for (const ch of v.replace(/\s/g, '').toUpperCase()) if (/^[A-Z]$/.test(ch)) yaz(ch);
      giris.value = ' ';
      try { giris.setSelectionRange(1, 1); } catch (e) {}
    }

    function konumla() {
      if (!aktif || !giris) return;
      const el = $(`.bm-h[data-r="${aktif.r}"][data-c="${aktif.c}"]`, alan); if (!el) return;
      giris.style.left = el.offsetLeft + 'px'; giris.style.top = el.offsetTop + 'px';
      giris.style.width = el.offsetWidth + 'px'; giris.style.height = el.offsetHeight + 'px';
    }

    function guncelle(odak) {
      const i = aktifKelime();
      const kelimede = new Set(i !== undefined ? kelimeHucreleri(i).map(([r, c]) => anahtar(r, c)) : []);
      alan.querySelectorAll('.bm-h').forEach(el => {
        const key = anahtar(el.dataset.r, el.dataset.c);
        el.querySelector('b').textContent = D.g[key] || '';
        el.classList.toggle('kelime', kelimede.has(key));
        el.classList.toggle('aktif', !!aktif && key === anahtar(aktif.r, aktif.c));
        el.classList.toggle('acik', D.acik.includes(key));
        el.classList.toggle('yanlis', yanlis.has(key));
        el.classList.toggle('dogru', !!D.bitti && !D.acik.includes(key));
      });
      alan.querySelectorAll('.bm-listeler li').forEach(li => {
        const j = +li.dataset.kel;
        li.classList.toggle('aktif', j === i);
        li.classList.toggle('tamam', tamamMi(j));
      });
      if (i !== undefined) {
        const k = D.kel[i];
        $('.bm-yon', alan).textContent = k.yon === 'A' ? 'Soldan sağa →' : 'Yukarıdan aşağı ↓';
        $('.bm-aktif-ip', alan).innerHTML = `<span class="bm-no">${k.no}</span> ${k.ip} <span class="soluk kucuk">(${k.ans.length} harf)</span>`;
        const li = $(`.bm-listeler li[data-kel="${i}"]`, alan);
        if (li && !telefon()) li.scrollIntoView({ block: 'nearest' });
      }
      konumla();
      if (odak && !D.bitti) {
        if (dokunmatik()) klavyeAcik = true;
        else { giris.value = ' '; giris.focus({ preventScroll: true }); try { giris.setSelectionRange(1, 1); } catch (e) {} }
      }
      cubukYerles();
      gorunurYap(tamKelime);
      tamKelime = false;
    }

    // Kendi klavyemiz açıkken ipucu çubuğu klavyenin hemen üstünde sabit durur
    function cubukYerles() {
      const cubuk = alan && $('.bm-cubuk', alan), yer = alan && $('.bm-cubuk-yer', alan), kl = alan && $('.bm-klavye', alan); if (!cubuk || !yer || !kl) return;
      const acik = alan.isConnected && klavyeAcik && !D.bitti;
      kl.hidden = !acik;
      const bosluk = $('.bm-kl-bosluk', alan);
      if (!acik) { cubuk.classList.remove('sabit'); cubuk.style.bottom = ''; yer.style.height = ''; bosluk.style.height = ''; return; }
      if (!cubuk.classList.contains('sabit')) { yer.style.height = cubuk.offsetHeight + 'px'; cubuk.classList.add('sabit'); }
      cubuk.style.bottom = kl.offsetHeight + 6 + 'px';
      // sayfanın sonu (düğmeler, ipuçları) klavyenin altında kalmasın
      bosluk.style.height = kl.offsetHeight + cubuk.offsetHeight + 12 + 'px';
    }

    function klavyeKur() {
      const kl = $('.bm-klavye', alan);
      kl.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || D.bitti) return;
        if (b.hasAttribute('data-kapat')) { klavyeAcik = false; cubukYerles(); return; }
        if (b.hasAttribute('data-sil')) { sil(); return; }
        if (b.hasAttribute('data-yon')) { const o = aktif.yon === 'A' ? 'D' : 'A'; if (hucreKel.get(anahtar(aktif.r, aktif.c))[o] !== undefined) { aktif.yon = o; tamKelime = true; guncelle(); } return; }
        if (b.dataset.k) yaz(b.dataset.k);
      });
      // Dokunmatik cihaza bağlı fiziksel klavye de çalışsın
      const belgeTus = e => {
        if (!alan.isConnected) return document.removeEventListener('keydown', belgeTus);
        if (!klavyeAcik || e.target.closest('input, textarea, select')) return;
        tus(e);
      };
      document.addEventListener('keydown', belgeTus);
    }

    // Görünür alan: başlık ile ipucu çubuğu arası (klavye açıkken başlık ile klavyenin üstündeki çubuk arası)
    function gorunurAlan() {
      const cubukEl = $('.bm-cubuk', alan), cubuk = cubukEl.getBoundingClientRect();
      const sabit = cubukEl.classList.contains('sabit');
      if (sabit) {
        const baslik = document.querySelector('.ust');
        return { sabit, ust: (baslik ? baslik.getBoundingClientRect().bottom : 0) + 6, alt: cubuk.top - 6 };
      }
      return { sabit, ust: cubuk.bottom + 8, alt: innerHeight - (telefon() ? 80 : 12) };
    }
    const hucreKutu = (r, c) => $(`.bm-h[data-r="${r}"][data-c="${c}"]`, alan)?.getBoundingClientRect();

    // Yeni bir kelimeye geçince kelime sığıyorsa bütünüyle gösterilir. Aynı kelimede yazarken
    // yalnızca etkin kutu (ve sıradaki kutu) görünür tutulur; sayfa kelimenin başına geri sıçramaz.
    let gorunenKelime, tamKelime = false;
    function gorunurYap(zorla) {
      const el = aktif && $(`.bm-h[data-r="${aktif.r}"][data-c="${aktif.c}"]`, alan); if (!el) return;
      const { sabit, ust, alt } = gorunurAlan();
      if (alt - ust < 20) return;
      const h = el.getBoundingClientRect();
      const i = aktifKelime(), yeniKelime = zorla === true || i !== gorunenKelime;
      gorunenKelime = i;
      let r = { top: h.top, bottom: h.bottom };
      if (i !== undefined) {
        const hs = kelimeHucreleri(i), ra = hucreKutu(...hs[0]), rb = hucreKutu(...hs[hs.length - 1]);
        if (yeniKelime && ra && rb && rb.bottom - ra.top <= alt - ust) r = { top: ra.top, bottom: rb.bottom };
        else {
          // sıradaki kutu da görünsün (yazarken nereye geçeceğin belli olsun)
          const j = hs.findIndex(([a, b]) => a === aktif.r && b === aktif.c), son = hs[j + 1] && hucreKutu(...hs[j + 1]);
          if (son && son.bottom - h.top <= alt - ust) r = { top: Math.min(h.top, son.top), bottom: Math.max(h.bottom, son.bottom) };
        }
      }
      const davranis = 'smooth';
      if (r.top < ust) scrollBy({ top: r.top - ust, behavior: davranis });
      else if (r.bottom > alt) scrollBy({ top: r.bottom - alt, behavior: davranis });
    }
    function kontrol() {
      yanlis = new Set();
      let bos = 0;
      for (const [key, h] of cozum) { if (!D.g[key]) bos++; else if (D.g[key] !== h) yanlis.add(key); }
      guncelle();
      if (yanlis.size) { bildir(`${yanlis.size} harf yanlış; kırmızı kutulara bak`); if (typeof Efekt !== 'undefined') Efekt.cal('yanlis'); }
      else if (bos) bildir(`Şimdiye kadar yazdıkların doğru · ${bos} boş kutu kaldı`);
      tamamKontrol();
    }
    function tamamKontrol() {
      if (D.bitti) return;
      for (const [key, h] of cozum) if (D.g[key] !== h) return;
      D.bitti = true; giris.blur(); klavyeAcik = false; guncelle(); bitir(alan);
    }

    return { ciz };
  })();

  /* ================= Sözcük avı ================= */
  const Soz = (() => {
    let alan, cipa = null, bas = null, son = null, surukle = false;

    function hucreler(a, b) {
      if (!a || !b) return [];
      const dr = Math.sign(b[0] - a[0]), dc = Math.sign(b[1] - a[1]);
      const fr = Math.abs(b[0] - a[0]), fc = Math.abs(b[1] - a[1]);
      if (fr && fc && fr !== fc) return [a];
      const n = Math.max(fr, fc) + 1;
      return Array.from({ length: n }, (_, k) => [a[0] + dr * k, a[1] + dc * k]);
    }
    const kelHucre = k => [...k.ans].map((_, j) => [k.r + k.dr * j, k.c + k.dc * j]);

    function ciz(kap) {
      alan = kap; cipa = bas = son = null;
      const izgara = D.grid.map((sat, r) => [...sat].map((h, c) => `<div data-r="${r}" data-c="${c}">${h}</div>`).join('')).join('');
      kap.innerHTML = `<div class="sahne genis bm">
        ${D.not ? `<p class="bilgi kucuk">${esc(D.not)}</p>` : ''}
        <p class="soluk kucuk">${dokunmatik() ? 'Önce ipucundan kelimeyi tahmin et, sonra tabloda bul: ilk harfe kısa bir an basılı tut ve son harfe sürükle ya da ilk ve son harfe sırayla dokun. Sayfayı bulmacanın üstünden de kaydırabilirsin.' : 'Önce ipucundan kelimeyi tahmin et, sonra tabloda bul: ilk harften son harfe fareni sürükle (ya da ilk ve son harfe sırayla tıkla).'}</p>
        <div class="bm-duzen">
          <div class="bm-izgara-kap"><div class="bm-soz" style="--n:${D.n}">${izgara}</div></div>
          <div class="bm-listeler"><h3>Bulunacak kelimeler <span class="soluk kucuk" id="bmSay"></span></h3><ol class="bm-soz-liste">${D.kel.map((k, i) => `<li data-kel="${i}"><span class="bm-no">${i + 1}</span><span>${k.ip} <span class="soluk kucuk">(${k.ans.length})</span><b class="bm-cevap"></b></span></li>`).join('')}</ol></div>
        </div>
        <div class="butonlar">
          <button class="btn" id="bmIpucu">İlk harfi göster</button>
          <button class="btn" id="bmCozum">Çözümü göster</button>
        </div>
        <div id="bmSonuc"></div>
      </div>`;
      const iz = $('.bm-soz', kap);
      boyutla();
      window.addEventListener('resize', boyutla);
      const rc = el => [+el.dataset.r, +el.dataset.c];
      const altindaki = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('.bm-soz [data-r]');
      iz.addEventListener('pointerdown', e => {
        if (e.pointerType === 'touch') return;
        const el = e.target.closest('[data-r]'); if (!el || D.bitti) return;
        e.preventDefault();
        try { iz.setPointerCapture(e.pointerId); } catch (x) {}
        bas = son = rc(el); surukle = true; isaretle();
      });
      iz.addEventListener('pointermove', e => {
        if (!surukle || e.pointerType === 'touch') return;
        const el = altindaki(e); if (el) { const yeni = rc(el); if (yeni + '' !== son + '') { son = yeni; isaretle(); } }
      });
      const birak = () => {
        if (!surukle) return;
        surukle = false;
        if (bas + '' === son + '') {
          if (cipa && cipa + '' !== bas + '') { dene(hucreler(cipa, bas)); cipa = null; }
          else cipa = cipa ? null : bas;
        } else { dene(hucreler(bas, son)); cipa = null; }
        bas = son = null; isaretle();
      };
      iz.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') birak(); });
      iz.addEventListener('pointercancel', e => { if (e.pointerType === 'touch') return; surukle = false; bas = son = null; isaretle(); });
      // Dokunmada: parmak kayarsa sayfa kayar; kısa bir an basılı tutunca seçim başlar; kısa dokunuş ilk/son harf seçer
      let dk = null;
      const dkBitir = () => { if (dk) clearTimeout(dk.zm); dk = null; };
      iz.addEventListener('touchstart', e => {
        dkBitir();
        if (D.bitti || e.touches.length > 1) { if (surukle) { surukle = false; bas = son = null; isaretle(); } return; }
        const t = e.touches[0], el = altindaki(t); if (!el) return;
        const d = dk = { x: t.clientX, y: t.clientY, hucre: rc(el), secim: false };
        d.zm = setTimeout(() => { if (dk !== d) return; d.secim = true; bas = son = d.hucre; surukle = true; isaretle(); try { navigator.vibrate?.(8); } catch (x) {} }, 200);
      }, { passive: true });
      iz.addEventListener('touchmove', e => {
        if (!dk) return;
        const t = e.touches[0];
        if (dk.secim) {
          if (!e.cancelable) { dkBitir(); surukle = false; bas = son = null; isaretle(); return; }
          e.preventDefault();
          const el = altindaki(t); if (el) { const yeni = rc(el); if (yeni + '' !== son + '') { son = yeni; isaretle(); } }
        } else if (Math.hypot(t.clientX - dk.x, t.clientY - dk.y) > 10) dkBitir();
      }, { passive: false });
      iz.addEventListener('touchend', e => {
        if (!dk) return;
        const d = dk; dkBitir();
        if (e.cancelable) e.preventDefault();
        if (!d.secim) { bas = son = d.hucre; surukle = true; }
        birak();
      });
      iz.addEventListener('touchcancel', () => { dkBitir(); if (surukle) { surukle = false; bas = son = null; isaretle(); } });
      iz.addEventListener('contextmenu', e => e.preventDefault());
      $('#bmIpucu').onclick = () => {
        const i = D.kel.findIndex((k, j) => !D.bulunan.includes(j) && !(D.ipucu || []).includes(j));
        const j = i >= 0 ? i : D.kel.findIndex((k, j2) => !D.bulunan.includes(j2));
        if (j < 0 || D.bitti) return;
        (D.ipucu ||= []).includes(j) || D.ipucu.push(j);
        if (!D.yardim.includes(j)) D.yardim.push(j);
        sakla(); isaretle();
        bildir(`${j + 1}. kelimenin ilk harfi işaretlendi`);
      };
      $('#bmCozum').onclick = () => {
        if (D.bitti || !confirm('Çözüm gösterilsin mi? Henüz bulunmamış kelimeler yardımla bulunmuş sayılır.')) return;
        D.kel.forEach((_, i) => { if (!D.bulunan.includes(i)) { D.bulunan.push(i); if (!D.yardim.includes(i)) D.yardim.push(i); } });
        sakla(); isaretle(); tamamKontrol();
      };
      isaretle();
      if (D.bitti) bitir(kap);
    }

    function boyutla() {
      const iz = $('.bm-soz', alan); if (!iz || !iz.isConnected) return window.removeEventListener('resize', boyutla);
      iz.style.setProperty('--h', Math.max(24, Math.min(40, Math.floor(iz.parentElement.clientWidth / D.n))) + 'px');
    }

    function dene(hs) {
      if (hs.length < 2) return;
      const harf = hs.map(([r, c]) => D.grid[r][c]).join('');
      const ters = [...harf].reverse().join('');
      const i = D.kel.findIndex((k, j) => !D.bulunan.includes(j) && (k.ans === harf || k.ans === ters));
      if (i < 0) { if (typeof Efekt !== 'undefined' && hs.length > 2) Efekt.cal('yanlis'); return; }
      D.bulunan.push(i);
      // Kelime başka bir yerde de geçiyorsa işaret, kullanıcının bulduğu yer olsun
      const k = D.kel[i], ilk = k.ans === harf ? hs[0] : hs[hs.length - 1], sonH = k.ans === harf ? hs[hs.length - 1] : hs[0];
      Object.assign(k, { r: ilk[0], c: ilk[1], dr: Math.sign(sonH[0] - ilk[0]), dc: Math.sign(sonH[1] - ilk[1]) });
      if (typeof Efekt !== 'undefined') Efekt.cal('dogru');
      sakla(); isaretle(); tamamKontrol();
    }

    function isaretle() {
      const bulunan = new Set(), secim = new Set((surukle ? hucreler(bas, son) : []).map(x => x + '')), ipucu = new Set();
      D.bulunan.forEach(i => kelHucre(D.kel[i]).forEach(x => bulunan.add(x + '')));
      (D.ipucu || []).forEach(i => { if (!D.bulunan.includes(i)) ipucu.add([D.kel[i].r, D.kel[i].c] + ''); });
      alan.querySelectorAll('.bm-soz [data-r]').forEach(el => {
        const key = el.dataset.r + ',' + el.dataset.c;
        el.classList.toggle('bulundu', bulunan.has(key));
        el.classList.toggle('secim', secim.has(key));
        el.classList.toggle('cipa', !!cipa && cipa + '' === key);
        el.classList.toggle('ipucu', ipucu.has(key));
      });
      alan.querySelectorAll('.bm-soz-liste li').forEach(li => {
        const i = +li.dataset.kel, tamam = D.bulunan.includes(i);
        li.classList.toggle('tamam', tamam);
        li.querySelector('.bm-cevap').textContent = tamam ? ' ' + KID.get(D.kel[i].id).w : '';
      });
      const say = $('#bmSay', alan); if (say) say.textContent = `${D.bulunan.length}/${D.kel.length}`;
    }

    function tamamKontrol() {
      if (D.bitti || D.bulunan.length < D.kel.length) return;
      D.bitti = true; bitir(alan);
    }

    return { ciz };
  })();

  return { ekran };
})();

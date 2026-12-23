// AnadilimGibi — vitrin: karşılama ekranı, kullanım kılavuzu, Hakkında ve ana ekrana ekleme rehberi
// Copyright (C) 2026 Berkay Çelik
'use strict';

// Karşılama ekranı uygulamanın ana sayfasıdır: her açılışta ve logoya dokununca gösterilir.

const SOZLUK_ACIKLAMA = 'Uygulamada kullanılan sözlük, <b>Berkay Çelik</b> tarafından derlenmiştir. Uzun yıllar süren çalışmaların ve harcanan emeğin ürünüdür. Telaffuzlar ve örnek cümleler yapay zekâ desteğiyle gözden geçirilip eksiklikler tamamlanmış ve tespit edilen bazı hatalar düzeltilmiştir. Gerçek bir sözlük olma iddiası yoktur: A\'dan Z\'ye bütün kelimeleri ya da bir kelimenin bütün anlamlarını içermez; mümkün olduğunca en yaygın kullanılan ve sınavlarda en çok tercih edilen anlamlara öncelik verilmiştir. İçerik hiçbir garanti olmaksızın sunulur. Sözlüğü dilediğin gibi düzenleyebilir, kelime ekleyip çıkarabilirsin.';
const KONUM_METNI = 'İngilizcesini geliştirmek ve kelime bilgisini kalıcı olarak artırmak isteyenler için tasarlandı. Akademik ağırlıklı kelime listesi sayesinde YDS ve YÖKDİL\'e hazırlanırken de güçlü bir avantaj sağlar.';
// Oyun adları her yerde cümle düzeninde yazılır (yalnızca ilk harf büyük)
const PARCACIK_AD = 'Parçacık tamamlama';
const SEREF_METNI = 'Üç alıştırma türünde de 360 günlük tekrarını doğru cevapladığın kelime Şeref Tribünü\'ne çıkar ve artık sorulmaz.';

// Basit çizgi simgeler (24×24)
const IKON = {
  takvim: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
  uc: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/>',
  kalem: '<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><path d="M6 14h12v7H6z"/>',
  oyun: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4M15.5 11.5h.01M18 13.5h.01"/>',
  rozet: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
  kitap: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 11h5"/>',
  bulut: '<path d="M7 18a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19.5 11 3.5 3.5 0 0 1 18 18z"/><path d="m10 14 2-2 2 2M12 12v5"/>',
  yds: '<path d="M9 3h6l1 3H8z"/><rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 11h2M8 15h2M13 11h3M13 15h3"/>',
  miknatis: '<path d="M6 3v8a6 6 0 0 0 12 0V3h-4v8a2 2 0 0 1-4 0V3z"/><path d="M6 7h4M14 7h4"/>',
  ucak: '<path d="M10.5 3.5 12 3l1.5.5v6.5l7.5 4.5v2l-7.5-2.5V19l2 1.5v1.5L12 21l-3.5 1v-1.5l2-1.5v-4.5L3 16.5v-2L10.5 10z"/>',
  ses: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  saat: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  kep: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  ok: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  paylas: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>',
  menu: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  izgara: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  palet: '<path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  arti: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
};
const ikon = (ad, s = '') => `<svg class="ikon ${s}" viewBox="0 0 24 24" aria-hidden="true">${IKON[ad] || ''}</svg>`;
const logoImg = (boy = 64, s = '') => `<img class="logo-img ${s}" src="app/ikon.svg" width="${boy}" height="${boy}" alt="">`;

/* ================= Ana ekrana ekleme rehberi =================
   Chrome / Edge / Android'de tarayıcı "yükle" penceresini kendisi açabilir (beforeinstallprompt).
   iPhone'da Apple buna izin vermez; bu yüzden aynı düğme orada resimli, adım adım bir rehber açar. */
const Kurulum = (() => {
  let olay = null;
  const BANT_LS = 'anadilimgibi.kurulumBant'; // telefondaki hatırlatma bandı kapatıldı mı (yalnızca bu cihaz)
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); olay = e; tazele(); });
  window.addEventListener('appinstalled', () => { olay = null; bildir('AnadilimGibi ana ekrana eklendi'); tazele(); });
  const yuklu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function cihaz() {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'masaustu';
  }
  // Instagram, Facebook, TikTok… içindeki tarayıcılarda ana ekrana ekleme seçeneği yoktur
  function tarayici() {
    const ua = navigator.userAgent;
    if (/Instagram|FBAN|FBAV|FB_IAB|FBIOS|Twitter|TikTok|Bytedance|musical_ly|Snapchat|LinkedInApp|Line\/|GSA\/|; wv\)/i.test(ua)) return 'uygulamaIci';
    if (/CriOS/i.test(ua)) return 'chrome';
    if (/FxiOS/i.test(ua)) return 'firefox';
    if (/EdgiOS/i.test(ua)) return 'edge';
    if (/SamsungBrowser/i.test(ua)) return 'samsung';
    return 'varsayilan';
  }
  const telefon = () => cihaz() !== 'masaustu';
  function tazele() { document.querySelectorAll('[data-kurulum]').forEach(el => { el.outerHTML = html(el.dataset.kurulum); }); bagla(); }

  /* --- Ekranda görülecek düğmelerin küçük benzerleri (rehberde "bunu ara" diye gösterilir) --- */
  const IOS_PAYLAS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M7 10H6a1.5 1.5 0 0 0-1.5 1.5v8A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 18 10h-1"/></svg>';
  const IOS_EKLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M12 8.5v7M8.5 12h7"/></svg>';
  const UC_NOKTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/></svg>';
  const DIK_NOKTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="18.5" r="1.6"/></svg>';
  const m = {
    safariCubuk: `<div class="km km-cubuk"><span class="km-d">‹</span><span class="km-adres">🔒 anadilimgibi.com</span><span class="km-d km-isaret">${UC_NOKTA}</span></div>
      <div class="km-veya">ya da eski iOS sürümlerinde</div>
      <div class="km km-cubuk"><span class="km-d">‹</span><span class="km-d">›</span><span class="km-d km-isaret">${IOS_PAYLAS}</span><span class="km-d">▢▢</span><span class="km-d">⧉</span></div>`,
    paylasSatir: `<div class="km km-menu"><span class="km-satir soluk">Yer İşareti Ekle</span><span class="km-satir km-isaret">Paylaş <span class="km-ikon">${IOS_PAYLAS}</span></span><span class="km-satir soluk">Sayfada Bul</span></div>`,
    eklemeSatir: `<div class="km km-menu"><span class="km-satir soluk">Kopyala</span><span class="km-satir soluk">Okuma Listesine Ekle</span><span class="km-satir km-isaret">Ana Ekrana Ekle <span class="km-ikon">${IOS_EKLE}</span></span><span class="km-satir soluk">Daha Fazla…</span></div>`,
    ekleBaslik: `<div class="km km-baslik"><span class="soluk">Vazgeç</span><b>Ana Ekrana Ekle</b><span class="km-isaret km-yazi">Ekle</span></div>
      <div class="km km-anahtar"><span>Web Uygulaması Olarak Aç</span><span class="km-sw" aria-hidden="true"></span></div>`,
    simge: `<div class="km-simge">${logoImg(54)}<span>AnadilimGibi</span></div>`,
    chromeIos: `<div class="km km-cubuk"><span class="km-adres">anadilimgibi.com</span><span class="km-d km-isaret">${IOS_PAYLAS}</span></div>`,
    androidMenu: `<div class="km km-cubuk"><span class="km-adres">🔒 anadilimgibi.com</span><span class="km-d km-isaret">${DIK_NOKTA}</span></div>`,
    androidSatir: `<div class="km km-menu"><span class="km-satir soluk">Yeni sekme</span><span class="km-satir km-isaret">Ana ekrana ekle / Uygulamayı yükle</span><span class="km-satir soluk">Ayarlar</span></div>`,
  };

  // Kısa liste (kartta) ve ayrıntılı rehber (pencerede) aynı yerden üretilir
  function adimlar() {
    const c = cihaz(), t = tarayici();
    const disariAc = c === 'ios'
      ? { k: `Önce sayfayı <b>Safari</b>'de aç.`, u: `Bu sayfayı bir uygulamanın (Instagram, Facebook, TikTok…) içinden açmışsın; orada ana ekrana ekleme seçeneği yoktur. Sağ üstteki ya da sağ alttaki <b>•••</b> menüsüne dokun ve <b>Safari'de aç</b> / <b>Tarayıcıda aç</b>'ı seç. Ardından bu rehberi Safari'de yeniden aç.` }
      : { k: `Önce sayfayı <b>Chrome</b>'da aç.`, u: `Bu sayfayı bir uygulamanın (Instagram, Facebook, TikTok…) içinden açmışsın; orada ana ekrana ekleme seçeneği yoktur. Sağ üstteki <b>⋮</b> menüsüne dokun ve <b>Chrome'da aç</b> / <b>Tarayıcıda aç</b>'ı seç.` };
    if (c === 'ios') {
      const bitis = { k: `Ana ekranındaki <b>AnadilimGibi</b> simgesinden aç.`, u: `Bundan sonra uygulamayı hep bu simgeden aç: tam ekran açılır, internet yokken de çalışır.`, g: m.simge };
      if (t === 'chrome' || t === 'edge' || t === 'firefox') {
        const ad = { chrome: 'Chrome', edge: 'Edge', firefox: 'Firefox' }[t];
        return {
          baslik: `iPhone ve iPad (${ad})`,
          liste: [
            { k: `Adres çubuğundaki <b>Paylaş</b> düğmesine ${ikon('paylas', 'satir-ici')} dokun.`, u: `${ad}'da Paylaş düğmesi genellikle adres çubuğunun sağındadır. Göremiyorsan önce sağ alttaki <b>•••</b> menüsüne dokun, sonra <b>Paylaş</b>'ı seç.`, g: m.chromeIos },
            { k: `Açılan listede <b>Ana Ekrana Ekle</b>'yi seç.`, u: `Listeyi yukarı kaydırman gerekebilir. Seçenek yoksa listenin altındaki <b>Daha Fazla</b>'ya dokun.`, g: m.eklemeSatir },
            { k: `Sağ üstteki <b>Ekle</b>'ye dokun.`, u: `İsim kutusunda “AnadilimGibi” yazar, değiştirmene gerek yok.`, g: m.ekleBaslik },
            bitis,
          ],
          not: `Bu adımlar çıkmıyorsa sayfayı <b>Safari</b>'de açıp aynı rehberi izle; iPhone'da en sorunsuz yol Safari'dir.`,
        };
      }
      return {
        baslik: t === 'uygulamaIci' ? 'iPhone ve iPad' : 'iPhone ve iPad (Safari)',
        liste: [
          ...(t === 'uygulamaIci' ? [disariAc] : []),
          { k: `Ekranın altındaki <b>•••</b> düğmesine, ardından <b>Paylaş</b>'a ${ikon('paylas', 'satir-ici')} dokun.`, u: `Alttaki çubukta yukarı oklu kare biçimindeki <b>Paylaş</b> simgesini doğrudan görüyorsan ona dokunman yeterli (eski iOS sürümleri). iPad'de bu düğmeler ekranın üstündedir. Çubuğu göremiyorsan sayfayı biraz aşağı kaydır, çubuk geri gelir.`, g: m.safariCubuk + m.paylasSatir },
          { k: `Açılan pencereyi yukarı kaydırıp <b>Ana Ekrana Ekle</b>'yi ${ikon('arti', 'satir-ici')} seç.`, u: `Seçenek ilk bakışta görünmeyebilir; listeyi parmağınla yukarı it. Yine de yoksa en alttaki <b>Daha Fazla</b> ya da <b>Eylemleri Düzenle</b>'ye dokun ve <b>Ana Ekrana Ekle</b>'yi listeye ekle.`, g: m.eklemeSatir },
          { k: `Sağ üstteki <b>Ekle</b>'ye dokun.`, u: `<b>Web Uygulaması Olarak Aç</b> anahtarı görünürse açık kalsın. İsim kutusunda “AnadilimGibi” yazar, değiştirmene gerek yok.`, g: m.ekleBaslik },
          bitis,
        ],
        not: `<b>Önemli:</b> iPhone'da ana ekrandan açılan uygulama, Safari'den ayrı bir hafıza kullanır. Safari'de çalışmaya başladıysan ilerlemeni taşımak için önce <b>Ayarlar</b>'dan Google ile giriş yap (eşitleme), ardından ana ekrandaki uygulamada da aynı hesapla giriş yap. Giriş yapmak istemezsen Safari'de <b>Yedeği indir</b>, uygulamada <b>Yedekten yükle</b>.`,
      };
    }
    if (c === 'android') return {
      baslik: t === 'samsung' ? 'Android (Samsung Internet)' : 'Android (Chrome)',
      liste: [
        ...(t === 'uygulamaIci' ? [disariAc] : []),
        t === 'samsung'
          ? { k: `Alttaki <b>≡</b> menüsüne dokun.`, u: `Menü düğmesi ekranın sağ altındadır.` }
          : { k: `Sağ üstteki <b>⋮</b> menüsüne ${ikon('menu', 'satir-ici')} dokun.`, u: `Adres çubuğunun en sağındaki üç noktadır.`, g: m.androidMenu },
        t === 'samsung'
          ? { k: `<b>Sayfa ekle</b> › <b>Ana ekran</b>'ı seç.`, u: `` }
          : { k: `<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>'yi seç.`, u: `Telefonuna göre bu seçeneğin adı biraz farklı olabilir.`, g: m.androidSatir },
        { k: `<b>Yükle</b> ya da <b>Ekle</b>'ye dokun.`, u: `Simge ana ekranında ve uygulama listende belirir. Bundan sonra uygulamayı hep bu simgeden aç.`, g: m.simge },
      ],
    };
    return {
      baslik: 'Bilgisayar (Chrome ya da Edge)',
      liste: [
        { k: `Adres çubuğunun sağındaki <b>Yükle</b> simgesine tıkla.`, u: `Edge'de <b>…</b> menüsü › Uygulamalar › <b>Bu siteyi uygulama olarak yükle</b>. Safari'de (Mac) <b>Dosya</b> › <b>Dock'a Ekle</b>.` },
        { k: `<b>Yükle</b>'yi onayla. AnadilimGibi kendi penceresinde açılır.`, u: `` },
        { k: `Telefonunda bu sayfayı açtığında o telefona uygun adımlar görünür.`, u: `` },
      ],
    };
  }

  // Ayrıntılı, resimli rehber penceresi
  function rehberAc() {
    const a = adimlar();
    const { el, kapat } = modal(`<button class="kapat-x" data-kapat aria-label="Kapat">×</button>
      <div class="rehber">
        <div class="kurulum-ust">${logoImg(44)}<div><h2>Ana ekrana ekle</h2><span class="soluk">${a.baslik} · yaklaşık 20 saniye</span></div></div>
        <p class="soluk">Adımları sırayla izle. Her adımın altında, ekranında arayacağın düğmenin bir benzeri var; <span class="km-isaret-ornek">yeşil çerçeveli</span> olana dokun.</p>
        <ol class="rehber-adim">${a.liste.map(x => `<li><p>${x.k}</p>${x.u ? `<p class="soluk kucuk">${x.u}</p>` : ''}${x.g ? `<div class="km-alan">${x.g}</div>` : ''}</li>`).join('')}</ol>
        ${a.not ? `<p class="bilgi kucuk">${a.not}</p>` : ''}
        <div class="butonlar orta"><button class="ana-btn" data-kapat>Tamam</button></div>
      </div>`);
    el.querySelector('.modal-ic').style.position = 'relative';
    return kapat;
  }

  function html(tur = 'kart') {
    if (yuklu()) return tur === 'kilavuz' ? `<div data-kurulum="${tur}"><p class="bilgi">AnadilimGibi şu an uygulama olarak açık; ana ekrana zaten eklemişsin. 👍</p></div>` : `<div data-kurulum="${tur}" hidden></div>`;
    const a = adimlar();
    return `<div class="kurulum" data-kurulum="${tur}">
      <div class="kurulum-ust">${logoImg(48)}<div><b>Ana ekrana ekle</b><span class="soluk">Bir uygulama gibi tek dokunuşla aç, internet yokken de çalış.</span></div>
        <button class="ana-btn" data-yukle>${ikon('arti')} Ana ekrana ekle</button></div>
      <p class="kucuk"><b>${a.baslik}</b></p>
      <ol class="kurulum-adim">${a.liste.map(x => `<li>${x.k}</li>`).join('')}</ol>
      ${olay ? '' : `<button class="link" data-rehber>Resimli, adım adım anlatımı göster →</button>`}
    </div>`;
  }
  // Telefonda Bugün ekranındaki küçük hatırlatma (kapatılabilir)
  function bantHtml() {
    let kapali = false; try { kapali = localStorage.getItem(BANT_LS) === '0'; } catch (e) { }
    if (yuklu() || !telefon() || kapali) return '';
    return `<div class="kurulum-bant" id="kurulumBant">${logoImg(34)}
      <span><b>Ana ekrana ekle</b><small class="soluk">Uygulama gibi tek dokunuşla aç.</small></span>
      <button class="ana-btn kucuk" data-yukle>Nasıl?</button>
      <button class="kapat-x" data-bant-kapat title="Bir daha gösterme" aria-label="Hatırlatmayı kapat">×</button></div>`;
  }
  function bagla() {
    document.querySelectorAll('[data-yukle]').forEach(b => b.onclick = async () => {
      if (!olay) return rehberAc();
      olay.prompt();
      try { await olay.userChoice; } catch (e) { }
      olay = null; tazele();
    });
    document.querySelectorAll('[data-rehber]').forEach(b => b.onclick = rehberAc);
    document.querySelectorAll('[data-bant-kapat]').forEach(b => b.onclick = () => {
      try { localStorage.setItem(BANT_LS, '0'); } catch (e) { }
      b.closest('.kurulum-bant')?.remove();
      bildir('İstediğin zaman Ayarlar ya da Kılavuz\'dan ekleyebilirsin');
    });
  }
  return { html, bantHtml, bagla, yuklu, cihaz, rehberAc };
})();

/* ================= Günün kelimesi ================= */
// Her gün herkese aynı kelime: telaffuzu, örnek cümlesi ve kullanım notu ya da eşdizimi olanlardan seçilir.
const GununKelimesi = (() => {
  let havuz = null, anlamDizini = null;
  const parcalar = tr => tr.toLocaleLowerCase('tr').replace(/\(.*?\)/g, '').split(/[,;]/).map(x => x.trim()).filter(x => x.length > 2);
  function sec(t = bugun()) {
    havuz ||= K.filter(k => k.pr && k.ex?.length && (k.n || k.col) && !/[ğüşıöçĞÜŞİÖÇ]/.test(k.ex[0]));
    if (!havuz.length) return null;
    return havuz[hash('gunun-kelimesi:' + t) % havuz.length];
  }
  // Listede aynı Türkçe anlamı taşıyan İngilizce kelimeler (en çok üç)
  function esAnlamlilar(k) {
    if (!anlamDizini) {
      anlamDizini = new Map();
      for (const x of K) for (const p of parcalar(x.tr)) { if (!anlamDizini.has(p)) anlamDizini.set(p, []); anlamDizini.get(p).push(x); }
    }
    const tur = (k.p || '').split(/[\/ ]/)[0], gor = new Set([k.w.toLowerCase()]), l = [];
    for (const p of parcalar(k.tr)) for (const x of anlamDizini.get(p) || []) {
      const a = x.w.toLowerCase();
      if (gor.has(a) || (x.p || '').split(/[\/ ]/)[0] !== tur) continue;
      gor.add(a); l.push(x.w);
    }
    return l.slice(0, 3);
  }
  function isaretle(cumle, w) {
    const e = esc(cumle), kok = esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const r = new RegExp(`\\b(${kok}\\w*)`, 'i');
    return r.test(e) ? e.replace(r, '<mark>$1</mark>') : e;
  }
  function html(t = bugun()) {
    const k = sec(t); if (!k) return '';
    const es = esAnlamlilar(k);
    const tarih = new Date(t + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
    const tanis = P.w[k.id], sirada = (P.oncelik || []).includes(k.id);
    return `<article class="vk-kart gk-kart" aria-label="Günün kelimesi">
      <div class="gk-ust"><span class="gk-etiket">Günün kelimesi</span><span>${tarih}</span></div>
      <div class="vk-kart-ust"><b>${esc(k.w)}</b> ${sesBtn(k.w)} <span class="kk-pr">/${esc(k.pr)}/</span></div>
      <div class="gk-tur">${esc(k.p || '')}${k.lv ? ` · ${esc(k.lv)}` : ''}</div>
      <div class="vk-kart-tr">${esc(k.tr)}</div>
      <div class="vk-kart-ex">${isaretle(k.ex[0], k.w)} ${sesBtn(k.ex[0])}</div>
      ${es.length ? `<p class="gk-satir"><b>Eş anlamlı:</b> ${es.map(esc).join(', ')}</p>` : ''}
      ${k.n ? `<p class="gk-satir"><b>Kullanım notu:</b> ${esc(k.n)}</p>` : ''}
      ${k.col ? `<p class="gk-satir"><b>Sık birlikte:</b> ${esc(k.col)}</p>` : ''}
      <div class="gk-alt">${tanis ? '<span class="soluk">✓ Bu kelimeyle zaten tanıştın</span>'
        : `<button class="btn kucuk-btn" data-gk-ekle="${esc(k.id)}" ${sirada ? 'disabled' : ''}>${sirada ? '✓ Sıradaki yeni kelimelerde' : 'Çalışma listeme ekle'}</button>`}</div>
    </article>`;
  }
  function bagla() {
    document.querySelectorAll('[data-gk-ekle]').forEach(b => b.onclick = () => {
      const id = b.dataset.gkEkle;
      P.oncelik = [id, ...(P.oncelik || []).filter(x => x !== id)]; kaydet();
      b.disabled = true; b.textContent = '✓ Sıradaki yeni kelimelerde';
      bildir('Kelime, sıradaki yeni kelimelerinin başına eklendi');
    });
  }
  return { sec, html, bagla };
})();

/* ================= Karşılama ================= */
function ekranKarsilama() {
  const ornek = K.reduce((n, k) => n + (k.ex ? k.ex.length : 0), 0);
  const yuvarla = n => (Math.floor(n / 100) * 100).toLocaleString('tr-TR');
  // İlk bakışta öne çıkan dört temel özellik
  const temel = [
    ['arti', 'Her gün birkaç yeni kelime öğren', 'Her gün yeni kelimelerle anlamı, telaffuzu ve örnek cümleleriyle tanış.'],
    ['takvim', 'Unutmayacak şekilde tekrar et', 'Aralıklı tekrar, her kelimeyi tam unutmak üzereyken yeniden sorar: 1, 3, 7, 14… gün sonra.'],
    ['oyun', 'Oyunlar ve bulmacalarla pekiştir', 'Çiçek büyüt, karışık harfler, kelime eşleştirme ve parçacık tamamlama; ekranda çözülen çengel bulmaca ve sözcük avı. Öğrendiklerini eğlenerek pekiştir.'],
    ['ses', 'Dinle, anla, telaffuzunu geliştir', 'Dikteyle duyduğunu hemen anla; gölgelemeyle cümleleri aynı ritimle tekrar ederek telaffuzunu geliştir.'],
  ];
  const ozellikler = [
    ['uc', 'Üç yönlü çalışma', 'Anlamını tanır, cümlenin içinde bulur, sonra kendin yazarsın. Kelime yalnızca tanıdık gelmez, gerçekten senin olur.'],
    ...(typeof ETUT_HAZIR !== 'undefined' && ETUT_HAZIR ? [['saat', 'Etüt Köşesi', 'Günlük rutinden bağımsız, süreli ve sınırsız çalışma: karışık alıştırma, dikte ya da gölgeleme. Sonunda yanlışlarını ve doğrularını gösteren bir karne.']] : []),
    ['kalem', 'Yazdır-Çöz', 'Çengel bulmaca, sözcük avı, boşluk doldurma… Kâğıda yazdır, kalemle çöz; sonuçlarını girince tekrar takvimin de güncellenir. Sınıf etkinlikleri için de çok uygun!'],
    ['izgara', 'Bulmacalar', 'Çengel bulmaca ve sözcük avını ekranda çöz. Her bulmaca yalnızca bir kez üretilir; bitirdiğinde sonuçların tekrar takvimine işlenir.'],
    ['yds', 'YDS ve YÖKDİL tarzı sorular', 'Kelime boşluğu, bağlaç ve edat seçimi, cümle tamamlama ve eşdizim (collocation) soruları; beş seçenekli, özgün.'],
    ['miknatis', `${PARCACIK_AD} (phrasal verb)`, 'Phrasal verb\'leri oyunla öğren: give up, give in, give away… Aynı fiilin farklı anlamlarını yan yana gör.'],
    ['rozet', 'Başarılar, rozetler ve takvim', 'Taştan Efsane\'ye yedi seviyeli rozetler, seriler, öğrenme takvimi ve Şeref Tribünü emeğini görünür kılar.'],
    ['kitap', 'Düzenlenebilir sözlük', 'Kelime ekle, anlamı değiştir, kendi örneğini yaz. Sözlük senin çalışma defterine dönüşür.'],
    ['bulut', 'Cihazlar arası eşitleme', 'Google hesabınla giriş yap; telefonda başladığın yerden bilgisayarda devam et.'],
    ['gunes', 'Günün kelimesi', 'Her gün ana sayfada yeni bir kelime: telaffuzu, örnek cümlesi ve eşdizimleriyle. Beğendiğini tek dokunuşla çalışma listene ekle.'],
    ['palet', 'Sana uygun temalar', 'Açık ve koyu temalar, yüksek kontrast seçeneği ya da kendi belirlediğin renkler. Göz yormadan, istediğin görünümle çalış.'],
    ['ucak', 'İnternetsiz çalışma', 'Ana ekrana ekle; uçakta, metroda, internet yokken de kaldığın yerden devam et.'],
  ];
  ana().innerHTML = `
  <section class="vitrin-kahraman">
    <div class="vk-metin">
      <p class="vk-ust">Ücretsiz · Sınırsız · Reklamsız</p>
      <h1>Kelime bilgini <span>kalıcı olarak</span> artır.</h1>
      <p class="vk-alt">İngilizcesini geliştirmek isteyenler için aralıklı tekrar, bulmacalar ve oyunlarla kelime çalışma uygulaması. Hiçbir ücret ödemeden, istediğin kadar.</p>
      <div class="butonlar">
        <button class="ana-btn buyuk-btn" id="hadiBasla">Hadi başla ${ikon('ok')}</button>
        <button class="btn buyuk-btn" data-git="kilavuz">Nasıl çalışır?</button>
      </div>
      <p class="vk-not">📖 Başlamadan önce <a href="#kilavuz" data-git="kilavuz">Kullanım Kılavuzu</a>'na, <a href="gizlilik.html">Gizlilik</a> ve <a href="kosullar.html">Kullanım Koşulları</a> sayfalarına göz atmanı öneririm.</p>
    </div>
    <div class="vk-gorsel">
      ${logoImg(132, 'vk-logo')}
      ${GununKelimesi.html()}
    </div>
  </section>

  <section class="vitrin-temel" aria-label="Temel özellikler">
    ${temel.map(([i, b, a]) => `<article class="temel">${ikon(i)}<h2>${b}</h2><p>${a}</p></article>`).join('')}
  </section>

  <section class="vitrin-sayilar">
    <div><b>${K.length.toLocaleString('tr-TR')}</b><span>kelime ve kalıp</span></div>
    <div><b>${yuvarla(ornek)}+</b><span>örnek cümle</span></div>
    <div><b>3</b><span>yönlü çalışma</span></div>
    <div><b>0 ₺</b><span>tamamen ücretsiz</span></div>
  </section>

  <section class="vitrin-bolum">
    <h2>Daha fazlası</h2>
    <p class="soluk">Hepsi tek bir yerde, hepsi ücretsiz ve sınırsız.</p>
    <div class="ozellik-izgara">${ozellikler.map(([i, b, a]) => `<article class="ozellik">${ikon(i)}<h3>${b}</h3><p>${a}</p></article>`).join('')}</div>
  </section>

  <section class="vitrin-bolum yds">
    ${ikon('kep', 'yds-ikon')}
    <div>
      <h2>YDS ve YÖKDİL'e hazırlananlara</h2>
      <p>${KONUM_METNI}</p>
      <p class="soluk">Listede akademik metinlerde ve sınavlarda sık geçen kelimeler, bağlaçlar, edat kalıpları ve phrasal verb'ler ağırlıktadır. Her kelimede yaklaşık seviye ve konu etiketi, sık kullanılanlarda eşdizimler var; YDS tarzı sorular hem günlük rutinde hem Etüt Köşesi'nde.</p>
    </div>
  </section>

  <section class="vitrin-bolum">
    <h2>Üç adımda başla</h2>
    <ol class="adim-liste">
      <li><b>Hadi başla'ya dokun.</b> Hemen çalışmaya başlarsın. Google ile giriş yaparsan ilerlemen kaydedilir ve bütün cihazlarında seninle gelir.</li>
      <li><b>Her gün birkaç dakika ayır.</b> Her gün yeni kelimeler ve bolca alıştırma; neyi ne zaman tekrar edeceğini uygulama senin için planlar.</li>
      <li><b>Ana ekrana ekle.</b> Uygulama gibi aç, internetsiz de çalış.</li>
    </ol>
    ${Kurulum.html('kart')}
  </section>

  <section class="vitrin-bolum vitrin-son">
    <h2>Hazırsan başlayalım.</h2>
    <div class="butonlar orta"><button class="ana-btn buyuk-btn" id="hadiBasla2">Eğitime başla ${ikon('ok')}</button></div>
  </section>`;
  const basla = () => git('bugun');
  $('#hadiBasla').onclick = basla;
  $('#hadiBasla2').onclick = basla;
  GununKelimesi.bagla();
  Kurulum.bagla();
}

/* ================= Kullanım kılavuzu ================= */
function ekranKilavuz() {
  const etut = typeof ETUT_HAZIR !== 'undefined' && ETUT_HAZIR;
  const bolumler = [
    ['rutin', 'Günlük rutin', `<p><b>Bugün</b> ekranı o gün ne yapacağını gösterir: kaç yeni kelime, kaç tekrar. <b>Çalışmaya başla</b>'ya dokun; önce yeni kelimelerle tanışırsın, ardından tekrar zamanı gelen alıştırmalar karışık sırayla gelir.</p>
      <p>Günlük rutin, seni yormayacak bir tempoda tutulur. Tekrarlar birikirse uygulama yeni kelimeleri kendiliğinden azaltır, tekrarlar eridikçe geri getirir; böylece hiçbir gün altından kalkamayacağın bir yük oluşmaz. Günlük yeni kelime sayısını ve günlük soru sınırını (önerilen 50; istediğin sayıyı yazabilirsin) Ayarlar'dan kendine göre belirleyebilirsin.</p>`],
    ['uc', 'Üç alıştırma türü', `<ul><li><b>Anlama</b> (İngilizce → Türkçe): Kelimeyi görür ya da dinlersin, anlamını seçersin.</li>
      <li><b>Bağlam</b> (boşluklu cümle): Örnek cümledeki boşluğa uyan kelimeyi bulursun.</li>
      <li><b>Üretme</b> (Türkçe ya da tanım → İngilizce): Kelimeyi kendin yazarsın.</li></ul>
      <p>Kelime ilerledikçe alıştırma zorlaşır: şıktan seçme → harf dizme → ipuçlu yazma → serbest yazma. Küçük yazım hataları hoş görülür: 6–7 harfli kelimelerde 1, daha uzunlarda 2 harfe kadar.</p>`],
    ['takvim', 'Tekrar takvimi', `<p>Doğru cevapladığın alıştırma <b>1, 3, 7, 14, 30, 60, 180 ve 360</b> gün sonra yeniden sorulur; yanlış cevapladığın hemen başa döner. Her doğru tekrar kelimeyi bir basamak yukarı taşır:</p>
      <ul><li><b>Öğreniliyor:</b> 1 Tanışma · 2 Tanıma (1 gün) · 3 Hatırlama (3 gün) · 4 Alışma (7 gün)</li>
      <li><b>Pekişti:</b> 5 Pekişme (14 gün) · 6 Yerleşme (30 gün) · 7 Kalıcılaşma (60 gün)</li>
      <li><b>Ustalaştı:</b> 8 Ustalık (180 gün)</li>
      <li><b>Şeref Tribünü:</b> 9 (360 gün)</li></ul>
      <p>Kelime, bütün alıştırma türlerinde ulaştığı en düşük basamakta sayılır.</p>
      <p>${SEREF_METNI}</p>`],
    ...(etut ? [['saat', 'Etüt Köşesi', `<p>Günlük rutin bittiğinde ya da daha fazla çalışmak istediğinde <b>Etüt</b>'e geç. Süreyi (varsayılan 20 dakika) ve çalışma türünü seç; istediğin kadar oturum başlatabilirsin. Sayaç dakika dakika ilerler, son dakikada saniyeleri gösterir. Süre dolduğunda elindeki soruyu tamamlarsın, ardından <b>Tamamla</b>'yı ya da süreyi uzatmayı seçersin (10 dakikalık etüt 10 dakika, daha uzun etütler 20 dakika uzar).</p>
      <ul><li><b>Karışık alıştırma:</b> Anlama, bağlam ve üretme soruları karışık gelir.</li>
      <li><b>Dikte:</b> Cümleyi dinler, duyduğunu yazarsın. Büyük/küçük harf ve noktalama hata sayılmaz; yanlış ya da eksik kelimeler işaretlenir. <b>Yavaş dinle</b> ile cümleyi ağır tempoda tekrar duyabilirsin.</li>
      <li><b>Gölgeleme:</b> Cümleyi dinler, aynı ritimle yüksek sesle tekrar edersin. Destekleyen tarayıcılarda söylediğin konuşma tanımayla kontrol edilir; desteklemeyenlerde kendini değerlendirirsin.</li></ul>
      <p>Etüdün sonunda bir <b>karne</b> gelir: kaç doğru, kaç yanlış, her yanlışında senin cevabın ve doğrusu. Etütte yanlış yaptığın kelime tekrar takviminde öne alınır; doğru cevaplar günlük düzenini değiştirmez. Toplam etüt süren, sabah, gece ve hafta sonu etütlerin rozet kazandırır.</p>
      <p class="konusma-not">🎤 Konuşma kontrolü Chrome'da en iyi sonucu verir; bazı tarayıcılar desteklemez. İlk kullanımda mikrofon izni istenir.</p>`]] : []),
    ['kalem', 'Yazdır-Çöz', `<p>Tanıştığın kelimelerden çengel bulmaca, sözcük avı, harf yerleştirme ya da boşluk doldurma sayfası hazırla; <b>Yazdır</b> ile çıktı al ya da <b>PDF</b> olarak kaydet. Telefonda “PDF olarak paylaş / kaydet” düğmesiyle dosyayı WhatsApp ile gönderebilir ya da Dosyalar’a kaydedebilirsin. Çözdükten sonra cevap anahtarına bakıp yanlışlarını işaretlersen tekrar takvimin de güncellenir.</p>
      <p>Bu bulmacalar öğrenciler ve öğretmenler için de çok faydalıdır: Her sayfanın ayrı bir cevap anahtarı olduğu için sınıf etkinliği, ödev ya da kısa bir kelime sınavı olarak kullanılabilir.</p>`],
    ['yds', 'YDS ve YÖKDİL tarzı sorular', `<p>Sınavların biçimine benzeyen ama tamamen özgün, beş seçenekli sorular: <b>kelime boşluğu</b>, <b>bağlaç ve edat seçimi</b>, <b>cümle tamamlama</b> ve <b>eşdizim (collocation)</b>. Günlük rutinin sonunda 5 soru gelir (Ayarlar'dan kapatabilirsin); daha fazlası için Etüt Köşesi'nde “YDS / YÖKDİL tarzı” türünü seç.</p>
      <p>Sözlükte, Yazdır-Çöz'de ve Etüt'te kelimeleri <b>yaklaşık seviyeye</b> (A2–C2) ve <b>konuya</b> göre süzebilirsin. Kelime kartlarında sık kullanılan <b>eşdizimler</b> (collocation; make a decision, heavy rain gibi) ayrı bir satırda gösterilir.</p>`],
    ['kalem', 'Bulmacalar', `<p><b>Çengel bulmaca</b> ve <b>sözcük avını</b> ekranda çöz. Çengel bulmacada bir kutuya dokunup yaz; aynı kutuya yeniden dokunursan yön değişir. Takıldığında harf ya da kelime açabilirsin. Telefonda yazarken ipucu çubuğu klavyenin hemen üstüne gelir. Sözcük avında kelimeyi ilk harften son harfe sürükleyerek işaretle; telefonda ilk harfe kısa bir an basılı tutup sürükle ya da ilk ve son harfe sırayla dokun, parmağını normal kaydırınca sayfa kayar. Bulmacayı bitirdiğinde tanıştığın kelimelerin sonuçları tekrar takvimine işlenir; yardımla bulduğun kelimeler yakında yeniden karşına gelir. Bitirdiğin bulmacalar, yardımsız çözümlerin ve bulduğun kelimeler rozet kazandırır.</p>`],
    ['oyun', 'Oyunlar', `<p><b>Çiçek büyüt</b> (doğru harfleri buldukça saksıdaki fide büyür, kelime tamamlanınca çiçek açar), <b>Karışık harfler</b>, <b>Kelime eşleştirme</b> ve <b>${PARCACIK_AD}</b> (phrasal verb). ${PARCACIK_AD} oyununda fiil verilir, doğru parçacığı seçersin (give <b>up</b>, give <b>in</b>…); ardından aynı fiilin farklı parçacıklarla kazandığı anlamlar yan yana gösterilir. Oyunlar tekrar takvimini etkilemez; istediğin kadar oynayabilirsin.</p>`],
    ['kitap', 'Sözlüğü kişiselleştir', `<p><b>Sözlük</b>'te bütün kelimeleri arayabilir, harfe ve duruma göre süzebilirsin. Yeni kelime ekleyebilir, anlam ya da örnek cümle değiştirebilir, istemediğin kelimeyi silebilirsin (silinenler geri yüklenebilir). Öğrendiğin bir kelimenin içeriği değişirse yeniden öğrenilecekler arasına alınır.</p>
      <p class="soluk kucuk">${SOZLUK_ACIKLAMA}</p>`],
    ['bulut', 'Cihazlar arası eşitleme', `<p>İlerlemen önce bu cihazdaki tarayıcıda saklanır. <b>Ayarlar › Telefon ve bilgisayarlar arasında ilerleme</b> bölümünden Google hesabınla giriş yaparsan ilerlemen Google Drive'ındaki küçük bir dosyaya kaydedilir; diğer cihazlarında da aynı hesapla giriş yaparak kaldığın yerden devam edersin. Google güvenlik gereği bağlantıyı saatte bir yeniletir: uygulamayı bir süre sonra açtığında ilk dokunuşunda ekran bir anlığına Google'a gidip döner; bu normaldir, ayrıca bir şey yapman gerekmez. Eşitleme kullanmıyorsan ara sıra <b>Yedeği indir</b>.</p>`],
    ['ucak', 'Ana ekrana ekle', `<div data-kurulum-yer></div>`],
    ['rozet', 'Önerilen çalışma alışkanlıkları', `<ul>
      <li><b>Her gün az ama düzenli çalış.</b> Günde 15–20 dakika, haftada bir uzun oturumdan çok daha etkilidir.</li>
      <li><b>Tekrarları erteleme.</b> Aralıklı tekrar, kelimeyi tam unutmak üzereyken sorduğu için işe yarar.</li>
      <li><b>Sesli oku.</b> Kelimeyi ve örnek cümleyi dinleyip kendin de söyle; telaffuz böyle yerleşir.</li>
      <li><b>Kendi cümleni kur.</b> Zorlandığın kelimeye sözlükten kendi örneğini ekle.</li>
      <li><b>Kâğıtla pekiştir.</b> Haftada bir Yazdır-Çöz bulmacası, ekranda öğrendiğini kalemle kalıcı hâle getirir. Bu bulmacalar öğrenciler ve öğretmenler için de çok faydalıdır; sınıfta etkinlik ya da ödev olarak kullanılabilir.</li>
      <li><b>Yeni kelime sayısını ayarla.</b> Tekrarlar seni zorluyorsa Ayarlar'dan günlük yeni kelime sayısını düşür.</li></ul>`],
  ];
  ana().innerHTML = `
  <section class="panel kilavuz">
    <h1>Kullanım Kılavuzu</h1>
    <p class="soluk">AnadilimGibi'den en iyi verimi almak için bilmen gereken her şey bu sayfada.</p>
    <div class="bes-adim">
      <h2>5 adımda başla</h2>
      <ol class="adim-liste">
        <li><b>Bugün</b> ekranında <b>Çalışmaya başla</b>'ya dokun.</li>
        <li>Yeni kelimelerin kartını oku, örnek cümleyi dinle.</li>
        <li>Alıştırmaları cevapla; yanlışlar birazdan yeniden gelir.</li>
        <li>Her gün geri gel: uygulama neyi ne zaman tekrar edeceğini senin için planlar.</li>
        <li>Ana ekrana ekle ve istersen Google ile giriş yaparak cihazlarını eşitle.</li>
      </ol>
    </div>
    <nav class="kilavuz-icindekiler" aria-label="İçindekiler">${bolumler.map(([i, b], n) => `<a href="#kilavuz" data-bolum="k${n}">${b}</a>`).join('')}</nav>
  </section>
  ${bolumler.map(([i, b, h], n) => `<section class="panel kilavuz-bolum" id="k${n}"><h2>${ikon(i)} ${b}</h2>${h}</section>`).join('')}
  <p class="orta soluk">Sorun, öneri ya da takıldığın bir yer mi var? <a href="https://instagram.com/${UYGULAMA.instagram}" target="_blank" rel="noopener">Instagram'dan yaz</a>, her türlü geri bildirim beni mutlu eder.</p>`;
  const yer = $('[data-kurulum-yer]');
  if (yer) yer.outerHTML = Kurulum.html('kilavuz');
  Kurulum.bagla();
  document.querySelectorAll('[data-bolum]').forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); document.getElementById(a.dataset.bolum)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
}

/* ================= Yenilikler (güncelleme geçmişi) ================= */
// En yeni üstte. Yalnızca kullanıcıyı ilgilendiren değişiklikler yazılır.
const YENILIKLER = [
  ['2026-12-23', 'Yakın anlamlı kelimeler ve çeşitlenen örnek cümleler', [
    'Yakın anlamlı kelimeler artık aynı soruda karşına çıkmıyor. Örneğin <b>inflammable</b> ve <b>combustible</b> aynı boşluğa uyduğu hâlde biri yanlış sayılabiliyordu; bu düzeltildi.',
    'Sık karışan 36 kelime çiftinin kartına <b>“Farkı ne?”</b> kutusu eklendi. Gerçek bir farkı olmayan çiftlerde birbirinin yerine kullanılabileceği yazıyor.',
    'Yeni soru türü <b>“Farkı yakala”</b>: iki yakın anlamlı kelimeden cümleye uyanı seçiyorsun, ardından nedeni açıklanıyor.',
    'Yazma alıştırmasında aranan kelimenin yakın anlamlısını yazarsan yanlış sayılmıyor; ipucu veriliyor ve yeniden deniyorsun.',
    'Yazma alıştırmasında yazım hatası payı arttı: 8 ve daha çok harfli kelimelerde artık <b>2 harfe</b> kadar hata doğru sayılıyor (ör. <b>acomodate</b> → <b>accommodate</b>). Yazdığın şey başka bir kelimeyse bu pay uygulanmaz.',
    'Bir kelimenin birbirine çok benzeyen örnek cümleleri çeşitlendirildi: yaklaşık <b>1.250 kelimede</b> ikinci cümle artık farklı bir konuda ya da kelimenin başka bir anlamını gösteriyor.',
  ]],
  ['2026-12-18', 'Yazma alıştırmalarında İngilizce klavye', [
    'Telefonda ve tablette kelime yazdığın alıştırmalarda (yazma, dikte, harfleri düzelt) artık uygulamanın kendi <b>İngilizce klavyesi</b> açılıyor: Türkçe harf ve rakam yok, otomatik düzeltme cevabını değiştirmiyor. Telefonunun klavyesini tercih edersen Ayarlar → Sesler ve alıştırma\'dan kapatabilirsin.',
    'Cevapta yanlışlıkla Türkçe harf yazarsan (ör. <b>ı</b>, <b>ş</b>, <b>ç</b>) artık hata sayılmıyor: <b>chıc</b> yazınca <b>chic</b> olarak kabul edilir.',
  ]],
  ['2026-12-08', 'Göz yormayan iki yeni tema: Loş ve Adaçayı', [
    'Ayarlar → Tema\'ya iki sakin koyu tema eklendi: <b>Loş</b> (nötr koyu gri) ve <b>Adaçayı</b> (koyu yeşil-gri). Renkleri soluk, metinleri yumuşak; doğru/yanlış renkleri de göz almıyor. Parlak renkler gözünü yoruyorsa bunları deneyebilirsin.',
    '<b>Bulut</b> teması listeden kaldırıldı. Bu temayı kullanıyorsan renklerin değişmez: aynı renkler <b>Özel</b> temaya aktarıldı.',
  ]],
  ['2026-12-07', 'Tekrar listesi, sözlükte yeni kelimeler ve tür etiketleri', [
    'Yeni <b>Tekrar listesi</b> (Daha menüsünde): tekrar sürecindeki bütün kelimelerini tek listede görebilirsin; her kelimenin hangi basamakta olduğu ve bir sonraki tekrarının hangi gün yapılacağı yazar. Zaten iyi bildiğin bir kelimeyi <b>“Biliyorum”</b> ile tekrar döngüsünden çıkarabilirsin; çıkardığın kelimeler ilerlemeleriyle saklanır ve istediğin zaman <b>geri alınabilir</b>. Aynı işlemi Sözlük\'te kelimenin ayrıntısından da yapabilirsin.',
    'Sözlüğe <b>43 yeni kelime</b> eklendi; sözlük <b>3.216 kelimeye</b> ulaştı ve sözlükteki bütün kelimelerin seviyesi tamamlandı.',
    'Kelime eklerken ve düzenlerken <b>türü etiketlerle</b> seçiyorsun: bir kelimeye birden çok tür verebilirsin (ör. hem sıfat hem isim ya da hem zarf öbeği hem deyim). Tür listesi genişledi; listede olmayan bir türü de ekleyebilirsin. Eklediğin tür sonraki kelimelerde de seçenek olarak çıkar, gerekirse × ile kaldırabilirsin.',
    'Kelime eklerken ve düzenlerken <b>seviye</b> (A1–C2) ve <b>konu</b> seçiliyor; seviye seçimi zorunlu, böylece sözlükte seviyesiz kelime kalmıyor.',
    'Sözlüğü indirdiğinde (CSV) seviye ve konu sütunları da geliyor.',
    'Düzeltme: “Harfleri sıraya diz” alıştırmasında uzun kelimeler telefon ekranına sığmıyordu; artık kutular ekrana göre küçülüyor.',
    'Çengel bulmacada telefonda ve tablette artık uygulamanın kendi <b>harf klavyesi</b> açılıyor. Telefon klavyesi açılınca sayfa yazarken aşağı yukarı kayıyordu; yeni klavyeyle bulmaca yerinde duruyor ve ızgaraya daha çok yer kalıyor. ⇅ ile yön değiştirir, ▾ ile klavyeyi gizlersin.',
    'Varsayılan tema artık <b>Gece Mavisi</b>. Başka bir tema seçtiysen değişmez; istediğin zaman Ayarlar\'dan değiştirebilirsin.',
    'Bu sayfa eklendi: güncelleme geçmişini buradan takip edebilirsin.',
  ]],
  ['2026-12-05', 'Öğrenme basamakları ve sıradaki rozetler', [
    'Bugün ekranında <b>Sıradaki rozetler</b>: kazanmaya en yakın olduğun üç rozet ve ilerlemen.',
    'Kelimelerin dokuz <b>öğrenme basamağında</b> nerede olduğunu Bugün, İstatistik ve Sözlük\'te görebilirsin.',
    'Günlük alıştırma bitince Etüt Köşesi\'ne tek dokunuşla geçebiliyorsun.',
    'Düzeltme: “Ustalaştı” durumu artık anlatıldığı gibi 180 günlük tekrarda başlıyor.',
  ]],
  ['2026-12-04', 'İletişim sayfası', [
    'Önerini, sorunu ya da hata bildirimini <b>İletişim</b> sayfasındaki formdan doğrudan gönderebilirsin.',
    'AnadilimGibi bağlantısını paylaştığında papağanlı bir önizleme görseli görünüyor.',
  ]],
  ['2026-12-03', 'Bulmacalar bölümü', [
    'Yeni <b>Bulmacalar</b> bölümü: çengel bulmaca ve sözcük avı ekranda çözülüyor; sonuçlar tekrar takvimine işleniyor.',
    'Yazdır-Çöz bulmacaları <b>PDF olarak indirilebiliyor</b>, telefonda PDF olarak paylaşılabiliyor; aynı bulmaca bir daha üretilmiyor.',
    'Sözcük avında anlaşılır zorluk seçenekleri (Kolay, Orta, Zor) ve telefonda daha rahat bulmaca düzeni.',
    'Çengel bulmaca ve sözcük avı için yeni rozetler.',
  ]],
  ['2026-12-02', 'Ayarlar ve sesler', [
    'Ayarlar ekranı yenilendi: başlıklara ayrıldı, her değişiklik anında kaydediliyor.',
    'Doğru, yanlış, rozet ve oturum sonu <b>sesleri</b> (Ayarlar\'dan kapatılabilir).',
    'iPhone ve Android için resimli <b>“Ana ekrana ekle”</b> rehberi.',
    'Eşleştirme alıştırmasında seçimi temizleme ve otomatik olarak sonraki satıra geçme.',
    'Düzeltme: Yeni soru her zaman sayfanın başından açılıyor; telaffuz artık efekt sesleriyle üst üste binmiyor.',
  ]],
  ['2026-11-26', 'Günlük soru sınırı', [
    'Günlük soru sınırını istediğin sayıya ayarlayabiliyorsun; hızlı seçim düğmeleri eklendi.',
    'Bugün ekranında günlük başarın ve soru sınırına ne kadar kaldığı gösteriliyor.',
    '351 kelimede birbirinin aynısı olan örnek cümleler yenileriyle değiştirildi.',
  ]],
  ['2026-11-15', 'Günün kelimesi ve yardımlar', [
    '<b>Günün kelimesi</b>, öğrenme takvimi ve gelişim grafikleri.',
    'Alıştırmalarda “Harf göster” ve “Anlamını göster” yardımları.',
    'Etüt süresini uzatabiliyorsun.',
    'Düzeltme: Yazı yazdığın pencereler yanlışlıkla kapanmıyor; Google Drive eşitlemesinde oturum ilk dokunuşta yenileniyor; İstatistik ekranındaki hizalama sorunları giderildi.',
  ]],
  ['2026-11-14', 'AnadilimGibi yayında', [
    'Yeni ad, yeni simge, karşılama ekranı ve <b>kullanım kılavuzu</b>.',
    '<b>Etüt Köşesi</b>: süreli çalışma; dikte, gölgeleme ve konuşma alıştırmaları.',
    '<b>YDS / YÖKDİL</b> tarzı sorular, Parçacık Tamamlama oyunu ve eşdizimler.',
    'Kelimelerde yaklaşık <b>seviye ve konu</b> etiketleri; Sözlük, Yazdır-Çöz ve Etüt\'te bunlara göre süzme.',
    'Çiçek büyüt oyunu.',
    'Sözlük gözden geçirildi: okunuşlar düzeltildi, bütün kelimelere ikinci örnek cümle eklendi.',
  ]],
  ['2026-11-13', 'İlk sürüm', [
    'Aralıklı tekrar sistemi ve üç alıştırma türü (anlama, bağlam, üretme).',
    '3.173 kelimelik sözlük; kelime ekleme ve düzenleme.',
    'Oyunlar, Yazdır-Çöz bulmacaları, rozetler ve istatistikler.',
    'Renk temaları ve kendi temanı oluşturma.',
    'Google Drive ile cihazlar arası eşitleme.',
  ]],
];
const YENILIK_ANAHTAR = 'kelimeBulmaca.yenilikGoruldu';
const yenilikGorulmedi = () => { try { return (localStorage.getItem(YENILIK_ANAHTAR) || '') < YENILIKLER[0][0]; } catch (e) { return false; } };
function yenilikNoktasi() {
  // Yeni gelen kullanıcıya eski yenilikler duyurulmaz; nokta yalnızca uygulamayı önceden kullananlara görünür
  if (yenilikGorulmedi() && !Object.keys(P?.w || {}).length) try { localStorage.setItem(YENILIK_ANAHTAR, YENILIKLER[0][0]); } catch (e) { }
  const var_ = yenilikGorulmedi();
  document.querySelectorAll('[data-git="yenilikler"], .daha-ac').forEach(b => b.classList.toggle('yeni-nokta', var_));
}
function ekranYenilikler() {
  const tarih = ds => new Date(ds + 'T12:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  ana().innerHTML = `
  <section class="panel">
    <h1>Yenilikler</h1>
    <p class="soluk">AnadilimGibi'deki yeni özellikler, iyileştirmeler ve düzeltmeler. Önerin ya da fark ettiğin bir sorun varsa lütfen <a href="iletisim.html">bildir</a>.</p>
  </section>
  <ol class="yenilik-liste">
    ${YENILIKLER.map(([ds, baslik, l], i) => `<li class="panel">
      <div class="yn-ust"><time datetime="${ds}">${tarih(ds)}</time>${i === 0 ? '<span class="etiket vurgu">En yeni</span>' : ''}</div>
      <h2>${baslik}</h2>
      <ul class="hk-liste">${l.map(x => `<li>${x}</li>`).join('')}</ul>
    </li>`).join('')}
  </ol>`;
  try { localStorage.setItem(YENILIK_ANAHTAR, YENILIKLER[0][0]); } catch (e) { }
  yenilikNoktasi();
}

/* ================= Hakkında ================= */
function ekranHakkinda() {
  const U = UYGULAMA;
  ana().innerHTML = `
  <section class="panel hakkinda">
    <div class="hk-ust">
      ${logoImg(72, 'hk-logo')}
      <div>
        <h1>${U.ad}</h1>
        <p class="soluk">Sürüm ${U.surum} · ${U.yil} · Tamamen ücretsiz</p>
      </div>
    </div>
    <p class="hk-giris">AnadilimGibi, İngilizcesini geliştirmek ve kelime bilgisini <u>kalıcı olarak</u> artırmak isteyenler için <b>${U.yazar}</b> tarafından geliştirilen <u>tamamen ücretsiz</u> bir eğitim platformudur.
      Aralıklı tekrar sistemini; alıştırmalar, yazdırılabilir bulmacalar ve oyunlarla birleştirip öğrenmeyi eğlenceli bir alışkanlık hâline getirmeyi amaçlar.
      Uygulama, akademik ağırlıklı kelime listesi sayesinde YDS ve YÖKDİL'e hazırlananlar için de iyi bir yardımcıdır.</p>
    <div class="hk-imza">
      <h2>Sözlük nasıl oluştu?</h2>
      <p>${SOZLUK_ACIKLAMA}</p>
    </div>
    <div class="butonlar"><button class="btn" data-git="kilavuz">Kullanım kılavuzu</button></div>
  </section>

  <section class="panel">
    <h2>Nasıl çalışır?</h2>
    <ul class="hk-liste">
      <li>Her gün <b>yeni kelimeler</b> ve bolca alıştırma gelir; günlük yük, seni bunaltmayacak biçimde kendiliğinden dengelenir.</li>
      <li>Her kelime üç yönden çalışılır: <b>anlama</b>, <b>bağlam</b> ve <b>üretme</b>.</li>
      <li>Doğru cevapladığın alıştırma <b>1, 3, 7, 14, 30, 60, 180 ve 360</b> gün sonra yeniden sorulur; yanlış cevapladığın hemen başa döner.</li>
      <li>${SEREF_METNI}</li>
    </ul>
    <p><button class="link" data-git="kilavuz">Ayrıntılar kılavuzda →</button></p>
  </section>

  <section class="panel">
    <h2>Geliştiriciden not</h2>
    <p>Bir dili gerçekten öğrenebilmek için o dile mümkün olduğunca fazla maruz kalmak, öğrendiklerini tekrar etmek ve günlük hayatın bir parçası hâline getirmek gerekir. Kısa sürede sonuç almayı beklemek yerine düzenli, sabırlı ve kararlı bir şekilde çalışmak, kalıcı öğrenmenin temelidir.</p>
    <p>Günümüzde İngilizce öğrenmek isteyenler için sayısız kaynak ve platform bulunuyor. Ancak bu kaynakların bir kısmı ücretli, bir kısmı reklamlarla dolu, bir kısmı da öğrenen kişinin gerçek ihtiyaçlarına yeterince karşılık vermiyor. İnternette alanında başarılı eğitmenlerin ücretsiz ders videolarına ulaşmak mümkün olsa da bu kaynaklar genellikle dağınık durumdalar.</p>
    <p>AnadilimGibi'yi geliştirirken ihtiyaç duyduğum, eksikliğini hissettiğim ve yıllar boyunca “Keşke böyle bir imkân olsaydı.” dediğim özellikleri tek bir platformda bir araya getirmeye çalıştım. AnadilimGibi tamamen ücretsizdir, reklam içermez ve herhangi bir ticari beklenti taşımaz. Tek amacı, İngilizcesini geliştirmek isteyenlere faydalı, erişilebilir ve keyifli bir çalışma ortamı sunmaktır.</p>
    <p>Yıllar içinde edindiğim bilgi ve deneyimin başkalarının öğrenme yolculuğuna katkı sağlaması benim için mutluluk verici. Uygulamayı kullanan, geliştirilmesine katkıda bulunan ve başkalarına tavsiye eden herkese gönülden teşekkür ederim.</p>
    <p>Umarım AnadilimGibi, İngilizceyi daha iyi öğrenmek isteyen herkesin yolculuğunda küçük de olsa kalıcı bir iz bırakır.</p>
    <p>Herkese iyi çalışmalar ve keyifli öğrenmeler dilerim. <span class="hk-imza-ad">— ${U.yazar}</span></p>
    <div class="iletisim">
      <div><b>Her türlü geri bildirim beni mutlu eder</b>
        <span class="soluk">Görüşünü, önerini ya da fark ettiğin bir hatayı paylaşırsan uygulamayı birlikte daha da iyi hâle getirebiliriz.${U.eposta ? ` E-posta: ${U.eposta}` : ''}</span></div>
      <a class="ana-btn" href="https://instagram.com/${U.instagram}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        @${U.instagram}</a>
    </div>
  </section>

  <section class="panel">
    <h2>Gizlilik</h2>
    <p class="soluk">Uygulamanın kendi sunucusu yoktur; çerez, reklam ya da kişisel izleme kullanılmaz, yalnızca anonim ziyaretçi sayısı tutulur. İlerlemen bu cihazdaki tarayıcıda ve yalnızca sen bağlarsan kendi Google Drive'ında ya da GitHub hesabında tutulur.
      Ayrıntılar için <a href="gizlilik.html">Gizlilik Politikası</a> ve <a href="kosullar.html">Kullanım Koşulları</a>.</p>
    <h2>Telif ve garanti</h2>
    <p class="soluk"><b>© ${U.yil} ${U.yazar}.</b> Tüm hakları saklıdır. Uygulamanın dağıtılan her kopyasında yazar bilgisi ve bu telif bildirimi korunmalıdır;
      uygulama ya da herhangi bir parçası başka bir kişinin eseriymiş gibi sunulamaz. Uygulama ve içeriği <b>hiçbir garanti olmaksızın</b>, “olduğu gibi” sunulur.</p>
  </section>`;
}

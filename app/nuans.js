// AnadilimGibi — yakın anlamlı kelimeler: haksız soruyu engelleyen denetim, "Farkı ne?" kutusu ve nüans sorusu
// Copyright (C) 2026 Berkay Çelik
'use strict';

/* Her kayıt bir çifttir.
   w: kelimelerin id'leri · f: her birinin açıklaması · not: ikisi için ortak açıklama
   degis: günlük kullanımda birbirinin yerine geçer; ikisi karşı karşıya sorulmaz
   s: ayırt edici cümleler. c: cümle (____ boşluk), d: doğru kelimenin sırası, a: neden,
      o: boşluğa giren çekimli biçimler (yalın hâl değilse) */
const NUANS = [
  { w: ['inflammable', 'combustible'],
    f: ['Çok kolay tutuşur, bir kıvılcım yeter: benzin, tiner.', 'Yanabilir ama tutuşması için genelde daha fazla ısı gerekir: odun, kömür.'],
    not: 'Dikkat: inflammable “yanmaz” demek değildir; flammable ile aynı anlama gelir. Yanmaz: non-flammable.',
    s: [{ c: 'Petrol vapour is highly ____; a single spark can ignite it.', d: 0, a: 'Tek kıvılcımla tutuşuyor: inflammable.' },
      { c: 'Wood and coal are ____ materials, but they do not catch fire instantly.', d: 1, a: 'Yanabiliyor ama hemen tutuşmuyor: combustible.' }] },
  { w: ['predisposition', 'propensity'],
    f: ['Doğuştan ya da bedenden gelen yatkınlık; özellikle hastalıklar için: a genetic predisposition to …', 'Davranış eğilimi, çoğu zaman olumsuz bir huy: a propensity to exaggerate, a propensity for violence.'],
    s: [{ c: 'Doctors found that she had inherited a genetic ____ to diabetes.', d: 0, a: 'Kalıtsal, tıbbi bir yatkınlık: predisposition.' },
      { c: 'He has an annoying ____ for interrupting people.', d: 1, a: 'Bir davranış huyu ve “for” ile kullanım: propensity.' }] },
  { w: ['flock', 'herd'],
    f: ['Kuş, koyun ve keçi sürüsü: a flock of birds / sheep.', 'Sığır, fil, geyik gibi büyük otçulların sürüsü: a herd of cows / elephants.'],
    s: [{ c: 'A ____ of geese flew over the lake.', d: 0, a: 'Kuş sürüsü: flock.' },
      { c: 'A ____ of elephants walked slowly towards the river.', d: 1, a: 'Büyük otçulların sürüsü: herd.' }] },
  { w: ['modest', 'humble'],
    f: ['Başarısıyla övünmeyen. Miktar için “ölçülü, çok büyük olmayan” da demektir: a modest increase.', 'Kendini başkalarından üstün görmeyen. Köken ve yaşam için “gösterişsiz, yoksul” da demektir: humble origins.'],
    s: [{ c: 'Sales rose by a ____ two percent last year.', d: 0, a: 'Küçük, ölçülü bir miktar: modest.' },
      { c: 'The billionaire never forgot his ____ origins as a farmer\'s son.', d: 1, a: 'Yoksul, sade bir köken: humble origins.' }] },
  { w: ['veil', 'cloak'],
    f: ['Yüzü ya da başı örten ince kumaş: duvak, peçe.', 'Omuzlardan aşağı inen kolsuz üstlük: pelerin.'],
    not: 'Mecazda ikisi de “perde, örtü” olur: a veil of secrecy, a cloak of secrecy.',
    s: [{ c: 'The groom lifted the thin ____ from the bride\'s face.', d: 0, a: 'Yüzü örten ince kumaş: veil.' },
      { c: 'He wrapped himself in a heavy woollen ____ to keep his body warm.', d: 1, a: 'Bedeni saran kalın üstlük: cloak.' }] },
  { w: ['shroud', 'cloak'],
    f: ['Kefen. Fiil olarak sis, gizem gibi şeylerle bütünüyle kaplamak: shrouded in mist / mystery.', 'Pelerin. Fiil olarak bir şeyi örtüp gizlemek.'],
    not: 'Fiil olarak anlamları çok yakındır; ayrım isimde belirgindir.',
    s: [{ c: 'Before the burial, the body was wrapped in a plain white ____.', d: 0, a: 'Cenazede bedenin sarıldığı bez: shroud.' },
      { c: 'The traveller took off his ____ and hung it by the door.', d: 1, a: 'Giyilip çıkarılan pelerin: cloak.' }] },
  { w: ['teeming', 'pouring'],
    f: ['“With” ile “kaynayan, dopdolu” demektir: teeming with fish. Yağmur için kullanımı daha seyrektir.', 'Bardaktan boşanırcasına yağan yağmur için en yaygın sözcük: pouring rain.'],
    not: 'Yağmur için ikisi de doğrudur.',
    s: [{ c: 'The coral reef was ____ with colourful fish.', d: 0, a: '“… with fish”, yani canlılarla dolu: teeming with.' }] },
  { w: ['account for', 'make up'],
    f: ['Oran bildirmenin yanında “açıklamak, nedeni olmak” demektir.', 'Oran bildirmenin yanında “uydurmak” ve “barışmak” demektir.'],
    not: 'Oran bildirirken ikisi de doğrudur: Women account for / make up half of the workforce.',
    s: [{ c: 'The manager could not ____ the missing money, so the police were called.', d: 0, a: 'Eksik paranın nedenini açıklamak: account for.' },
      { c: 'Don\'t ____ excuses; just tell me the truth.', d: 1, a: 'Bahane uydurmak: make up.' }] },
  { w: ['birdbrained', 'dumb'], degis: true,
    f: ['Şakacı ve daha seyrek; “kuş beyinli”.', 'Çok yaygın, gündelik ve kaba olabilen “aptal”.'],
    not: 'Bir fikir ya da davranış için birbirinin yerine kullanılabilir. Dumb sözcüğünü konuşamayan biri için kullanmak artık incitici sayılır.' },
  { w: ['nearsighted', 'shortsighted'],
    f: ['Miyop (Amerikan İngilizcesi).', 'Miyop (İngiliz İngilizcesi). Ayrıca ileriyi düşünmeyen, dar görüşlü.'],
    not: 'Göz kusuru için fark yalnızca bölgeseldir. “Dar görüşlü” anlamında shortsighted kullanılır.',
    s: [{ c: 'Cutting down the forest for quick profit was a ____ decision that ignored the future.', d: 1, a: 'Geleceği düşünmeyen bir karar: shortsighted.' }] },
  { w: ['jaw-dropping', 'stunning'], degis: true,
    f: ['Gündelik; şaşkınlığı öne çıkarır: “ağzı açık bırakan”.', 'Her ortama uygun; çoğunlukla güzelliği öne çıkarır: “göz alıcı”.'],
    not: 'Manzara, gösteri ve başarılar için birbirinin yerine kullanılabilir.' },
  { w: ['picky', 'fussy'], degis: true,
    f: ['Zor beğenen; Amerikan İngilizcesinde daha yaygın.', 'Zor beğenen; İngiliz İngilizcesinde daha yaygın. Ayrıntılara fazla takılan ya da huysuz (bebek) anlamına da gelir.'],
    not: 'Yemek seçen biri için ikisi de doğrudur: a picky / fussy eater.' },
  { w: ['tumble', 'plummet'],
    f: ['Dengesini kaybedip yuvarlanarak düşmek.', 'Yüksekten hızla ve dimdik düşmek, çakılmak.'],
    not: 'Fiyatlar için ikisi de kullanılır; plummet düşüşün daha sert olduğunu hissettirir.',
    s: [{ c: 'The boy lost his balance and ____ down the stairs, rolling over twice.', o: ['tumbled', 'plummeted'], d: 0, a: 'Yuvarlanarak düşüyor: tumble.' },
      { c: 'The damaged plane ____ straight down from the sky like a stone.', o: ['tumbled', 'plummeted'], d: 1, a: 'Taş gibi, dimdik düşüyor: plummet.' }] },
  { w: ['unconventional', 'unorthodox'], degis: true,
    f: ['Alışılmışın dışında; genelde tarafsız ya da olumlu.', 'Kabul edilmiş kurala ya da öğretiye aykırı; biraz daha resmî.'],
    not: 'Yöntem ve yaklaşımlar için birbirinin yerine kullanılabilir.' },
  { w: ['run through', 'go over'],
    f: ['Baştan sona hızlıca geçmek ya da prova etmek.', 'Dikkatle, ayrıntılı biçimde incelemek.'],
    not: 'Bir planın üzerinden geçerken ikisi de doğrudur.',
    s: [{ c: 'The actors will quickly ____ the final scene on stage before the audience arrives.', d: 0, a: 'Sahnede hızlı bir prova: run through.' },
      { c: 'The accountant will ____ every figure carefully to find the mistake.', d: 1, a: 'Tek tek ve dikkatle inceleme: go over.' }] },
  { w: ['pacify', 'allay'],
    f: ['Kızgın ya da ağlayan bir kişiyi yatıştırmak.', 'Korku, kaygı, şüphe gibi bir duyguyu hafifletmek.'],
    not: 'Nesneye bak: pacify + kişi, allay + duygu.',
    s: [{ c: 'The manager tried to ____ the angry customers with a refund.', d: 0, a: 'Nesne kişiler: pacify.' },
      { c: 'The government tried to ____ public concerns about the new vaccine.', d: 1, a: 'Nesne bir duygu (kaygı): allay.' }] },
  { w: ['on the cusp of', 'on the verge of'],
    f: ['Yeni bir dönemin ya da büyük, çoğunlukla olumlu bir değişimin eşiğinde.', 'Bir şeyi yapmak ya da yaşamak üzere; olumsuz durumlarda da çok yaygın: on the verge of tears / collapse.'],
    not: 'Büyük bir buluş ya da değişim için ikisi de doğrudur.',
    s: [{ c: 'He was so upset that he was ____ tears.', d: 1, a: 'Kalıp: on the verge of tears (ağlamak üzere).' }] },
  { w: ['abide by', 'adhere to'],
    f: ['Bir kurala ya da karara, hoşuna gitmese de uymak: abide by the decision.', 'Kural, plan, ilke ya da inanca sıkıca bağlı kalmak: adhere to a diet. Ayrıca “yapışmak”.'],
    not: 'Kurallar için ikisi de doğrudur.',
    s: [{ c: 'These stickers will not ____ wet surfaces.', d: 1, a: 'Bir yüzeye yapışmak: adhere to.' }] },
  { w: ['superfluous', 'redundant'],
    f: ['Gerekenden fazla olduğu için gereksiz.', 'Aynı işi başka bir şey gördüğü için gereksiz. İngiliz İngilizcesinde ayrıca “işten çıkarılmış”: be made redundant.'],
    not: 'Bir yazıdaki gereksiz sözcükler için ikisi de doğrudur.',
    s: [{ c: 'Two hundred workers were made ____ when the factory closed.', d: 1, a: 'Kalıp: be made redundant (işten çıkarılmak).' }] },
  { w: ['set out', 'set off'],
    f: ['Bir amaçla işe koyulmak: set out to do sth.', 'Alarm, patlayıcı ya da olaylar zincirini harekete geçirmek.'],
    not: '“Yola çıkmak” anlamında ikisi de doğrudur.',
    s: [{ c: 'She ____ to prove that the theory was wrong.', d: 0, a: 'Bir amaçla işe koyulmak: set out to do.' },
      { c: 'Smoke from the kitchen ____ the fire alarm.', d: 1, a: 'Alarmı çalıştırmak: set off.' }] },
  { w: ['wrap up', 'wind up'], degis: true,
    f: ['Bitirip toparlamak. Ayrıca paketlemek ve sıkı giyinmek.', 'Bitirmek, sonlandırmak. Ayrıca “sonunda kendini … bulmak”.'],
    not: 'Toplantı ya da konuşmayı bitirmek anlamında birbirinin yerine kullanılabilir.' },
  { w: ['mayhem', 'havoc'],
    f: ['Gürültülü, denetimsiz kargaşa ortamı; insanların hâlini anlatır.', 'Yıkım ve büyük aksama; verilen zararı anlatır. Kalıp: wreak havoc (on).'],
    not: '“Cause” ile ikisi de kullanılabilir.',
    s: [{ c: 'It was absolute ____ in the shop, with people screaming and running in all directions.', d: 0, a: 'Çığlık çığlığa bir kargaşa ortamı: mayhem.' },
      { c: 'The hurricane wreaked ____ on the coastal towns.', d: 1, a: 'Kalıp: wreak havoc.' }] },
  { w: ['impetuous', 'impulsive'],
    f: ['Ateşli ve sabırsız bir aceleciliği anlatır; daha edebî ve genelde eleştireldir.', 'O anki isteğe kapılarak yapılan; daha yaygın ve tarafsızdır: impulsive buying.'],
    not: 'Acele verilmiş bir karar için ikisi de doğrudur.',
    s: [{ c: 'Supermarkets put sweets near the till to encourage ____ buying.', d: 1, a: 'Kalıp: impulsive buying (plansız, anlık alışveriş).' }] },
  { w: ['envisage', 'anticipate'],
    f: ['Gelecekteki bir durumu zihinde canlandırmak, tasavvur etmek.', 'Bir şeyin olacağını beklemek ve çoğu zaman ona göre hazırlanmak.'],
    not: '“Sorun beklemiyorum” derken ikisi de doğrudur.',
    s: [{ c: 'The architect closed her eyes and tried to ____ what the empty field would look like as a park.', d: 0, a: 'Zihinde canlandırma: envisage.' },
      { c: 'Good chess players ____ their opponent\'s next move and prepare for it.', d: 1, a: 'Olacağı önceden kestirip hazırlanma: anticipate.' }] },
  { w: ['prospect', 'likelihood'],
    f: ['Gelecekte olabilecek bir şeyin düşüncesi ya da umudu; insanda bir duygu uyandırır.', 'Bir şeyin olma olasılığının derecesi; ölçülebilir.'],
    not: '“There is little …” kalıbında ikisi de doğrudur.',
    s: [{ c: 'The exciting ____ of seeing her family again kept her smiling all day.', d: 0, a: 'Gelecekteki bir şeyin verdiği heyecan: prospect.' },
      { c: 'Scientists calculated the ____ of an earthquake as fifteen percent.', d: 1, a: 'Yüzdeyle ölçülen olasılık: likelihood.' }] },
  { w: ['hasten', 'precipitate'],
    f: ['Zaten olacak bir şeyi öne çekmek, çabuklaştırmak.', 'Kötü bir olayın ansızın patlak vermesine yol açmak.'],
    not: 'İstifa ya da çöküş gibi durumlarda ikisi de kullanılabilir.',
    s: [{ c: 'Warm sunlight will ____ the ripening of the tomatoes.', d: 0, a: 'Zaten olacak, olumlu bir süreci çabuklaştırma: hasten.' },
      { c: 'The assassination could ____ a sudden war that nobody had expected.', d: 1, a: 'Kötü bir olayın ansızın başlaması: precipitate.' }] },
  { w: ['debunk', 'refute'],
    f: ['Yaygın bir inanışın ya da efsanenin asılsız olduğunu göstermek.', 'Bir iddia, suçlama ya da savı kanıtla çürütmek.'],
    not: 'Bir kuram için ikisi de kullanılabilir.',
    s: [{ c: 'The website\'s aim is to ____ popular myths and urban legends.', d: 0, a: 'Efsaneler ve şehir efsaneleri: debunk.' },
      { c: 'The lawyer presented new evidence to ____ the accusations against her client.', d: 1, a: 'Suçlamayı kanıtla çürütme: refute.' }] },
  { w: ['intersection', 'junction'],
    f: ['Yolların kesiştiği yer (özellikle Amerikan İngilizcesi). Matematikte “kesişim”.', 'Yolların ya da demir yollarının birleştiği yer (özellikle İngiliz İngilizcesi).'],
    not: 'Kara yolu kavşağı için fark daha çok bölgeseldir.',
    s: [{ c: 'In geometry, find the point of ____ of the two lines.', d: 0, a: 'İki doğrunun kesişim noktası: point of intersection.' },
      { c: 'Three railway lines meet here, so the town became an important railway ____.', d: 1, a: 'Demir yollarının birleştiği yer: railway junction.' }] },
  { w: ['dispel', 'allay'],
    f: ['Korku, şüphe ya da yanlış inancı bütünüyle ortadan kaldırmak: dispel a myth.', 'Korku ya da kaygıyı hafifletmek; tamamen bitmesi gerekmez.'],
    not: '“Fears” ile ikisi de kullanılır.',
    s: [{ c: 'The scientist wrote the article to ____ the myth that bats are blind.', d: 0, a: 'Yanlış bir inancı ortadan kaldırma: dispel a myth.' },
      { c: 'The doctor\'s words helped to ____ her fears a little, although she was still worried.', d: 1, a: 'Korku bitmedi, yalnızca hafifledi: allay.' }] },
  { w: ['juvenile crime', 'juvenile delinquency'], degis: true,
    f: ['Suçun kendisini öne çıkarır; haber ve istatistiklerde yaygındır.', 'Suça sürüklenme davranışını anlatır; hukuk ve sosyoloji metinlerinde yaygındır.'],
    not: 'Çoğu cümlede birbirinin yerine kullanılabilir.' },
  { w: ['inducement', 'incentive'],
    f: ['Birini ikna etmek için sunulan şey; bazen rüşvet anlamına da gelir.', 'İnsanı bir şey yapmaya isteklendiren neden ya da ödül; en yaygın ve olumlu olanı.'],
    not: 'İşverenin sunduğu ikramiye için ikisi de kullanılabilir.',
    s: [{ c: 'The politician was accused of taking cash as an illegal ____ to change his vote.', d: 0, a: 'İkna için verilen, rüşvet niteliğinde bir şey: inducement.' },
      { c: 'Knowing that her work saves lives gives her a strong ____ to continue.', d: 1, a: 'İçten gelen isteklendirici neden: incentive.' }] },
  { w: ['but for', 'if it weren\'t for'], degis: true,
    f: ['Resmî ve yazı diline yakın.', 'Konuşmada çok daha yaygın.'],
    not: 'Anlamları aynıdır; ikisinden sonra da isim gelir.' },
  { w: ['genuine', 'legit'],
    f: ['Sahte olmayan, hakiki. İnsanlar ve duygular için “içten” demektir. Her ortama uygundur.', 'Legitimate sözcüğünün argo kısaltması: “sahte ya da dolandırıcılık değil”. Resmî yazıda kullanılmaz.'],
    not: 'Bir şeyin sahte olup olmadığını sorarken ikisi de olur; fark resmiyettedir.',
    s: [{ c: 'The nurse showed ____ concern for her patients and often stayed late to comfort them.', d: 0, a: 'İçten bir duygu: genuine concern.' }] },
  { w: ['contempt', 'disdain'],
    f: ['Birini değersiz görüp ona hiç saygı duymamak; daha sert ve öfkeli. Hukukta: contempt of court.', 'Kendini üstün görerek tepeden bakmak; daha soğuk ve kibirli.'],
    not: 'Bir bakışı anlatırken ikisi de kullanılabilir.',
    s: [{ c: 'The witness refused to answer the judge and was fined for ____ of court.', d: 0, a: 'Hukuk kalıbı: contempt of court (mahkemeye saygısızlık).' }] },
  { w: ['intercept', 'apprehend'],
    f: ['Yoldaki bir şeyi hedefine varmadan durdurmak: mesaj, kargo, füze, pas.', 'Bir suçluyu yakalayıp gözaltına almak; resmî.'],
    s: [{ c: 'Spies managed to ____ the secret message before it reached the general.', d: 0, a: 'Mesaj hedefine varmadan ele geçiriliyor: intercept.' },
      { c: 'Officers went to the suspect\'s house to ____ him for the robbery.', d: 1, a: 'Bir şüpheliyi yakalamak: apprehend.' }] },
  { w: ['annul', 'nullify'],
    f: ['Evlilik, seçim ya da sözleşmeyi resmî kararla hiç olmamış saymak.', 'Hukuken geçersiz kılmak. Ayrıca bir şeyin etkisini sıfırlamak.'],
    not: 'Mahkeme kararlarında ikisi de kullanılabilir.',
    s: [{ c: 'The church agreed to ____ their marriage after only two months.', d: 0, a: 'Evliliği yok saymak: annul a marriage.' },
      { c: 'A poor diet can ____ the health benefits of regular exercise.', d: 1, a: 'Bir etkiyi sıfırlamak: nullify.' }] },
];

// Türkçe karşılıkları farklı yazıldığı hâlde aynı boşluğa girebilen bağlaç ve edatlar
const YAKIN_GRUP = [
  ['due to', 'on account of', 'in view of', 'given that', 'seeing that', 'inasmuch as', 'in that', 'in the wake of', 'in the face of', 'in the event of'],
  ['provided that', 'so long as', 'supposing', 'given that', 'in the event of'],
  ['with regard to', 'with respect to', 'concerning', 'as for', 'as to', 'as regards', 'in view of'],
  ['albeit', 'whereas', 'whilst', 'notwithstanding', 'for all', 'even as', 'if not', 'regardless of', 'in the face of', 'even so'],
  ['lest', 'for fear that'],
  ['aside from', 'barring', 'but for'],
  ['therefore', 'thereby', 'henceforth', 'as such', 'subsequently'],
  ['following', 'in the wake of', 'in the aftermath of', 'as soon as', 'by the time', 'ahead of'],
  ['seemingly', 'ostensibly', 'arguably', 'admittedly', 'indeed', 'merely'],
  ['let alone', 'not to mention', 'if not', 'rather than'],
  ['in lieu of', 'rather than', 'at the expense of', 'in favor of'],
];

const Nuans = (() => {
  const onbellek = new WeakMap(); // kelime nesnesi → { anlam, tanim, es }
  const kucuk = s => String(s || '').toLocaleLowerCase('tr').replace(/\(.*?\)/g, ' ');
  const DOLGU = new Set(['a', 'an', 'the', 'of', 'to', 'or', 'and', 'in', 'on', 'for', 'with', 'by', 'at', 'is', 'are', 'be', 'it', 'that', 'something', 'someone', 'very', 'from', 'as', 'not', 'your', 'sth', 'sb']);
  function ozet(k) {
    let o = onbellek.get(k);
    if (!o) {
      const es = /Eş anlaml[^:]*:\s*([^.]*)/i.exec(k.n || '');
      o = {
        anlam: new Set(kucuk(k.tr).split(/[,;/]/).map(x => x.replace(/[^\p{L} ]/gu, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean)),
        tanim: new Set((String(k.d || '').toLowerCase().replace(/\(.*?\)/g, ' ').match(/[a-z]+/g) || []).filter(x => !DOLGU.has(x))),
        es: new Set(es ? es[1].toLowerCase().split(/[,;]/).map(x => x.trim()).filter(Boolean) : []),
      };
      onbellek.set(k, o);
    }
    return o;
  }
  const ortak = (a, b) => { for (const x of a) if (b.has(x)) return true; return false; };
  const ciftler = new Set(), kayitlar = new Map();
  const anahtar = (a, b) => a < b ? a + '|' + b : b + '|' + a;
  for (const n of NUANS) {
    ciftler.add(anahtar(...n.w));
    n.w.forEach(id => kayitlar.set(id, [...(kayitlar.get(id) || []), n]));
  }
  for (const g of YAKIN_GRUP) g.forEach((a, i) => g.slice(i + 1).forEach(b => ciftler.add(anahtar(a, b))));

  // İki kelime aynı soruda birbirinin yerine geçebilir mi? (Şüphede kalınca "evet": yan yana sorulmaz.)
  function yakin(a, b) {
    if (a.id === b.id || ciftler.has(anahtar(a.id, b.id))) return true;
    const x = ozet(a), y = ozet(b);
    if (ortak(x.anlam, y.anlam) || x.es.has(b.w.toLowerCase()) || y.es.has(a.w.toLowerCase())) return true;
    // İngilizce tanımları neredeyse aynı olanlar
    if (x.tanim.size < 2 || y.tanim.size < 2) return false;
    let n = 0; for (const t of x.tanim) if (y.tanim.has(t)) n++;
    return n / (x.tanim.size + y.tanim.size - n) >= 0.6;
  }
  // Sırayı koruyarak, birbirine yakın anlamlı olmayan kelimeleri seç
  function ayikla(liste, n = Infinity, al = x => x) {
    const sec = [];
    for (const x of liste) {
      if (sec.length >= n) break;
      if (!sec.some(s => yakin(al(s), al(x)))) sec.push(x);
    }
    return sec;
  }
  // Yazılan cevap, aranan kelimenin yakın anlamlısı mı? (çekimli biçimler dahil)
  function yazilanYakin(girdi, k) {
    const g = Metin.norm(girdi);
    if (!g) return null;
    return K.find(x => x.id !== k.id && yakin(x, k) && (Metin.kontrol(girdi, x.w) === 'tam'
      || Metin.bosluk(g, x.w)?.duz.replace(/_____/g, '').trim() === '')) || null;
  }

  const ad = id => KID.get(id)?.w || id;
  // Kelime kartındaki ve cevaplardan sonraki "Farkı ne?" kutusu
  function kutuHtml(n) {
    return `<div class="nuans"><b class="nuans-baslik">${n.degis ? 'Birbirinin yerine kullanılabilir' : 'Farkı ne?'}</b>
      <dl>${n.w.map((id, i) => `<dt>${esc(ad(id))} ${sesBtn(ad(id))}</dt><dd>${esc(n.f[i])}</dd>`).join('')}</dl>
      ${n.not ? `<p>${esc(n.not)}</p>` : ''}</div>`;
  }
  // Kullanıcının sildiği bir kelimenin kutusu gösterilmez
  const kayit = id => (kayitlar.get(id) || []).filter(n => n.w.every(x => KID.has(x)));
  const kartHtml = k => kayit(k.id).map(kutuHtml).join('');
  const ciftHtml = (a, b) => kayit(a).filter(n => n.w.includes(b)).map(kutuHtml).join('');

  // Cevabı bu kelime olan ayırt edici bir cümle seç
  function soru(id) {
    const l = kayit(id).flatMap(n => (n.s || []).filter(s => n.w[s.d] === id).map(s => ({ n, s })));
    return l.length ? l[Math.floor(Math.random() * l.length)] : null;
  }
  return { yakin, ayikla, yazilanYakin, kartHtml, ciftHtml, kutuHtml, soru };
})();

/* ---------- Nüans sorusu: iki yakın anlamlıdan cümleye uyanı seç ---------- */
function nuansSorusu(it, k, { n, s }) {
  const secenekler = karistir(n.w.map((id, i) => ({ metin: s.o ? s.o[i] : KID.get(id).w, dogru: i === s.d })));
  const dogruMetin = secenekler.find(x => x.dogru).metin;
  ana().innerHTML = `${ilerlemeCubugu()}<section class="sahne">
    <p class="ust-baslik">Farkı yakala — hangisi daha uygun?</p>
    <div class="soru-ipucu cumle">${esc(s.c).replace('____', '<span class="bosluk">_____</span>')}</div>
    <div class="secenekler">${secenekler.map((x, i) => `<button class="secenek" data-i="${i}"><kbd>${i + 1}</kbd> ${esc(x.metin)}</button>`).join('')}</div>
    <div id="geri"></div></section>`;
  ustBagla();
  let bitti = false;
  const sec = i => {
    if (bitti) return; bitti = true;
    const dogru = secenekler[i].dogru;
    document.querySelectorAll('.secenek').forEach((b, j) => {
      b.disabled = true;
      if (secenekler[j].dogru) b.classList.add('dogru'); else if (j === i) b.classList.add('yanlis');
    });
    cevapla(it, dogru, secenekler[i].metin, dogruMetin);
    $('#geri').innerHTML = sonucHtml(k, dogru, `<span class="not">${esc(s.a)}</span>`) + Nuans.kutuHtml(n);
    if (P.ayar.otoSes) Ses.oku(k.w);
    sonrakiBagla();
  };
  document.querySelectorAll('.secenek').forEach(b => b.onclick = () => sec(+b.dataset.i));
  klavye = e => { const x = +e.key; if (x >= 1 && x <= secenekler.length) sec(x - 1); };
}

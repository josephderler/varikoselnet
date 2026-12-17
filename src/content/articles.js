// Bilgilendirme içerikleri. Kaynaklar: src/site.js SOURCES.
// Blok tipleri: h2, p, ul, note, warn, table, faq
//
// published / updated: sayfanın yayın ve son içerik güncellemesi (YYYY-AA-GG).
// "updated" yalnızca metin gerçekten değiştiğinde ilerletilir; sayfada, JSON-LD
// dateModified alanında ve sitemap lastmod değerinde kullanılır.
// condition (isteğe bağlı): sayfada GÖRÜNEN bilgilerin yapısal veri karşılığı
// (MedicalCondition). Sayfada yazmayan bir bilgi buraya eklenmez.
// title en fazla 60, description en fazla 155 karakter (build uyarı verir).

export const ARTICLES = [
  {
    slug: "varikosel-nedir",
    navTitle: "Varikosel nedir?",
    title: "Varikosel Nedir? Ne Demek, Tehlikeli mi?",
    description:
      "Varikosel, testisleri saran toplardamarların genişlemesidir ve erkeklerin yaklaşık %15'inde görülür. Neden çoğunlukla solda olur, ne zaman tehlikelidir?",
    published: "2026-11-07",
    updated: "2026-11-07",
    condition: {
      associatedAnatomy: "Pampiniform pleksus",
      possibleComplication:
        "Testiste küçülme, sperm değerlerinde bozulma ve çocuk sahibi olmada güçlük",
    },
    h1: "Varikosel nedir?",
    lead: "Varikosel, skrotumun (testis torbası) içindeki toplardamarların genişleyip kıvrımlı hale gelmesidir. Bacaklardaki varislere benzer ve erkeklerde sık görülür.",
    summary:
      "Testis toplardamarlarının genişlemesi. Ne kadar yaygın, neden sol tarafta, ne zaman önemli?",
    sources: ["medlineplus", "eauSrh"],
    related: ["varikosel-belirtileri", "varikosel-nedenleri", "varikosel-tanisi"],
    blocks: [
      { type: "h2", text: "Kısa tanım" },
      {
        type: "p",
        text: "Testislerden kalbe kan taşıyan toplardamarlar, sperm kordonu boyunca uzanan ve pampiniform pleksus adı verilen bir damar ağı oluşturur. Bu damarların içindeki küçük kapakçıklar iyi çalışmadığında kan geriye doğru birikir. Damarlar zamanla genişler ve kıvrılır. Bu duruma varikosel denir.",
      },
      { type: "h2", text: "Ne kadar yaygın?" },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği (EAU) verilerine göre varikosel erkeklerin yaklaşık yüzde 15'inde görülür. Çocuk sahibi olmakta güçlük çeken erkeklerde bu oran belirgin şekilde daha yüksektir.",
      },
      {
        type: "p",
        text: "Varikosel çoğunlukla ergenlik döneminde ortaya çıkar ve yavaş gelişir. 15 ile 25 yaş arasındaki erkeklerde daha sık fark edilir.",
      },
      { type: "h2", text: "Neden çoğunlukla sol tarafta görülür?" },
      {
        type: "p",
        text: "Varikosellerin büyük çoğunluğu sol taraftadır. Sol testis toplardamarı daha uzun bir yol izler ve sol böbrek toplardamarına neredeyse dik açıyla bağlanır. Bu yapı sol taraftaki damarlarda basıncı artırır. Varikosel her iki tarafta birden de görülebilir.",
      },
      { type: "h2", text: "Varikosel tehlikeli mi?" },
      {
        type: "p",
        text: "Varikosel çoğu zaman zararsızdır ve birçok erkekte hiçbir şikayete yol açmaz. Şu durumlarda önem kazanır:",
      },
      {
        type: "ul",
        items: [
          "Günlük yaşamı etkileyen ağrı ya da ağırlık hissi",
          "Varikosel tarafındaki testisin küçülmesi",
          "Sperm değerlerinde bozulma ve çocuk sahibi olmada güçlük",
        ],
      },
      {
        type: "p",
        text: "Bu durumlarda bir üroloji uzmanı, tedavinin gerekip gerekmediğini değerlendirir.",
      },
      {
        type: "warn",
        text: "İleri yaşta aniden ortaya çıkan, yalnızca sağ tarafta görülen ya da yatınca kaybolmayan varikosel, karın içindeki başka bir sorunun (örneğin böbrekte bir kitlenin) işareti olabilir. Bu durumda gecikmeden doktora başvurun.",
      },
      { type: "h2", text: "Varikosel ile varis aynı şey mi?" },
      {
        type: "p",
        text: "Mekanizma benzerdir: İki durumda da toplardamar kapakçıkları yetersiz kalır ve damarlar genişler. Farkı yerleşim yeridir. Varikosel testis damarlarında görülür ve sperm üretimini etkileyebildiği için ayrıca değerlendirilir.",
      },
    ],
  },
  {
    slug: "varikosel-belirtileri",
    navTitle: "Belirtiler",
    title: "Varikosel Belirtileri Nelerdir? Nasıl Anlaşılır?",
    description:
      "Varikosel çoğu zaman belirti vermez. Ağırlık hissi, künt ağrı, kıvrımlı damarlar ve testiste küçülme: nasıl anlaşılır, ne zaman doktora gidilir?",
    published: "2026-11-07",
    updated: "2026-12-17",
    condition: {
      signOrSymptom: [
        "Skrotumda dolgunluk ya da ağırlık hissi",
        "Künt, sızlayan testis ağrısı",
        "Elle hissedilen kıvrımlı damarlar",
        "Testiste küçülme",
      ],
    },
    h1: "Varikosel belirtileri",
    lead: "Birçok erkekte varikosel hiçbir belirti vermez. Çoğu zaman rutin bir muayenede ya da çocuk sahibi olamama nedeniyle yapılan araştırmada fark edilir.",
    summary:
      "Ağırlık hissi, künt ağrı, kıvrımlı damarlar, testiste küçülme. Hangi belirtide doktora gitmeli?",
    sources: ["medlineplus", "eauSrh"],
    related: ["varikosel-agrisi", "varikosel-tanisi", "varikosel-tedavisi"],
    blocks: [
      { type: "h2", text: "Sık görülen belirtiler" },
      {
        type: "ul",
        items: [
          "Skrotumda dolgunluk ya da ağırlık hissi",
          "Genellikle sol tarafta, künt ve sızlayan bir ağrı",
          "Uzun süre ayakta kalınca, sıcakta ya da ağır efordan sonra artan, sırtüstü yatınca azalan rahatsızlık",
          "Testisin üst kısmında elle hissedilen, yumuşak ve kıvrımlı bir yapı (sıklıkla 'solucan dolu torba' diye tarif edilir)",
          "Büyük varikosellerde cilt altından görülebilen kıvrımlı damarlar",
        ],
      },
      { type: "h2", text: "Testiste küçülme" },
      {
        type: "p",
        text: "Varikosel olan taraftaki testis zamanla diğerinden küçük kalabilir. Bu bulgu özellikle ergenlerde tedavi kararını etkileyen başlıca ölçütlerden biridir.",
      },
      { type: "h2", text: "Çocuk sahibi olmada güçlük" },
      {
        type: "p",
        text: "Bazı erkeklerde tek belirti, çocuk sahibi olmakta yaşanan güçlüktür. Varikosel sperm sayısını, hareketini ve şeklini olumsuz etkileyebilir.",
      },
      { type: "h2", text: "Varikosel ağrısı nasıl bir ağrıdır?" },
      {
        type: "p",
        text: "Varikosel ağrısı genellikle keskin değil, künt ve sızlayıcıdır. Gün içinde artıp yatınca hafifleyebilir. Ani başlayan şiddetli testis ağrısı varikoselin tipik belirtisi değildir. Ağrının nereye vurduğu, evde neyin iyi geldiği ve ameliyatın ağrıyı ne kadar geçirdiği için [varikosel ağrısı](/varikosel-agrisi) sayfasına bakın.",
      },
      {
        type: "warn",
        text: "Ani ve şiddetli testis ağrısı, testis dönmesi (torsiyon) gibi acil bir durumun işareti olabilir. Bu durumda beklemeden acil servise başvurun.",
      },
      { type: "h2", text: "Ne zaman doktora gitmeli?" },
      {
        type: "ul",
        items: [
          "Skrotumda yeni fark ettiğiniz bir şişlik ya da kitle varsa",
          "Ağrı geçmiyor ya da günlük yaşamınızı etkiliyorsa",
          "İki testis arasında belirgin boyut farkı varsa",
          "Bir yıl boyunca düzenli ve korunmasız ilişkiye rağmen gebelik olmadıysa",
          "Varikosel aniden ortaya çıktıysa, yalnızca sağ taraftaysa ya da yatınca kaybolmuyorsa",
        ],
      },
      { type: "h2", text: "Benzer belirti veren durumlar" },
      {
        type: "p",
        text: "Skrotumdaki şişlik hidrosel (testis çevresinde sıvı birikmesi), epididim kisti, kasık fıtığı ya da testis tümörü gibi başka nedenlerden de kaynaklanabilir. Kesin ayrım muayene ve ultrason ile yapılır.",
      },
    ],
  },
  {
    slug: "varikosel-nedenleri",
    navTitle: "Nedenleri",
    title: "Varikosel Neden Olur? Nedenleri ve Risk Faktörleri",
    description:
      "Varikosel, testis damarlarındaki kapakçıklar yetersiz kalınca oluşur. Neden çoğunlukla solda görüldüğü, risk faktörleri ve yaygın yanlış inanışlar.",
    published: "2026-11-07",
    updated: "2026-11-07",
    condition: {
      riskFactor: ["Ergenlik", "Ailede varikosel öyküsü"],
    },
    h1: "Varikosel neden olur?",
    lead: "Varikoselin tek bir kesin nedeni yoktur. Temel sorun, testis toplardamarlarındaki kanın kalbe doğru düzgün akamamasıdır.",
    summary:
      "Kapakçık yetmezliği, sol taraftaki damar yapısı, risk faktörleri ve doğru bilinen yanlışlar.",
    sources: ["medlineplus", "eauSrh"],
    related: ["varikosel-nedir", "varikosel-ve-kisirlik", "sik-sorulan-sorular"],
    blocks: [
      { type: "h2", text: "Kapakçık yetmezliği" },
      {
        type: "p",
        text: "Toplardamarların içinde kanın geri kaçmasını önleyen küçük kapakçıklar bulunur. Bu kapakçıklar zayıf ya da eksik olduğunda kan yerçekimiyle geriye akar ve testis çevresindeki damarlarda birikir.",
      },
      { type: "h2", text: "Sol taraftaki damar yapısı" },
      {
        type: "p",
        text: "Sol testis toplardamarı, sol böbrek toplardamarına neredeyse dik açıyla bağlanır ve sağ taraftakinden daha uzundur. Bu, sol taraftaki basıncı artırır. Bazı kişilerde sol böbrek toplardamarı karın içindeki iki büyük atardamar arasında sıkışabilir. Bu duruma fındıkkıran (nutcracker) fenomeni denir ve varikosele katkıda bulunabilir.",
      },
      { type: "h2", text: "Testis ısısı ve sperm üretimi" },
      {
        type: "p",
        text: "Testisler, sağlıklı sperm üretimi için vücut ısısından birkaç derece daha serin tutulur. Genişlemiş damarlarda biriken kan bu dengeyi bozabilir. Varikoselin sperm üretimini etkilemesinin olası nedenlerinden biri budur. Oksidatif stres ve hormonal değişikliklerin de rol oynadığı düşünülmektedir.",
      },
      { type: "h2", text: "Risk faktörleri" },
      {
        type: "ul",
        items: [
          "Ergenlik: Bu dönemde testisler büyür ve kan akımı artar, varikosel çoğunlukla bu yaşlarda belirginleşir.",
          "Ailede varikosel öyküsü: Bazı çalışmalarda birinci derece akrabalarda daha sık görüldüğü bildirilmiştir.",
          "Vücut yapısı: Bazı çalışmalar uzun boylu ve zayıf erkeklerde varikoselin daha sık görüldüğünü ileri sürmüştür.",
        ],
      },
      { type: "h2", text: "İkincil (sekonder) varikosel" },
      {
        type: "p",
        text: "Nadiren karın içinde damara bası yapan bir kitle, örneğin bir böbrek tümörü, toplardamar akışını engelleyerek varikosele neden olabilir. Bu nedenle ileri yaşta ani başlayan, sağ taraflı ya da yatınca kaybolmayan varikoselde ek görüntüleme yapılır.",
      },
      { type: "h2", text: "Yaygın yanlış inanışlar" },
      {
        type: "ul",
        items: [
          "\"Ağır kaldırmak varikosele neden olur.\" Ağır efor şikayetleri artırabilir, ancak varikoselin doğrudan nedeni olduğu gösterilmemiştir.",
          "\"Dar iç çamaşırı varikosel yapar.\" Bunu destekleyen bir kanıt yoktur. Destekleyici iç çamaşırı aksine ağrıyı hafifletebilir.",
          "\"Varikosel önlenebilir.\" Bilinen bir önleme yöntemi yoktur.",
        ],
      },
    ],
  },
  {
    slug: "varikosel-agrisi",
    navTitle: "Varikosel ağrısı",
    title: "Varikosel Ağrısı: Nasıl Olur, Nereye Vurur, Ne İyi Gelir?",
    description:
      "Varikosel ağrısı genellikle künt ve sızlayıcıdır, ayakta kaldıkça artar. Nereye vurur, evde ne iyi gelir, hangi ağrı acildir, ameliyat ağrıyı geçirir mi?",
    published: "2026-12-17",
    updated: "2026-12-17",
    condition: {
      signOrSymptom: [
        "Künt, sızlayan ya da zonklayan testis ağrısı",
        "Skrotumda ağırlık hissi",
      ],
      possibleTreatment: ["Mikrocerrahi varikoselektomi", "Perkütan embolizasyon"],
    },
    h1: "Varikosel ağrısı",
    lead: "Varikoseli olan erkeklerin çoğunda ağrı olmaz; ağrı yaklaşık yüzde 2 ile 10'unda görülür. Varikosel ağrısı genellikle künt, sızlayan ya da zonklayan bir ağrıdır. Testiste, skrotumda ya da kasıkta hissedilir; uzun süre ayakta kalınca ve efordan sonra artar, uzanınca çoğu zaman hafifler. Ani başlayan şiddetli testis ağrısı ise acil bir durumun işareti olabilir.",
    summary:
      "Nasıl bir ağrıdır, nereye vurur, evde ne iyi gelir, hangi ağrı acildir, ameliyat ağrıyı geçirir mi?",
    sources: [
      "paickChoi2019",
      "parkPain2021",
      "medlineplusTesticlePain",
      "clevelandVaricocele",
      "medlineplus",
      "eauSrh",
      "bausOpen",
    ],
    related: ["varikosel-belirtileri", "varikosel-tedavisi", "varikosel-ameliyati"],
    blocks: [
      { type: "h2", text: "Varikosel ağrısı nasıl bir ağrıdır?" },
      {
        type: "p",
        text: "Varikosel ve testis ağrısı üzerine 2019 tarihli bir derlemeye göre ağrı çoğunlukla künt, sızlayan ya da zonklayan bir ağrıdır. Skrotumda ağırlık hissi olarak da tarif edilir. Nadiren ani, keskin ya da batıcı olabilir.",
      },
      {
        type: "p",
        text: "Ağrı ve ağırlık hissi egzersizle, hareketle ve uzun süre ayakta kalınca artar. Cleveland Clinic'e göre künt ağrı çoğu zaman uzanınca hafifler. Ağrı her gün aynı şiddette olmayabilir, gelip geçebilir.",
      },
      { type: "h2", text: "Varikosel ağrısı nereye vurur?" },
      {
        type: "p",
        text: "Ağrı testiste, skrotumda ya da kasıkta hissedilir. Varikosellerin çoğu sol tarafta olduğu için ağrı da çoğunlukla soldadır. MedlinePlus'a göre testis ağrısı alt karna da yayılabilir.",
      },
      { type: "h3", text: "Bele, böbreğe ya da bacağa vurur mu?" },
      {
        type: "p",
        text: "İncelediğimiz kaynaklarda bel, böbrek bölgesi ya da bacak ağrısı varikoselin belirtileri arasında sayılmaz. Öte yandan böbrek ya da idrar yolu taşı ve kasık fıtığı da testiste hissedilen ağrıya yol açabilir. İdrar yolundaki bir taş genellikle tek taraflı, dalgalar halinde gelen bir ağrı yapar. Bu tür ağrıları varikosele bağlamadan önce başka nedenlerin araştırılması gerekir.",
      },
      { type: "h2", text: "Hangi ağrı acildir?" },
      {
        type: "warn",
        text: "Ani başlayan ya da şiddetli testis ağrısı, testisin kendi etrafında dönmesinin (torsiyon) işareti olabilir. Torsiyon en sık 10 ile 20 yaş arasında görülür ve hemen tedavi edilmesi gerekir; MedlinePlus'a göre ameliyat 4 saat içinde yapılırsa testislerin çoğu kurtarılabilir. Beklemeden 112'yi arayın ya da en yakın acil servise başvurun.",
      },
      {
        type: "p",
        text: "MedlinePlus şu durumlarda da beklemeden acil servise başvurmayı önerir:",
      },
      {
        type: "ul",
        items: [
          "Skrotuma darbe aldıktan bir saat sonra ağrı ya da şişlik hâlâ sürüyorsa",
          "Ağrıya bulantı ya da kusma eşlik ediyorsa",
        ],
      },
      {
        type: "p",
        text: "Skrotumda yeni bir şişlik ya da sertlik, ateş ya da skrotumda kızarıklık, sıcaklık ve dokununca hassasiyet varsa da hemen doktorunuzu arayın. Testis kanseri çoğunlukla ağrısızdır; bu yüzden ağrı olmasa da her şişlik muayene edilmelidir.",
      },
      { type: "h2", text: "Ağrının başka nedenleri" },
      {
        type: "p",
        text: "Testis ağrısı her zaman varikoselden kaynaklanmaz; varikoseli olan birinde ağrının başka bir nedeni de olabilir. Ayırt edilmesi gereken başlıca durumlar şunlardır:",
      },
      {
        type: "ul",
        items: [
          "Testis ya da epididim iltihabı (orşit, epididimit)",
          "Darbe, yaralanma ya da kasıkta kas zorlanması",
          "Testis çevresinde sıvı birikmesi (hidrosel) ve epididim kisti (spermatosel)",
          "Kasık fıtığı ve böbrek ya da idrar yolu taşı",
          "Vazektomi ya da fıtık ameliyatından sonra gelişen ağrı",
          "Testis tümörü (çoğunlukla ağrısızdır)",
        ],
      },
      {
        type: "p",
        text: "Ayrım muayene, ultrason ve gerektiğinde idrar tetkikleriyle yapılır. Varikosel ağrısında tedaviye ameliyatsız yöntemlerle ve bir süre izlemle başlanmasının bir nedeni de budur: Küçük bir darbe ya da kas zorlanması gibi başka nedenlere bağlı ağrı bu sürede geçebilir.",
      },
      { type: "h2", text: "Evde ne iyi gelir?" },
      {
        type: "p",
        text: "Varikosel ağrısında tedavi önce ameliyatsız yöntemlerle başlar. Kaynaklarda önerilen adımlar şunlardır:",
      },
      {
        type: "ul",
        items: [
          "Destekleyici iç çamaşırı ya da suspansuarla skrotumu desteklemek",
          "Uzanırken skrotumun altına rulo yapılmış bir havlu koymak",
          "Bir beze sarılmış buz uygulamak; buzu doğrudan cilde koymamak",
          "Uzun süre ayakta kalmaya ara vermek, ağrıyı artıran ağır eforu bir süre azaltmak",
          "Parasetamol ya da ibuprofen gibi reçetesiz ağrı kesiciler. Size uygun olanı doktorunuza ya da eczacınıza sorun; çocuklara aspirin verilmez.",
        ],
      },
      {
        type: "p",
        text: "Bu yöntemler şikayeti hafifletebilir ama genişlemiş damarları düzeltmez ve etkileri sınırlıdır. İki çalışmada ameliyatsız yöntemlerle ağrısı geçen ya da hafifleyen hasta oranı yüzde 4,2 (119 hastadan 5'i) ve yüzde 15,2 (99 hastadan 15'i) bulunmuştur.",
      },
      { type: "h3", text: "Hangi ilaç iyi gelir?" },
      {
        type: "p",
        text: "Varikoseli ortadan kaldıran bir ilaç yoktur; ağrı kesiciler yalnızca şikayeti hafifletir. Toplardamar ilaçlarından mikronize saflaştırılmış flavonoid fraksiyonu (MPFF), ağrılı varikoseli olan 16 hastalık küçük bir çalışmada altı ay kullanılmış, güvenli ve etkili bulunmuştur. Derlemenin yazarlarına göre bu sonuç randomize ve plasebo kontrollü bir çalışmayla doğrulanmadan ilaç önerilemez.",
      },
      {
        type: "p",
        text: "Antioksidanlar, hormon ilaçları ve geleneksel Çin tıbbından bazı ürünler varikosele bağlı kısırlıkta denenmiştir; aynı derlemeye göre bunların varikosel ağrısına etkisini inceleyen bir çalışma yoktur. Bir ilaca ya da takviyeye başlamadan önce doktorunuza danışın.",
      },
      { type: "h2", text: "Varikosel ağrısı kaç gün sürer?" },
      {
        type: "p",
        text: "Varikosel ağrısının belirli bir süresi yoktur. Genişlemiş damarlar kendiliğinden düzelmediği için ağrı dönem dönem tekrarlayabilir; gün içinde ayakta kaldıkça artıp dinlenince azalabilir. En az üç ay süren, sürekli ya da aralıklı olup günlük yaşamı etkileyen skrotum ağrısına kronik skrotum ağrısı denir.",
      },
      { type: "h2", text: "Ameliyat ağrıyı geçirir mi?" },
      {
        type: "p",
        text: "Ameliyatsız yöntemlere yanıt vermeyen, makul bir izlem süresine rağmen geçmeyen ve günlük etkinlikleri kısıtlayan ağrıda ameliyat önerilebilir. Avrupa Üroloji Derneği'nin aktardığı çalışmalarda ağrı, ameliyattan sonra hastaların yüzde 48 ile 90'ında geçmiştir. 2019 tarihli derlemeye göre dikkatle seçilmiş ve varikoseli muayeneyle hissedilen hastalarda bu oran yüzde 80'e yaklaşır.",
      },
      {
        type: "p",
        text: "14 çalışmayı birleştiren bir meta-analizde ameliyattan sonra ağrının geçme olasılığı şöyle bulunmuştur:",
      },
      {
        type: "ul",
        items: [
          "Künt ağrısı olanlarda, çeken ya da keskin ağrısı olanlardan daha yüksek",
          "Kasığın altından yapılan ameliyatta, karın içinde yukarıdan yapılan (yüksek) bağlamadan daha yüksek",
          "Mikrocerrahide laparoskopiden daha yüksek",
          "Varikoselin 1, 2 ya da 3. derece olmasına göre farksız",
        ],
      },
      {
        type: "p",
        text: "Bazı çalışmalarda ameliyattan önce ağrısı daha uzun süredir devam edenlerde sonuçlar daha iyi bulunmuş; bir çalışmada vücut kitle indeksi 22'nin üzerinde olanlarda sonuçlar daha kötü bildirilmiştir.",
      },
      {
        type: "p",
        text: "Embolizasyon lokal anestezi ile yapılabilir. 2019 tarihli derlemeye göre yeri en iyi, tekrarlayan ya da geçmeyen varikoselde tanımlanmıştır ve tekrarlama oranı mikrocerrahiden yüksektir. Yöntemler, süreler ve riskler için [varikosel ameliyatı](/varikosel-ameliyati) sayfasına bakın.",
      },
      {
        type: "p",
        text: "Ameliyattan sonraki haftalarda da bir süre ağrı olabilir: İngiliz Üroloji Cerrahları Derneği'ne (BAUS) göre yaklaşık 10 hastadan birinde ameliyattan birkaç gün sonra başlayan ve birkaç hafta sürebilen bir ağrı görülür. Ayrıntılar: [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi).",
      },
      { type: "h2", text: "Varikosel var ama ağrı yok" },
      {
        type: "p",
        text: "Varikosellerin çoğu ağrısızdır ve ağrısız varikoselin büyük kısmı tedavi gerektirmez. Ağrı olmaması ise her zaman tedaviye gerek olmadığı anlamına gelmez: Çocuk isteği varsa sperm değerleri, gençlerde testisin büyümesi önemlidir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik), [ergenlerde varikosel](/ergenlerde-varikosel), [varikosel dereceleri](/varikosel-dereceleri).",
      },
    ],
  },
  {
    slug: "varikosel-tanisi",
    navTitle: "Tanı",
    title: "Varikosel Tanısı: Muayene, Doppler Ultrason ve Sperm Analizi",
    description:
      "Varikosel nasıl teşhis edilir? Ayakta muayene ve ıkınma testi, renkli Doppler ultrason, sperm analizi ve hormon testleri: hangi tetkik ne işe yarar?",
    published: "2026-11-07",
    updated: "2026-12-17",
    condition: {
      typicalTest: [
        "Ayakta fizik muayene ve Valsalva manevrası",
        "Renkli Doppler ultrason",
        "Sperm analizi",
      ],
    },
    h1: "Varikosel nasıl teşhis edilir?",
    lead: "Varikosel tanısı çoğunlukla bir üroloji uzmanının muayenesiyle konur. Gerekirse renkli Doppler ultrason ile doğrulanır.",
    summary:
      "Ayakta muayene, ıkınma testi, Doppler ultrason, sperm analizi ve ek tetkikler.",
    sources: ["eauSrh", "aua", "medlineplus"],
    related: ["varikosel-dereceleri", "varikosel-tedavisi", "varikosel-ve-kisirlik"],
    blocks: [
      { type: "h2", text: "Fizik muayene" },
      {
        type: "p",
        text: "Muayene ayakta ve sıcak bir odada yapılır. Yatınca damarlar boşalır ve varikosel kaybolabilir. Doktor skrotumu ve sperm kordonunu elle inceler, testislerin büyüklüğünü karşılaştırır.",
      },
      {
        type: "p",
        text: "Muayene sırasında hastadan ıkınması istenir. Buna Valsalva manevrası denir. Karın içi basınç arttığında genişlemiş damarlar daha belirgin hale gelir.",
      },
      { type: "h2", text: "Varikosel dereceleri" },
      {
        type: "p",
        text: "Muayeneyle saptanan (klinik) varikosel üç dereceye ayrılır: 1. derece yalnızca ıkınırken elle hissedilir, 2. derece ıkınmadan da hissedilir ama görülmez, 3. derece skrotum cildinden dışarıdan görülür. Muayeneyle hissedilemeyen, yalnızca ultrasonla görülen genişlemeye subklinik varikosel denir. Güncel kılavuzlar, subklinik varikoselin kısırlık amacıyla tedavi edilmesini önermez.",
      },
      {
        type: "p",
        text: "Derecelerin ayrıntısı, ultrason raporlarında görülen 4. ve 5. derecenin ne anlama geldiği ve kaç milimetrenin varikosel sayıldığı için [varikosel dereceleri](/varikosel-dereceleri) sayfasına bakın.",
      },
      { type: "h2", text: "Renkli Doppler ultrason" },
      {
        type: "p",
        text: "Ses dalgalarıyla çalışan, ağrısız ve radyasyon içermeyen bir yöntemdir. Damarların genişliğini ve ıkınma sırasında kanın geriye kaçıp kaçmadığını (reflü) gösterir. Testis hacmini ölçer ve şişliğin başka bir nedenden kaynaklanıp kaynaklanmadığını ayırt etmeye yardımcı olur.",
      },
      {
        type: "p",
        text: "Hangi damar genişliğinin varikosel sayılacağı merkezden merkeze değişebilir. Sonuç, muayene bulgusuyla birlikte yorumlanır. Ölçümün nasıl yapıldığı ve raporda nelerin yazdığı için [Doppler ultrason nasıl yapılır?](/varikosel-dereceleri#doppler-ultrason-nasil-yapilir) bölümüne bakın.",
      },
      { type: "h2", text: "Sperm analizi" },
      {
        type: "p",
        text: "Çocuk isteği olan ya da kısırlık araştırması yapılan erkeklerde sperm sayısı, hareketi ve şekli değerlendirilir. Sonuçlar örnekten örneğe değişebildiği için anormal bir sonuç genellikle tekrarlanır.",
      },
      { type: "h2", text: "Ek tetkikler" },
      {
        type: "p",
        text: "Bazı hastalarda FSH, LH ve testosteron gibi hormon testleri istenebilir. Ani başlayan, sağ taraflı ya da yatınca kaybolmayan varikoselde karın ve böbreklerin görüntülenmesi gerekebilir.",
      },
    ],
  },
  {
    slug: "varikosel-dereceleri",
    navTitle: "Varikosel dereceleri",
    title: "Varikosel Dereceleri: Kaç mm Olursa Ameliyat Gerekir?",
    description:
      "Varikosel 1, 2 ve 3. derece ne demek, ultrason raporundaki 4. ve 5. derece nedir? Kaç mm varikosel sayılır, reflü nedir, ameliyatı milimetre mi belirler?",
    published: "2026-12-17",
    updated: "2026-12-17",
    condition: {
      typicalTest: ["Ayakta fizik muayene ve Valsalva manevrası", "Renkli Doppler ultrason"],
    },
    h1: "Varikosel dereceleri ve damar çapı",
    lead: "Varikosel muayenede 1, 2 ve 3. derece olarak sınıflandırılır; yalnızca ultrasonla görülen genişlemeye subklinik varikosel denir. Ultrason raporlarında görülen 4. ve 5. derece ise genellikle beş dereceli Sarteschi ultrason sınıflamasına aittir. Avrupa ve Amerikan üroloji kılavuzlarında ameliyat için bir milimetre sınırı yoktur: Karar muayene bulgusuna, sperm değerlerine, ağrıya ve gençlerde testis büyümesine göre verilir.",
    summary:
      "1-3. derece ve subklinik varikosel, ultrason raporundaki 4. ve 5. derece, kaç mm varikosel sayılır, reflü nedir?",
    sources: ["eauSrh", "aua", "esurUs", "pauroso2011", "parkPain2021"],
    related: ["varikosel-tanisi", "varikosel-ameliyati", "varikosel-ve-kisirlik"],
    blocks: [
      { type: "h2", text: "Muayeneye göre dereceler" },
      {
        type: "p",
        text: "Doktor skrotumu hasta ayaktayken, sıcak bir odada elle inceler ve hastadan ıkınmasını ister (Valsalva manevrası). Avrupa Üroloji Derneği (EAU) kılavuzunda da kullanılan ve 1970'te Dubin ile Amelar'ın tanımladığı sınıflama şöyledir:",
      },
      {
        type: "table",
        headers: ["Derece", "Muayene bulgusu"],
        rows: [
          ["Subklinik", "Elle hissedilmez ve görülmez; yalnızca Doppler ultrasonla saptanır."],
          ["1. derece", "Yalnızca ıkınırken elle hissedilir."],
          ["2. derece", "Ikınmadan da elle hissedilir ama dışarıdan görülmez."],
          ["3. derece", "Skrotum cildinden dışarıdan görülür ve elle hissedilir."],
        ],
      },
      {
        type: "p",
        text: "1, 2 ve 3. derece varikoseller muayeneyle saptandığı için klinik varikosel olarak adlandırılır. Bu öznel bir değerlendirmedir ve sonucu muayene eden hekimin deneyimine bağlıdır.",
      },
      { type: "h2", text: "Derece neyi gösterir?" },
      {
        type: "p",
        text: "Derece varikoselin büyüklüğünü anlatır. Avrupa Üroloji Derneği'ne göre derece ve yaş arttıkça sperm değerleri daha kötü olma eğilimindedir; tedaviden sonraki düzelme de yüksek derecelerde daha belirgindir.",
      },
      {
        type: "p",
        text: "Ağrıda durum farklıdır: 14 çalışmayı birleştiren bir meta-analizde ameliyattan sonra ağrının geçme oranı 1, 2 ve 3. derece varikoseller arasında farklı bulunmamıştır. Ayrıntılar: [varikosel ağrısı](/varikosel-agrisi).",
      },
      {
        type: "p",
        text: "Yalnızca ultrasonla görülen (subklinik) varikoselde Avrupa ve Amerikan üroloji kılavuzları kısırlık amacıyla tedavi önermez. Avrupa Ürogenital Radyoloji Derneği'nin (ESUR) çalışma grubu, subklinik varikoselin ameliyat olmamış ergenlerde ve sperm değerleri ile testis hacmi normal olan genç erkeklerde ultrasonla izlenmesini önerir.",
      },
      { type: "h2", text: "Ultrason raporunda 4. ve 5. derece ne demek?" },
      {
        type: "p",
        text: "Muayene sınıflamasında 4. derece yoktur. Raporunuzda 4. ya da 5. derece yazıyorsa bu genellikle radyoloğun kullandığı beş dereceli Sarteschi ultrason sınıflamasıdır. Bu sınıflama damarların ayakta ve yatarken genişleyip genişlemediğine, testise göre nereye kadar uzandığına, reflünün özelliklerine ve testis büyüklüğüne bakar:",
      },
      {
        type: "table",
        headers: ["Ultrason derecesi", "Ultrason bulgusu"],
        rows: [
          [
            "1. derece",
            "Kasık kanalındaki damarlarda yalnızca ıkınırken reflü görülür; skrotumda genişlemiş damar görülmez.",
          ],
          [
            "2. derece",
            "Testisin arkasında, üst ucuna kadar uzanan küçük genişlemiş damarlar vardır. Yalnızca ıkınırken damarlar genişler ve testisin üst kısmında reflü görülür.",
          ],
          [
            "3. derece",
            "Ayakta, testisin alt ucuna kadar uzanan genişlemiş damarlar görülür; sırtüstü yatınca genişleme görülmez. Reflü yalnızca ıkınırken vardır.",
          ],
          [
            "4. derece",
            "Damarlar sırtüstü yatarken de geniştir; genişleme ayakta ve ıkınırken artar. Bu evrede testiste küçülme sık görülür.",
          ],
          [
            "5. derece",
            "Damarlar yüzüstü ve sırtüstü yatarken de belirgin şekilde geniştir. Reflü dinlenirken de vardır ve ıkınmakla artmaz.",
          ],
        ],
      },
      {
        type: "p",
        text: "Tablo, Sarteschi sınıflamasını aktaran 2011 tarihli bir ultrason çalışmasından özetlenmiştir. Bu sınıflamanın dört dereceli sadeleştirilmiş bir sürümü ve yalnızca reflüye bakan başka sınıflamalar da vardır. Raporunuzdaki derecenin hangi sınıflamaya göre verildiğini doktorunuza sorabilirsiniz.",
      },
      {
        type: "p",
        text: "ESUR çalışma grubu, Sarteschi sınıflamasının günlük pratikte yararlı olabileceğini belirtir. Aynı grubun 2020 tarihli değerlendirmesine göre ise evrensel olarak kabul görmüş bir ultrason sınıflaması yoktur ve bugüne kadarki bütün derecelendirme sistemleri, varikoselin sperm üretimini ne kadar etkileyeceğini ve tedaviden sonra ne kadar düzelme olacağını öngörmekte zayıf kalır.",
      },
      {
        type: "p",
        text: "Ultrason dereceleri muayene dereceleriyle aynı şey değildir; iki sınıflama farklı ölçütlere dayanır. Tedavi kılavuzları ise varikoselin muayeneyle hissedilip hissedilmediğine ve sperm değerlerine bakar.",
      },
      { type: "h2", text: "Kaç mm varikosel sayılır?" },
      {
        type: "p",
        text: "Doppler ultrasonda genişlemiş damarların çapı milimetre olarak ölçülür. Ölçüm hastanın pozisyonuna, ıkınıp ıkınmadığına ve ölçülen yere göre değişir; bu yüzden raporda bunların da yazılması önerilir. ESUR çalışma grubu ölçümün ayakta ve ıkınırken, yeri ne olursa olsun en geniş damarda yapılmasını önerir. Bu şekilde ölçülen en geniş damarın 3 mm ya da daha geniş olması varikosel tanısı için yeterli kabul edilebilir.",
      },
      {
        type: "p",
        text: "Bu eşik kesin bir sınır değildir; çalışmalarda önerilen değerler 2,45 ile 3,8 mm arasında değişir. Bir çalışmada damar çapı 3-4 mm olan hastaların yarısında, 5-6 mm olanların ise hepsinde varikosel muayeneyle de hissedilmiştir.",
      },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği'ne göre ayakta ve ıkınırken ölçülen en geniş damarın 3 mm'den geniş olması, 2 saniyeden uzun süren reflüyle birlikte, klinik olarak anlamlı varikoselle ilişkilidir.",
      },
      { type: "h2", text: "Kaç mm olursa ameliyat gerekir?" },
      {
        type: "p",
        text: "Avrupa ve Amerikan üroloji kılavuzlarında ameliyat kararı için bir milimetre sınırı yoktur. Ölçüm tanıya yardım eder; tedavi kararını ise şunlar belirler:",
      },
      {
        type: "ul",
        items: [
          "Varikoselin muayeneyle hissedilip hissedilmediği: Amerikan Üroloji Derneği (AUA), yalnızca görüntülemeyle saptanan ve elle hissedilmeyen varikosel için ameliyat önermez.",
          "Sperm değerleri ve çocuk isteği: Tedavi, muayeneyle hissedilen varikoseli olan, sperm değerleri bozuk olan ve çocuk sahibi olmaya çalışan erkeklerde düşünülür. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
          "Ağrı: Geçmeyen ve günlük yaşamı etkileyen ağrı da tedavi nedenidir. Ayrıntılar: [varikosel ağrısı](/varikosel-agrisi).",
          "Gençlerde testis büyümesi: Avrupa Üroloji Derneği'ne göre varikosel tarafındaki testisin altı ay arayla yapılan iki kontrolde de belirgin şekilde küçük kalması (2 mL'den ya da yüzde 20'den fazla fark). Ayrıntılar: [ergenlerde varikosel](/ergenlerde-varikosel).",
        ],
      },
      {
        type: "p",
        text: "Ameliyat yöntemleri, süreleri ve riskleri için [varikosel ameliyatı](/varikosel-ameliyati) sayfasına bakın.",
      },
      { type: "h3", text: "1. derece varikosel ameliyat gerektirir mi?" },
      {
        type: "p",
        text: "Derece tek başına ameliyat nedeni değildir. 1. derece varikosel de muayeneyle hissedildiği için klinik varikosel sayılır; sperm değerleri bozuksa ve çocuk isteği varsa tedavi düşünülebilir. Şikayet yoksa ve sperm değerleri normalse genellikle izlem yeterlidir.",
      },
      { type: "h3", text: "3. derece varikosel tehlikeli mi?" },
      {
        type: "p",
        text: "Büyük olması tek başına tehlikeli olduğu anlamına gelmez. Ancak yüksek derecelerde sperm değerleri daha kötü olma eğiliminde olduğu için, özellikle çocuk isteği varsa sperm analizi önem kazanır. Kararı yine muayene, sperm değerleri ve şikayetler belirler.",
      },
      {
        type: "warn",
        text: "Damar çapından daha önemli bazı işaretler vardır: Yalnızca sağ tarafta görülen, yakın zamanda ortaya çıkan, büyük olan ya da sırtüstü yatınca kaybolmayan varikoselde karın ve böbreklerin de ultrasonla incelenmesi gerekebilir. Böyle bir durumda gecikmeden doktora başvurun.",
      },
      { type: "h2", text: "Reflü ne demek?" },
      {
        type: "p",
        text: "Reflü, kanın toplardamarlarda geriye, testise doğru akmasıdır. Renkli Doppler ultrasonda görülür, süresi spektral Doppler ile saniye olarak ölçülür. ESUR çalışma grubuna göre reflünün gösterilmesi ve değerlendirilmesi Doppler incelemesinin en önemli parçasıdır; ayakta ve ıkınırken 2 saniyeden uzun süren reflü anormal kabul edilir.",
      },
      {
        type: "p",
        text: "Raporda reflünün hızı da yer alabilir. ESUR'a göre bu ölçüm isteğe bağlıdır ve ameliyat kararında kullanılması için yeterli veri yoktur. Bazı raporlarda reflü ayrıca derecelendirilir (örneğin ıkınma bitmeden sona eren, ıkınma boyunca süren ya da dinlenirken de görülen reflü); bu dereceler de muayene dereceleriyle aynı şey değildir.",
      },
      { type: "h2", text: "Doppler ultrason nasıl yapılır?" },
      {
        type: "p",
        text: "Ses dalgalarıyla çalışan, ağrısız ve radyasyon içermeyen bir incelemedir. ESUR'un önerdiği standart incelemede iki taraf da hem sırtüstü yatarken hem ayakta, normal nefes alırken ve ıkınırken incelenir. Sol tarafta varikoseli olanlarda iki taraflı inceleme, sağ taraftaki subklinik varikoseli de sıklıkla ortaya çıkarır.",
      },
      {
        type: "p",
        text: "Testis hacmi de ölçülür, çünkü testisin işleviyle ilişkilidir. Hacim testisin üç boyutundan hesaplanır; ESUR bunun için Lambert formülünü (uzunluk × genişlik × yükseklik × 0,71) önerir.",
      },
      {
        type: "p",
        text: "Ultrasona ne zaman gerek olduğu konusunda farklı yaklaşımlar vardır: Avrupa'da muayeneyle düşünülen varikoselin ultrasonla doğrulanması önerilir, ABD ve Asya'da ise rutin görüntüleme önerilmez. Avrupa Üroloji Derneği'ne göre tanı muayeneyle konur; muayene net değilse ya da tedaviden sonra sperm değerleri düzelmezse Doppler ultrason yapılır.",
      },
      { type: "h2", text: "Ultrason raporunda neler yazar?" },
      {
        type: "p",
        text: "ESUR çalışma grubu raporda şu bilgilerin yer almasını önerir:",
      },
      {
        type: "ul",
        items: [
          "Testis hacimleri ve testis dokusunun görünümü",
          "Varikosel dışında saptanan başka bulgular",
          "Genişlemiş damarların varlığı ve testise göre yeri (kasık kanalı, testisin üstü, testisin çevresi ya da içi)",
          "Ayakta ve ıkınırken ölçülen en geniş damarın çapı",
          "Pozisyona ve ıkınmaya göre akımdaki değişiklikler ve reflünün süresi",
        ],
      },
      {
        type: "p",
        text: "Raporun yorumu ve tedavi kararı için sonucu muayene bulgusu ve sperm analiziyle birlikte değerlendiren bir üroloji uzmanına başvurun.",
      },
    ],
  },
  {
    slug: "varikosel-tedavisi",
    navTitle: "Tedavi",
    title: "Varikosel Tedavisi: Nasıl Geçer, Ameliyat Şart mı?",
    description:
      "Her varikosel tedavi gerektirmez. Kimlere önerilir, mikrocerrahi, laparoskopi ve embolizasyon nasıl farklıdır, riskleri nelerdir?",
    published: "2026-11-07",
    updated: "2026-11-07",
    condition: {
      possibleTreatment: [
        "Mikrocerrahi varikoselektomi",
        "Laparoskopik varikoselektomi",
        "Perkütan embolizasyon",
      ],
    },
    h1: "Varikosel tedavisi",
    lead: "Her varikosel tedavi gerektirmez. Şikayeti olmayan, sperm değerleri normal olan ve testis büyüklüğü korunan erkeklerde genellikle izlem yeterlidir.",
    summary:
      "Kimlere tedavi gerekir? Mikrocerrahi, laparoskopi ve embolizasyonun karşılaştırması.",
    sources: ["eauSrh", "aua", "medlineplus"],
    related: [
      "varikosel-ameliyati",
      "varikosel-ameliyati-sonrasi",
      "varikosel-ve-kisirlik",
    ],
    blocks: [
      { type: "h2", text: "Tedavi ne zaman düşünülür?" },
      {
        type: "ul",
        items: [
          "Muayeneyle hissedilen varikoseli olan, sperm değerleri bozuk olan ve çocuk sahibi olmaya çalışan erkeklerde",
          "Geçmeyen ve günlük yaşamı etkileyen [ağrıda](/varikosel-agrisi)",
          "Ergenlerde, varikosel tarafındaki testisin belirgin şekilde küçük kalmasında",
        ],
      },
      {
        type: "p",
        text: "Tedavi kararı kişiye özeldir ve bir üroloji uzmanıyla birlikte verilir.",
      },
      { type: "h2", text: "Ameliyatsız yaklaşım" },
      {
        type: "p",
        text: "Hafif ağrısı olanlarda önce destekleyici yöntemler denenir: dar kesimli destekleyici iç çamaşırı ya da suspansuar, doktorun önerdiği ağrı kesiciler ve uzun süre ayakta kalmaya ara vermek. Bu yöntemler şikayetleri hafifletir ama genişlemiş damarları düzeltmez. Varikoseli ortadan kaldıran bir ilaç ya da krem yoktur.",
      },
      { type: "h2", text: "Mikrocerrahi varikoselektomi" },
      {
        type: "p",
        text: "Kasık bölgesinden ya da kasığın hemen altından yapılan küçük bir kesiyle, ameliyat mikroskobu altında genişlemiş toplardamarlar bağlanır. Mikroskop, testis atardamarının ve lenf damarlarının korunmasına yardımcı olur. Tekrarlama ve hidrosel oranları düşük olduğu için sık tercih edilen yöntemlerden biridir. Genellikle günübirlik yapılır. Yöntemlerin süreleri, tekrarlama ve yan etki oranları için [varikosel ameliyatı](/varikosel-ameliyati) sayfasına bakın.",
      },
      { type: "h2", text: "Laparoskopik varikoselektomi" },
      {
        type: "p",
        text: "Karın duvarındaki küçük deliklerden kamera ile girilerek damarlar karın içinde bağlanır. Genel anestezi gerektirir. İki taraflı varikoselde pratik bir seçenek olabilir.",
      },
      { type: "h2", text: "Perkütan embolizasyon" },
      {
        type: "p",
        text: "Girişimsel radyolog tarafından yapılır. Kasıktaki ya da boyundaki bir toplardamardan ince bir kateterle girilir. Röntgen eşliğinde genişlemiş damar küçük bir spiral (koil) ya da tıkayıcı bir madde ile kapatılır. Kesi gerektirmez ve iyileşme hızlıdır. Röntgen ışını kullanılır ve damar yapısı nedeniyle her hastaya uygulanamayabilir.",
      },
      { type: "h2", text: "Yöntemlerin karşılaştırması" },
      {
        type: "table",
        headers: ["Yöntem", "Kim yapar?", "Anestezi", "Öne çıkan özellik"],
        rows: [
          [
            "Mikrocerrahi",
            "Üroloji uzmanı",
            "Genel ya da bölgesel",
            "Düşük tekrarlama ve hidrosel oranı",
          ],
          [
            "Laparoskopik",
            "Üroloji uzmanı",
            "Genel",
            "İki taraflı varikoselde pratik",
          ],
          [
            "Embolizasyon",
            "Girişimsel radyolog",
            "Lokal, gerekirse sedasyon",
            "Kesi yok, hızlı dönüş",
          ],
        ],
      },
      { type: "h2", text: "Olası riskler" },
      {
        type: "ul",
        items: [
          "Varikoselin tekrarlaması (nüks)",
          "Testis çevresinde sıvı birikmesi (hidrosel)",
          "Enfeksiyon, kanama ya da morarma",
          "Nadiren testis atardamarının zarar görmesi ve testiste küçülme",
        ],
      },
      {
        type: "p",
        text: "Risklerin sıklığı yönteme ve uygulayan ekibin deneyimine göre değişir.",
      },
      { type: "h2", text: "Tedaviden ne beklenmeli?" },
      {
        type: "p",
        text: "Ağrı nedeniyle yapılan tedavide hastaların çoğunda şikayetler azalır, ancak herkesin ağrısı tamamen geçmeyebilir. Kısırlık nedeniyle yapılan tedavide düzelme hemen görülmez. Sperm üretimi yaklaşık üç ay sürdüğü için kontrol sperm analizi genellikle 3 ile 6 ay sonra yapılır.",
      },
    ],
  },
  {
    slug: "varikosel-ameliyati",
    navTitle: "Varikosel ameliyatı",
    title: "Varikosel Ameliyatı: Nasıl Yapılır, Süresi ve Riskleri",
    description:
      "Varikosel ameliyatı nasıl yapılır, kaç saat sürer, riskli mi? Mikrocerrahi, laparoskopi, açık ameliyat ve embolizasyonun tekrarlama ve yan etki oranları.",
    published: "2026-12-17",
    updated: "2026-12-17",
    condition: {
      possibleTreatment: [
        "Mikrocerrahi varikoselektomi",
        "Laparoskopik varikoselektomi",
        "Açık varikoselektomi",
        "Perkütan embolizasyon",
      ],
    },
    h1: "Varikosel ameliyatı",
    lead: "Varikosel ameliyatı (varikoselektomi), genişlemiş testis toplardamarlarının bağlanarak ya da klipslenerek kapatılmasıdır. Çoğunlukla günübirlik yapılır. Avrupa Üroloji Derneği kılavuzuna göre en düşük tekrarlama ve yan etki oranları, ameliyat mikroskobuyla yapılan mikrocerrahide görülür.",
    summary:
      "Kimlere yapılır, yöntemler, kaç saat sürer, tekrarlama ve yan etki oranları, ameliyattan önce sorulacaklar.",
    sources: [
      "eauSrh",
      "aua",
      "nice",
      "bausOpen",
      "cuhLap",
      "cuhEmbo",
      "clevelandVx",
      "alKandari2007",
      "alKandari2018",
    ],
    related: ["varikosel-ameliyati-sonrasi", "varikosel-tedavisi", "varikosel-ve-kisirlik"],
    blocks: [
      { type: "h2", text: "Kimlere ameliyat önerilir?" },
      {
        type: "p",
        text: "Varikoseli olan herkesin ameliyat olması gerekmez. Avrupa (EAU) ve Amerikan (AUA/ASRM) üroloji kılavuzlarına ve İngiltere'nin ulusal kılavuzu NICE'a göre tedavi genel olarak şu durumlarda gündeme gelir:",
      },
      {
        type: "ul",
        items: [
          "Muayeneyle hissedilen bir varikoseli olan, sperm değerleri bozuk olan ve çocuk sahibi olmaya çalışan erkekler. Kadın partnerin yaşı ve doğurganlığı da karara katılır.",
          "Ergenlerde (Avrupa Üroloji Derneği'ne göre): varikosel tarafındaki testisin altı ay arayla yapılan iki kontrolde de belirgin şekilde küçük kalması (2 mL'den ya da yüzde 20'den fazla fark).",
        ],
      },
      {
        type: "p",
        text: "Geçmeyen ve günlük yaşamı etkileyen ağrı da tedavi nedenidir. Avrupa Üroloji Derneği'nin aktardığı çalışmalarda ağrı, ameliyattan sonra hastaların yüzde 48 ile 90'ında geçmiştir.",
      },
      {
        type: "p",
        text: "Yalnızca ultrasonla görülen (subklinik) varikoselde ve sperm değerleri normal olan erkeklerde kısırlık amacıyla ameliyat önerilmez. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik), [ergenlerde varikosel](/ergenlerde-varikosel).",
      },
      { type: "h2", text: "Ameliyatta ne yapılır?" },
      {
        type: "p",
        text: "Amaç, testisten kanı geri taşıyan genişlemiş toplardamarları bağlamak ya da klipslemek, testisi besleyen atardamarı ve lenf damarlarını korumaktır. Kapatılan damarlardaki kan, skrotumdaki diğer sağlıklı toplardamarlara yönelir.",
      },
      { type: "h2", text: "Ameliyat yöntemleri" },
      { type: "h3", text: "Mikrocerrahi varikoselektomi" },
      {
        type: "p",
        text: "Kasıkta ya da kasığın hemen altında açılan küçük bir kesiden, ameliyat mikroskobu altında yapılır. Mikroskop, çok sayıda küçük toplardamarın tek tek bağlanmasını ve atardamarın korunmasını kolaylaştırır; bazı cerrahlar atardamarı bulmak için ameliyat sırasında Doppler ultrason da kullanır. 100 hastalık bir seride her sperm kordonunda ortalama 14 toplardamar bulunmuştur.",
      },
      { type: "h3", text: "Laparoskopik varikoselektomi" },
      {
        type: "p",
        text: "Karın duvarındaki birkaç küçük delikten kamerayla girilir ve toplardamarlar karın içinde klipslenir ya da bağlanır. Genel anestezi gerekir. Ameliyattan sonra omuz ucunda geçici ağrı ve karında şişkinlik sık görülür.",
      },
      { type: "h3", text: "Açık ameliyat" },
      {
        type: "p",
        text: "Mikroskop kullanmadan kasıktan ya da karın içinde daha yukarıdan (retroperitoneal, yüksek bağlama) yapılır. Avrupa Üroloji Derneği'ne göre bu yöntemlerde tekrarlama ve hidrosel oranları mikrocerrahiden yüksektir; yine de geçerli seçenekler olarak kabul edilir.",
      },
      { type: "h3", text: "Robot yardımlı ameliyat" },
      {
        type: "p",
        text: "Robot yardımlı ameliyatın sonuçlarının mikrocerrahiye benzer olduğu bildirilmiştir; Avrupa Üroloji Derneği daha geniş çalışmalara ihtiyaç olduğunu belirtir.",
      },
      { type: "h3", text: "Embolizasyon: ameliyatsız seçenek" },
      {
        type: "p",
        text: "Girişimsel radyolog, çoğunlukla kasıktaki (bazen boyun ya da koldaki) bir toplardamardan ince bir kateterle girer ve röntgen eşliğinde genişlemiş damarı küçük metal spirallerle (koil) tıkar. Lokal anestezi yeterlidir, kesi gerekmez. Damar yapısı nedeniyle her hastada kateter doğru yere ilerletilemeyebilir: Avrupa Üroloji Derneği'nin derlediği çalışmalarda işlemin teknik olarak tamamlanamadığı hasta oranı yüzde 7 ile 27 arasındadır.",
      },
      { type: "h2", text: "Hangi anestezi kullanılır?" },
      {
        type: "ul",
        items: [
          "Mikrocerrahi ve kasıktan açık ameliyat: genellikle genel anestezi; spinal (belden) anestezi de bir seçenektir.",
          "Laparoskopi: genel anestezi.",
          "Embolizasyon: giriş yerine lokal anestezi; hasta işlem boyunca uyanıktır.",
        ],
      },
      { type: "h2", text: "Varikosel ameliyatı kaç saat sürer?" },
      {
        type: "p",
        text: "Cleveland Clinic'in verdiği genel süreler şöyledir: mikrocerrahi bir ila üç saat, açık ameliyat en az bir saat, laparoskopi 30-40 dakika. Embolizasyon genellikle yaklaşık bir saat sürer; hazırlık ve gözlemle birlikte hastanede toplam üç-dört saat geçer. Mikrocerrahide çok sayıda küçük damar tek tek bağlanır; üç yöntemi karşılaştıran randomize bir çalışmada da en uzun ameliyat süresi bu grupta ölçülmüştür.",
      },
      {
        type: "p",
        text: "Çoğu hasta ameliyattan birkaç saat sonra eve döner. Laparoskopiden sonra bir gün hastanede kalınabilir; Cambridge Üniversite Hastaneleri'nde ortalama kalış bir gündür.",
      },
      { type: "h2", text: "Yöntemlerin karşılaştırması" },
      {
        type: "table",
        headers: ["Yöntem", "Tekrarlama ya da kalıcılık", "Hidrosel", "Öne çıkan diğer riskler"],
        rows: [
          [
            "Mikrocerrahi (kasık ya da kasık altı)",
            "%0,4",
            "%0,44",
            "Skrotumda kan toplanması (hematom)",
          ],
          [
            "Laparoskopi",
            "%3-6",
            "%7-43",
            "Testis atardamarının zarar görmesine bağlı testiste küçülme, kanama, yara enfeksiyonu; nadiren bağırsak, damar ya da sinir yaralanması",
          ],
          [
            "Açık, kasıktan",
            "%2,6-13",
            "%7,3",
            "Testiste küçülme, testis ve epididim iltihabı, yara sorunları, sinir hasarı",
          ],
          [
            "Açık, yüksek bağlama (retroperitoneal)",
            "%15-29",
            "%5-10",
            "Testiste küçülme, skrotumda ödem",
          ],
        ],
      },
      {
        type: "p",
        text: "Tablodaki oranlar, Avrupa Üroloji Derneği kılavuzunun farklı çalışmalardan derlediği değerlerdir. Yöntemleri doğrudan karşılaştıran büyük randomize çalışma yoktur.",
      },
      {
        type: "p",
        text: "Embolizasyonda tekrarlama ya da kalıcılık yüzde 3-11 olarak bildirilmiştir. Bir meta-analizde tekrarlama ameliyatla benzer bulunmuş; hidrosel ameliyattan daha az, testis ve epididim iltihabı ise daha sık görülmüştür.",
      },
      {
        type: "p",
        text: "Hastalar için hazırlanan İngiliz Üroloji Cerrahları Derneği (BAUS) broşürü, mikrocerrahide varikoselin geçmeme riskini daha temkinli olarak 10'da 1 ile 50'de 1 arasında verir. Sonuçlar ekipten ekibe değiştiği için cerrahınıza kendi tekrarlama ve hidrosel oranlarını sorabilirsiniz.",
      },
      {
        type: "p",
        text: "120 hastayı üç yönteme rastgele dağıtan bir çalışmada hidrosel mikrocerrahi grubunda hiç görülmemiş; açık ameliyatta 52 varikoselin 7'sinde (yüzde 13), laparoskopide 50 varikoselin 10'unda (yüzde 20) gelişmiştir. Bir yıl içindeki gebelik oranları mikrocerrahide yüzde 40, açık ameliyatta yüzde 28, laparoskopide yüzde 30 bulunmuş; bu fark istatistiksel olarak anlamlı değildir.",
      },
      { type: "h2", text: "Varikosel ameliyatı riskli mi?" },
      {
        type: "p",
        text: "Ameliyat genellikle güvenlidir ve ciddi sorunlar seyrektir. BAUS'un kasıktan yapılan (çoğu zaman mikroskopla) ameliyat için verdiği sıklıklar şöyledir:",
      },
      {
        type: "ul",
        items: [
          "Sık (2 ile 10 hastadan birinde): birkaç gün süren skrotum şişliği, yaradan birkaç gün sonra berrak sarı sıvı sızması, varikoselin dış görünüşünün başta pek değişmemesi. Şikayetler ise genellikle geçer.",
          "Yaklaşık 10 hastadan birinde: ameliyattan birkaç gün sonra başlayan ve birkaç hafta sürebilen ağrı. Nedeni, bağlanan damarlardaki pıhtı ve hafif iltihaplanmadır.",
          "Ara sıra (10 ile 50 hastadan birinde): varikoselin geçmemesi, testis çevresinde cerrahi olarak boşaltılması gereken kan toplanması.",
          "Seyrek (50 ile 250 hastadan birinde): testisin kan akımı etkilenirse testiste hasar ya da küçülme, aylar sonra testis çevresinde sıvı birikmesi (hidrosel), anesteziye ya da kalp ve damar sistemine bağlı ciddi sorunlar.",
        ],
      },
      {
        type: "p",
        text: "Laparoskopide omuz ucunda geçici ağrı ve karında şişkinlik sık görülür; nadiren karın içindeki organların ya da damarların yaralanması gibi riskler vardır. Embolizasyonda giriş yerinde morarma, kontrast maddeye tepki, çok nadiren damar hasarı ya da koilin yerinden oynaması görülebilir; işlem az miktarda röntgen ışını içerir.",
      },
      { type: "h2", text: "Lazerle varikosel ameliyatı olur mu?" },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği kılavuzunun varikosel tedavileri tablosunda \"lazer\" adıyla ayrı bir yöntem yer almaz. Tabloda mikrocerrahi, açık ameliyat, laparoskopi ve damar içinden tıkama (embolizasyon ya da skleroterapi) sayılır. Size \"lazer\" ya da \"kesisiz\" diye bir yöntem önerilirse, bunun hangi teknik olduğunu ve tekrarlama ile yan etki oranlarını sorun.",
      },
      { type: "h2", text: "Ameliyattan sonra çocuk olur mu?" },
      {
        type: "p",
        text: "Uygun hastalarda tedavi sperm değerlerini ve doğal yolla gebelik şansını artırabilir, ama sonuç garanti değildir. Avrupa Üroloji Derneği'nin aktardığı 2021 tarihli Cochrane derlemesine (5.384 katılımcı) göre tedavi, tedavi etmemeye ya da geciktirmeye kıyasla gebelik oranını artırabilir.",
      },
      {
        type: "p",
        text: "AUA/ASRM kılavuzunun aktardığı bir meta-analizde tedavi edilmeyen erkeklerde gebelik oranı yüzde 17 kabul edilmiş, kasık altından yapılan mikrocerrahiyle bu oran yüzde 42 (güven aralığı yüzde 26-61) olarak hesaplanmıştır.",
      },
      {
        type: "p",
        text: "Düzelme zaman alır: ilk kontrol sperm analizi genellikle üç ay sonra yapılır, doğal gebelik çoğunlukla ameliyattan 6-12 ay sonra gerçekleşir. Ameliyat, tüp bebek gibi tedavileri en az altı ay geciktirdiği için kadın partnerin yaşı karar verirken önemlidir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
      },
      { type: "h2", text: "Ameliyattan önce sorulabilecek sorular" },
      {
        type: "ul",
        items: [
          "Hangi yöntemi öneriyorsunuz, neden? Mikroskop kullanılacak mı?",
          "Bu yöntemle kendi tekrarlama ve hidrosel oranlarınız nedir?",
          "Hangi anestezi uygulanacak, aynı gün eve dönebilecek miyim?",
          "İşe, spora ve cinsel ilişkiye ne zaman dönebilirim?",
          "Ameliyat çocuk sahibi olmak için yapılıyorsa kontrol sperm analizi ne zaman yapılacak? Eşimin yaşı ve durumu kararı nasıl etkiliyor?",
          "Benim için embolizasyon uygun bir seçenek mi?",
        ],
      },
      { type: "h2", text: "Ameliyattan sonra" },
      {
        type: "p",
        text: "İlk günler, işe, spora ve cinsel ilişkiye dönüş, damarların ne zaman küçüldüğü ve kontroller için [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi) sayfasına bakın.",
      },
    ],
  },
  {
    slug: "varikosel-ameliyati-sonrasi",
    navTitle: "Ameliyat sonrası",
    title: "Varikosel Ameliyatı Sonrası: İyileşme, Spor ve Kontroller",
    description:
      "Varikosel ameliyatı sonrası ilk günler, işe, spora ve cinsel ilişkiye dönüş, damarların ne zaman küçüldüğü ve kontrol sperm analizinin zamanı.",
    published: "2026-11-07",
    updated: "2026-12-17",
    h1: "Varikosel ameliyatı sonrası iyileşme",
    lead: "Varikosel ameliyatı ve embolizasyon çoğunlukla günübirlik yapılır, iyileşme genellikle hızlıdır. Aşağıdakiler İngiliz ve Amerikan hasta bilgilendirme metinlerinden derlenmiş genel bilgilerdir. Ameliyatı yapan ekibin size özel önerileri her zaman önceliklidir.",
    summary:
      "İyileşme takvimi, işe, spora ve cinsel ilişkiye dönüş, damarlar ne zaman küçülür, kontrol sperm analizi.",
    sources: ["bausOpen", "clevelandVx", "cuhLap", "rbhEmbo", "taysideEmbo", "eauSrh"],
    related: ["varikosel-ameliyati", "varikosel-ve-kisirlik", "sik-sorulan-sorular"],
    blocks: [
      { type: "h2", text: "İyileşme takvimi" },
      {
        type: "table",
        headers: ["Zaman", "Ameliyat (mikrocerrahi, açık, laparoskopi)", "Embolizasyon"],
        rows: [
          [
            "Aynı gün",
            "Çoğu hasta birkaç saat içinde eve döner; laparoskopiden sonra bir gün kalınabilir.",
            "Yaklaşık bir saatlik işlem ve kısa bir gözlemden sonra eve dönülür.",
          ],
          [
            "İlk 1-3 gün",
            "Kasıkta ve skrotumda şişlik ve morarma olur; buz ve destekleyici iç çamaşırı rahatlatır.",
            "Giriş yerindeki ağrı ve morarma 24-48 saatte azalır; ilk 24 saat yük kaldırılmaz.",
          ],
          [
            "İlk hafta",
            "Masa başı işe çoğu kişi birkaç gün içinde döner. En az bir hafta cinsel ilişki ve mastürbasyondan kaçınılır.",
            "Günlük işlerin çoğuna 24 saat içinde dönülür. Bir hafta ağır kaldırma ve yoğun spor yapılmaz.",
          ],
          [
            "2-3. hafta",
            "Ağır kaldırma ve yoğun spordan kaçınılır.",
            "Kapatılan damardaki iltihaba bağlı kasık ya da skrotum ağrısı çoğunlukla iki hafta içinde geçer.",
          ],
          [
            "1-2. ay",
            "Morarma 3-4 haftada geçer; şişlik ve hassasiyet 6-8 haftaya kadar sürebilir.",
            "Kontrol ultrasonu 4-8 hafta sonra yapılabilir.",
          ],
          [
            "3. ay ve sonrası",
            "Kısırlık için yapıldıysa ilk kontrol sperm analizi yapılır; doğal gebelik çoğunlukla 6-12 ay içinde olur.",
            "Varikoselde belirgin bir farkın görülmesi birkaç ay sürebilir.",
          ],
        ],
      },
      {
        type: "p",
        text: "Süreler hastaneden hastaneye değişir. Tablo; İngiliz Üroloji Cerrahları Derneği (BAUS), İngiltere'deki NHS hastaneleri ve Cleveland Clinic'in hasta bilgilendirmelerinin özetidir.",
      },
      { type: "h2", text: "İlk günler" },
      {
        type: "ul",
        items: [
          "Kasıkta ve skrotumda birkaç gün süren şişlik ve morarma beklenen bir durumdur.",
          "Buzu bir beze sarıp seferde 10 dakikaya kadar uygulayabilir, gün içinde tekrarlayabilirsiniz. Buzu doğrudan cilde koymayın.",
          "Destekleyici iç çamaşırı, suspansuar ya da dar bir bisiklet taytı rahatlık sağlar.",
          "Ağrı için parasetamol ya da ibuprofen gibi basit ağrı kesiciler çoğu zaman yeterlidir; doktorunuzun önerisine uyun.",
          "Kendiliğinden eriyen dikişler genellikle 2-3 haftada kaybolur, alınmaları gerekmez. Banyo ve pansuman için ameliyatı yapan ekibin talimatlarına uyun.",
          "Embolizasyondan sonra giriş yerini 24-48 saat kuru tutun; sonrasında normal şekilde yıkanabilirsiniz.",
        ],
      },
      { type: "h2", text: "İşe dönüş" },
      {
        type: "p",
        text: "Masa başı çalışanların çoğu birkaç gün içinde işe döner. İşiniz ağır kaldırma ya da yoğun fiziksel çaba gerektiriyorsa daha uzun beklemeniz gerekebilir; dönüş zamanını ekibinizle konuşun. Embolizasyondan sonra günlük işlerin çoğuna 24 saat içinde dönülebilir.",
      },
      { type: "h2", text: "Spor ve ağır kaldırma" },
      {
        type: "p",
        text: "BAUS, ameliyattan sonraki ilk iki-üç hafta ağır kaldırma ve yoğun spordan kaçınmayı önerir. Cleveland Clinic en az iki hafta boyunca yaklaşık 4,5 kilogramdan ağır yük kaldırmamayı önerir. Laparoskopiden sonra tam iyileşme 10-14 gün sürer; çoğu kişi iki-dört haftada normal etkinliklerine döner. Embolizasyondan sonra bir hafta ağır kaldırma ve yoğun spor önerilmez.",
      },
      { type: "h2", text: "Cinsel ilişki" },
      {
        type: "p",
        text: "Cleveland Clinic, dikişlerin iyileşmesi için en az bir hafta cinsel ilişki ve mastürbasyondan kaçınmayı önerir. Sizin için doğru zamanı ameliyatı yapan ekip belirler.",
      },
      { type: "h2", text: "Damarlar ne zaman kaybolur?" },
      {
        type: "p",
        text: "Hemen değil. BAUS'a göre skrotumdaki damarlar ameliyattan hemen sonra, içlerindeki kan pıhtılaştığı ve hafifçe iltihaplandığı için bir süre daha belirgin ve hassas olabilir. Zamanla küçülürler ama nadiren tamamen kaybolurlar. Şikayetlerin geçmesi için damarların tamamen kaybolması gerekmez.",
      },
      {
        type: "p",
        text: "Embolizasyondan sonra da varikoselde belirgin bir farkın görülmesi birkaç ay sürebilir; şişliğin hemen inmemesi beklenen bir durumdur.",
      },
      { type: "h2", text: "Hangi durumlarda doktorunuzu aramalısınız?" },
      {
        type: "ul",
        items: [
          "38 derece ve üzerinde ateş ya da titreme",
          "Yarada artan kızarıklık, sıcaklık, zonklama ya da renkli akıntı",
          "Gün geçtikçe artan şişlik, morarma ya da ağrı",
          "Bastırmaya rağmen durmayan kanama",
        ],
      },
      {
        type: "warn",
        text: "Embolizasyondan sonra göğüs ağrısı olursa beklemeden 112'yi arayın ya da acil servise başvurun. Çok nadir de olsa koil yerinden oynayabilir.",
      },
      { type: "h2", text: "Kontroller ve sperm analizi" },
      {
        type: "p",
        text: "Kısırlık nedeniyle tedavi olduysanız ilk kontrol sperm analizi genellikle üç ay sonra yapılır; sperm değerlerinde düzelmenin görülmesi en az bu kadar sürer. Avrupa Üroloji Derneği'ne göre düzelme ortalama iki sperm üretim döngüsü içinde ortaya çıkar, doğal gebelik çoğunlukla ameliyattan 6-12 ay sonra gerçekleşir.",
      },
      {
        type: "p",
        text: "Kontrol zamanı hastaneye göre değişir. Örneğin Cambridge Üniversite Hastaneleri laparoskopiden sonraki kontrolü 6-12 hafta içinde, Royal Berkshire embolizasyondan sonraki kontrol ultrasonunu 4-8 hafta içinde planlar.",
      },
      { type: "h2", text: "Varikosel tekrarlar mı?" },
      {
        type: "p",
        text: "Bazı hastalarda tekrarlayabilir. Oran yönteme göre değişir ve en düşük oranlar mikrocerrahide bildirilmiştir; rakamlar için [yöntemlerin karşılaştırması](/varikosel-ameliyati#yontemlerin-karsilastirmasi) bölümüne bakın. Ameliyattan sonra sperm değerleri düzelmezse kalan ya da tekrarlayan varikoseli görmek için Doppler ultrason yapılabilir. Tekrarlama durumunda embolizasyon ya da yeniden ameliyat seçenek olabilir.",
      },
    ],
  },
  {
    slug: "varikosel-ve-kisirlik",
    navTitle: "Varikosel ve kısırlık",
    title: "Varikosel Kısırlık Yapar mı? Sperm ve Gebeliğe Etkisi",
    description:
      "Varikosel her erkekte kısırlık yapmaz, ama sperm sayısını ve hareketini düşürebilir. Kılavuzlara göre kimlere tedavi önerilir, sonrası ne beklenir?",
    published: "2026-11-07",
    updated: "2026-11-07",
    condition: {
      possibleComplication: "Sperm değerlerinde bozulma ve erkek kısırlığı",
    },
    h1: "Varikosel ve kısırlık",
    lead: "Varikosel, erkek kaynaklı kısırlığın tedavi edilebilir nedenlerinden biridir. Ancak varikoseli olan her erkekte kısırlık görülmez.",
    summary:
      "Sperm üretimine etkisi, kılavuzlara göre kimlere tedavi önerilir, tedavi sonrası beklenti.",
    sources: ["eauSrh", "aua"],
    related: ["varikosel-ameliyati", "varikosel-tedavisi", "varikosel-ameliyati-sonrasi"],
    blocks: [
      { type: "h2", text: "Varikosel sperm üretimini nasıl etkiler?" },
      {
        type: "p",
        text: "Testislerin sağlıklı sperm üretmesi için vücuttan biraz daha serin kalması gerekir. Genişlemiş damarlarda biriken kan testis ısısını artırabilir. Oksidatif stres, sperm DNA'sında hasar ve hormonal değişiklikler de olası etkiler arasında sayılır. Sonuçta sperm sayısı, hareketi ve şekli olumsuz etkilenebilir.",
      },
      { type: "h2", text: "Her varikosel kısırlık yapar mı?" },
      {
        type: "p",
        text: "Hayır. Varikoseli olan erkeklerin çoğu çocuk sahibi olabilir. Buna karşılık kısırlık nedeniyle başvuran erkeklerde varikosel, genel nüfusa göre belirgin şekilde daha sık görülür.",
      },
      { type: "h2", text: "Kılavuzlara göre kimlere tedavi önerilir?" },
      {
        type: "p",
        text: "Avrupa (EAU) ve Amerikan (AUA/ASRM) üroloji kılavuzlarının genel yaklaşımı şöyledir:",
      },
      {
        type: "ul",
        items: [
          "Muayeneyle hissedilen (klinik) varikoseli olan, sperm değerleri bozuk olan ve çocuk sahibi olmaya çalışan erkeklerde tedavi düşünülür.",
          "Yalnızca ultrasonla görülen (subklinik) varikoselin kısırlık amacıyla tedavisi önerilmez.",
          "Sperm değerleri normal olan erkeklerde, kısırlık amacıyla tedavi rutin olarak önerilmez.",
        ],
      },
      {
        type: "p",
        text: "Kadın partnerin yaşı ve doğurganlık durumu da kararı etkiler. Zaman kısıtlıysa tüp bebek gibi yardımcı üreme yöntemleri doğrudan tercih edilebilir. Bu nedenle değerlendirme çift olarak yapılmalıdır.",
      },
      { type: "h2", text: "Tedaviden sonra ne beklenmeli?" },
      {
        type: "p",
        text: "Tedavi edilen erkeklerin bir bölümünde sperm değerleri düzelir ve doğal yolla gebelik şansı artabilir. Sonuç garanti değildir. Değerlendirme için genellikle en az 3 ile 6 ay beklenir.",
      },
      { type: "h2", text: "Tüp bebek öncesinde varikosel tedavisi" },
      {
        type: "p",
        text: "Bazı çalışmalar, tüp bebek ya da mikroenjeksiyon öncesinde varikosel tedavisinin sonuçları iyileştirebileceğini düşündürmektedir. Kanıtlar henüz kesin değildir ve karar uzmanla birlikte verilir.",
      },
    ],
  },
  {
    slug: "ergenlerde-varikosel",
    navTitle: "Ergenlerde varikosel",
    title: "Ergenlerde Varikosel: Takip ve Ne Zaman Tedavi Gerekir?",
    description:
      "Varikosel çoğunlukla ergenlikte başlar. Gençlerde nasıl takip edilir, hangi durumda tedavi önerilir, aileler nelere dikkat etmeli?",
    published: "2026-11-07",
    updated: "2026-11-07",
    h1: "Ergenlerde ve gençlerde varikosel",
    lead: "Varikosel çoğunlukla ergenlikte ortaya çıkar. Ergenlerdeki varikosellerin büyük kısmı tedavi gerektirmez ve düzenli kontrol çoğu zaman yeterlidir.",
    summary:
      "Neden ergenlikte başlar, nasıl takip edilir, hangi durumlarda tedavi önerilir?",
    sources: ["eauPaed", "medlineplus"],
    related: ["varikosel-tedavisi", "varikosel-belirtileri", "varikosel-nedir"],
    blocks: [
      { type: "h2", text: "Neden ergenlikte ortaya çıkar?" },
      {
        type: "p",
        text: "Ergenlikte testisler hızla büyür ve testislere giden kan miktarı artar. Kapakçıkları yetersiz olan damarlarda bu artış genişlemeyi belirgin hale getirir.",
      },
      { type: "h2", text: "Nasıl fark edilir?" },
      {
        type: "p",
        text: "Çoğunlukla okul ya da spor muayenesinde ya da gencin skrotumda yumuşak bir şişlik fark etmesiyle ortaya çıkar. Ergenlerdeki varikosellerin çoğu ağrısızdır.",
      },
      { type: "h2", text: "Takip nasıl yapılır?" },
      {
        type: "p",
        text: "Ergenlerde en önemli konu testisin büyümesidir. Doktor iki testisin hacmini muayeneyle ve gerekirse ultrasonla düzenli aralıklarla karşılaştırır. Bu yaşta sperm analizi her zaman uygun olmadığından testis büyüklüğü önemli bir gösterge olarak kullanılır.",
      },
      { type: "h2", text: "Hangi durumlarda tedavi önerilir?" },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği çocuk ürolojisi kılavuzu, genel olarak şu durumlarda tedaviyi önerir:",
      },
      {
        type: "ul",
        items: [
          "Varikosel tarafındaki testisin belirgin ve kalıcı olarak küçük kalması (iki testis arasında yaklaşık yüzde 20'den fazla hacim farkı)",
          "Doğurganlığı etkileyebilecek ek bir testis sorununun bulunması",
          "İki taraflı ve muayeneyle hissedilen varikosel",
          "Ergenliğin son döneminde sperm analizinin bozuk çıkması",
          "Ağrı gibi şikayet yapan varikosel",
        ],
      },
      {
        type: "p",
        text: "Ergenlikte yapılan tedaviden sonra küçük kalan testisin büyüme açığını kapatabildiği bildirilmiştir.",
      },
      { type: "h2", text: "Aileler için öneriler" },
      {
        type: "ul",
        items: [
          "Kontrol randevularını aksatmayın. Takibin amacı testis büyümesini zamanında değerlendirmektir.",
          "Gençler bu konuyu konuşmaktan çekinebilir. Sakin ve açık bir dil, şikayetlerin zamanında anlatılmasını kolaylaştırır.",
          "Varikosel çoğu zaman spora engel değildir. Ağrı varsa doktorunuza danışın.",
        ],
      },
    ],
  },
  {
    slug: "sik-sorulan-sorular",
    navTitle: "Sık sorulan sorular",
    title: "Varikosel Hakkında Sık Sorulan Sorular",
    description:
      "Varikosel kendiliğinden geçer mi, kısırlık yapar mı, ameliyat şart mı, spor yapılır mı? En sık sorulan soruların kısa ve kaynaklı yanıtları.",
    published: "2026-11-07",
    updated: "2026-11-07",
    h1: "Varikosel hakkında sık sorulan sorular",
    lead: "Varikosel hakkında en sık sorulan soruların kısa yanıtları. Ayrıntılar için ilgili rehber sayfalarına göz atabilirsiniz.",
    summary:
      "Kendiliğinden geçer mi, ameliyat şart mı, spor yapılır mı? Kısa yanıtlar.",
    sources: ["medlineplus", "eauSrh", "aua", "eauPaed"],
    related: ["varikosel-nedir", "varikosel-tedavisi", "varikosel-ve-kisirlik"],
    blocks: [
      {
        type: "faq",
        items: [
          {
            q: "Varikosel kendiliğinden geçer mi?",
            a: "Genellikle hayır. Genişlemiş damarlar kendiliğinden düzelmez. Ancak varikosellerin çoğu zararsızdır ve tedavi gerektirmez.",
          },
          {
            q: "Varikosel kısırlık yapar mı?",
            a: "Her zaman değil. Varikoseli olan erkeklerin çoğu çocuk sahibi olabilir. Bazı erkeklerde ise sperm sayısını, hareketini ve şeklini olumsuz etkileyebilir.",
          },
          {
            q: "Varikosel ameliyatı şart mı?",
            a: "Hayır. Tedavi genellikle ağrı, testiste küçülme ya da sperm değerlerinde bozulma ile birlikte çocuk isteği olduğunda düşünülür. Şikayeti olmayan birçok kişide izlem yeterlidir.",
          },
          {
            q: "Varikosel ilaçla ya da bitkisel yöntemlerle geçer mi?",
            a: "Varikoseli ortadan kaldırdığı kanıtlanmış bir ilaç, krem ya da bitkisel ürün yoktur. Ağrı kesiciler ve destekleyici iç çamaşırı şikayetleri hafifletebilir, ama damar genişlemesini düzeltmez.",
          },
          {
            q: "Varikosel ile spor yapılır mı?",
            a: "Çoğu kişi spor yapabilir. Ağrı artıyorsa destekleyici iç çamaşırı kullanmak ve doktorunuza danışmak önerilir.",
          },
          {
            q: "Varikosel kanser yapar mı?",
            a: "Hayır. Varikosel bir kanser türü değildir ve kansere dönüşmez. Ancak ileri yaşta aniden ortaya çıkan varikosel nadiren karın içindeki bir kitlenin işareti olabilir. Bu durumda doktora başvurulmalıdır.",
          },
          {
            q: "Varikosel cinsel performansı etkiler mi?",
            a: "Varikoselin sertleşme sorununa doğrudan yol açtığını gösteren güçlü bir kanıt yoktur. Testosteron düzeyiyle ilişkisi araştırılmaktadır.",
          },
          {
            q: "Varikosel tedaviden sonra tekrarlar mı?",
            a: "Bazı hastalarda tekrarlayabilir. Tekrarlama oranı tedavi yöntemine ve uygulayan ekibin deneyimine göre değişir.",
          },
          {
            q: "Varikosel için hangi doktora gitmeliyim?",
            a: "Yetişkinlerde üroloji uzmanına başvurabilirsiniz. Çocuk ve ergenlerde çocuk ürolojisi ya da çocuk cerrahisi uzmanları da değerlendirme yapar.",
          },
          {
            q: "Varikosel ağrısını ne hafifletir?",
            a: "Sırtüstü uzanmak, destekleyici iç çamaşırı kullanmak, uzun süre ayakta kalmaya ara vermek ve doktorun önerdiği ağrı kesiciler şikayetleri hafifletebilir. Geçmeyen ağrıda tedavi seçenekleri değerlendirilir. Ayrıntılar: [varikosel ağrısı](/varikosel-agrisi).",
          },
        ],
      },
    ],
  },
];

export function findArticle(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}

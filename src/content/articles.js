// Bilgilendirme içerikleri. Kaynaklar: src/site.js SOURCES.
// Blok tipleri: h2, h3, p, ul, warn, table, faq, figure, quote
// figure: { src, alt, caption, width, height } (public/gorseller altında şematik SVG)
// quote: { text, source, url } (mevzuat gibi bir metinden aynen alıntı)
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
    updated: "2026-12-17",
    condition: {
      associatedAnatomy: "Pampiniform pleksus",
      possibleComplication:
        "Testiste küçülme, sperm değerlerinde bozulma, çocuk sahibi olmada güçlük ve düşük testosteron",
    },
    h1: "Varikosel nedir?",
    lead: "Varikosel, skrotumun (testis torbası) içindeki toplardamarların genişleyip kıvrımlı hale gelmesidir. Bacaklardaki varislere benzer ve erkeklerin yaklaşık yüzde 15'inde görülür. Çoğu zaman zararsızdır; ağrı, testiste küçülme ya da çocuk sahibi olmada güçlük yapıyorsa tedavi gündeme gelir.",
    summary:
      "Testis toplardamarlarının genişlemesi. Ne kadar yaygın, neden sol tarafta, türleri, ne zaman önemli?",
    sources: [
      "medlineplus",
      "eauSrh",
      "pauroso2011",
      "clevelandVaricocele",
      "whoIcd10",
      "asrmPart1",
    ],
    related: ["varikosel-belirtileri", "varikosel-nedenleri", "varikosel-tanisi"],
    blocks: [
      { type: "h2", text: "Kısa tanım" },
      {
        type: "p",
        text: "Testislerden kalbe kan taşıyan toplardamarlar, sperm kordonu boyunca uzanan ve pampiniform pleksus adı verilen bir damar ağı oluşturur. Sperm kordonu, testisi yerinde tutan ve damarları taşıyan yapıdır. Bu damarların içindeki küçük kapakçıklar iyi çalışmadığında kan geriye doğru birikir. Damarlar zamanla genişler ve kıvrılır. Bu duruma varikosel denir.",
      },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği (EAU) varikoseli doğuştan gelen ve sık görülen bir yapısal farklılık olarak tanımlar. Cleveland Clinic'e göre birçok varikoselin doğuştan olduğu düşünülür ve çoğu ergenlik yıllarında fark edilir. Bunun, ergenlikte cinsel organlara giden kan akımının artmasıyla ilgili olabileceği düşünülmektedir.",
      },
      {
        type: "figure",
        src: "/gorseller/varikosel-normal-ve-genislemis-damarlar.svg",
        width: 560,
        height: 476,
        alt: "Şematik çizim: Solda normal testis ve sperm kordonu boyunca uzanan ince toplardamarlar, sağda varikoselde genişlemiş ve kıvrımlı toplardamarlar. Her iki çizimde testis, epididim ve skrotum gösterilmiştir.",
        caption:
          "Şematik çizim, ölçekli değildir. Varikoselde testisin üstünde, sperm kordonu boyunca uzanan toplardamar ağı (pampiniform pleksus) genişler ve kıvrılır.",
      },
      { type: "h2", text: "Ne kadar yaygın?" },
      {
        type: "p",
        text: "EAU verilerine göre varikosel erkeklerin yaklaşık yüzde 15'inde görülür. Bu oran sperm analizi bozuk çıkan erkeklerde yüzde 25'e, kısırlık nedeniyle başvuran erkeklerde yüzde 35-40'a çıkar. Yine de varikoseli olan erkeklerin çoğu çocuk sahibi olabilir; ayrıntılar için [varikosel ve kısırlık](/varikosel-ve-kisirlik) sayfasına bakın.",
      },
      {
        type: "p",
        text: "MedlinePlus'a göre varikosel çoğunlukla yavaş gelişir ve 15 ile 25 yaş arasındaki erkeklerde daha sık görülür. 2011 tarihli bir ultrason çalışması ergenlerde yaklaşık yüzde 15, yetişkinlerde yüzde 10-15 sıklık bildirir.",
      },
      { type: "h2", text: "Neden çoğunlukla sol tarafta görülür?" },
      {
        type: "p",
        text: "Kapakçık yetmezliğine bağlı varikosellerin yaklaşık yüzde 85'i sol taraftadır. Sol testis toplardamarı daha uzun bir yol izler ve sol böbrek toplardamarına neredeyse dik açıyla bağlanır; böbrek toplardamarındaki basınç geriye, testis toplardamarına yansır. Sağ testis toplardamarı ise alt ana toplardamara dar bir açıyla açılır ve buradaki akım boşalmayı kolaylaştırır. Varikosel her iki tarafta birden de görülebilir.",
      },
      {
        type: "figure",
        src: "/gorseller/varikosel-sol-taraf-damar-yapisi.svg",
        width: 560,
        height: 552,
        alt: "Şematik çizim: Sol testis toplardamarı yukarı doğru uzanıp sol böbrek toplardamarına dik açıyla bağlanır; sağ testis toplardamarı ise alt ana toplardamara (vena kava) dar bir açıyla açılır. Ortada vena kava ve aort, iki yanda böbrekler görülür.",
        caption:
          "Şematik çizim, kişiye karşıdan bakılıyormuş gibi çizilmiştir: kişinin sol tarafı görselin sağındadır. Sol testis toplardamarı sol böbrek toplardamarına dik açıyla bağlanır; sağdaki ise doğrudan alt ana toplardamara (vena kava) dar bir açıyla açılır. Kaynak: Pauroso ve ark., Journal of Ultrasound (2011).",
      },
      { type: "h2", text: "Birincil ve ikincil varikosel" },
      {
        type: "p",
        text: "Varikoselin büyük çoğunluğu birincildir: Neden, testis toplardamarındaki kapakçıkların yetersiz kalması ve kanın geriye akmasıdır. İkincil varikosel ise testis toplardamarındaki basıncı artıran başka bir durumdan kaynaklanır. 2011 tarihli ultrason çalışmasının saydığı nedenler arasında böbrekte idrar birikmesi (hidronefroz), karaciğer sirozuna bağlı damar basıncı artışı, karın içindeki ya da karın arka duvarındaki tümörler ve sol böbrek toplardamarının iki atardamar arasında sıkışması (fındıkkıran fenomeni) vardır.",
      },
      {
        type: "p",
        text: "Bu yüzden ileri yaşta aniden ortaya çıkan ya da yatınca kaybolmayan varikoselde karın ve böbrekler de incelenebilir. Yalnızca sağ tarafta görülen varikosel için kılavuzların önerileri farklıdır; ayrıntılar için [karın ve böbrek ultrasonu ne zaman gerekir?](/varikosel-tanisi#karin-ve-bobrek-ultrasonu-ne-zaman-gerekir) bölümüne, risk faktörleri için [varikosel neden olur?](/varikosel-nedenleri) sayfasına bakın.",
      },
      { type: "h2", text: "Varikosel türleri ve dereceleri" },
      {
        type: "p",
        text: "Muayeneyle elle hissedilen ya da görülen varikosele klinik varikosel, yalnızca Doppler ultrasonla saptanan varikosele subklinik varikosel denir. Klinik varikosel muayene bulgusuna göre 1, 2 ve 3. derece olarak sınıflandırılır; 3. derece dışarıdan görülen en büyük varikoseldir. Ultrason raporlarında görülen 4. ve 5. derece ise genellikle ayrı bir ultrason sınıflamasına aittir. Ayrıntılar: [varikosel dereceleri](/varikosel-dereceleri).",
      },
      { type: "h2", text: "Varikosel tehlikeli mi?" },
      {
        type: "p",
        text: "Varikosel hayatı tehdit eden bir hastalık değildir ve çoğu zaman zararsızdır. MedlinePlus'a göre testis büyüklüğünde bir değişiklik ya da doğurganlıkla ilgili bir sorun yoksa çoğu zaman tedavi gerekmez. EAU'ya göre varikosel şu durumlarla ilişkili olabilir:",
      },
      {
        type: "ul",
        items: [
          "Varikosel tarafındaki testisin büyümesinde ve gelişmesinde geri kalma",
          "Sperm değerlerinde bozulma ve çocuk sahibi olmada güçlük",
          "Ağrı ya da ağırlık hissi",
          "Düşük testosteron (hipogonadizm)",
        ],
      },
      {
        type: "p",
        text: "Bu durumlarda bir üroloji uzmanı, tedavinin gerekip gerekmediğini değerlendirir. Belirtiler için [varikosel belirtileri](/varikosel-belirtileri), tedavi seçenekleri için [varikosel tedavisi](/varikosel-tedavisi) sayfasına bakın.",
      },
      {
        type: "warn",
        text: "İleri yaşta aniden ortaya çıkan, yalnızca sağ tarafta görülen ya da yatınca kaybolmayan varikosel, karın içindeki başka bir sorunun (örneğin böbrekte bir kitlenin) işareti olabilir. Bu durumda gecikmeden doktora başvurun.",
      },
      { type: "h2", text: "Varikosel ile varis aynı şey mi?" },
      {
        type: "p",
        text: "Mekanizma benzerdir: İki durumda da toplardamar kapakçıkları yetersiz kalır ve damarlar genişler. Farkı yerleşim yeridir. Varikosel testis damarlarında görülür ve sperm üretimini etkileyebildiği için ayrıca değerlendirilir. Dünya Sağlık Örgütü'nün hastalık sınıflamasında da varikosel, vücudun başka yerlerindeki varislerle aynı başlık altındadır. Kadınlarda varikosel olup olmadığı için [kadınlarda varikosel](/kadinlarda-varikosel) sayfasına bakın.",
      },
      { type: "h2", text: "Varikoselin ICD-10 kodu nedir?" },
      {
        type: "p",
        text: "Dünya Sağlık Örgütü'nün ICD-10 hastalık sınıflamasında varikosel, I86.1 (skrotal varisler) kodunun altında yer alır. Bu kod, dolaşım sistemi hastalıkları bölümündeki \"başka yerlerdeki varisler\" (I86) başlığına bağlıdır.",
      },
      { type: "h2", text: "Varikosel önlenebilir mi?" },
      {
        type: "p",
        text: "Bilinen bir önleme yöntemi yoktur. Cleveland Clinic'e göre varikoselin neden geliştiği tam olarak bilinmediği için nasıl önleneceği de bilinmemektedir. Spor, ağır kaldırma ve iç çamaşırı hakkında doğru bilinen yanlışlar için [varikosel ve spor](/varikosel-ve-spor) sayfasına bakın.",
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
        "Testisin üstünde küçük bir yumru",
        "Testiste küçülme",
      ],
    },
    h1: "Varikosel belirtileri",
    lead: "Birçok erkekte varikosel hiçbir belirti vermez; çoğu zaman rutin bir muayenede ya da çocuk sahibi olamama nedeniyle yapılan araştırmada fark edilir. Belirti verdiğinde en sık görülenler skrotumda ağırlık hissi, künt bir ağrı ve testisin üstünde ele gelen yumuşak, kıvrımlı damarlardır.",
    summary:
      "Ağırlık hissi, künt ağrı, kıvrımlı damarlar, testiste küçülme. Elle nasıl hissedilir, hangi belirtide doktora gitmeli?",
    sources: [
      "medlineplus",
      "medlineplusTesticlePain",
      "eauSrh",
      "eauPaed",
      "clevelandVaricocele",
      "paickChoi2019",
      "pauroso2011",
      "nhsTesticularCancer",
    ],
    related: ["varikosel-agrisi", "varikosel-fitik-hidrosel-farki", "varikosel-tanisi"],
    blocks: [
      { type: "h2", text: "Sık görülen belirtiler" },
      {
        type: "ul",
        items: [
          "Skrotumda dolgunluk ya da ağırlık hissi",
          "Genellikle sol tarafta, künt ve sızlayan bir ağrı",
          "Uzun süre ayakta kalınca, ıkınınca ya da egzersizden sonra artan, sırtüstü yatınca azalan rahatsızlık",
          "Testisin üst kısmında elle hissedilen, yumuşak ve kıvrımlı bir yapı (sıklıkla 'solucan dolu torba' diye tarif edilir)",
          "Testisin hemen üstünde küçük bir yumru ya da skrotumda ağrısız bir şişlik",
          "Büyük varikosellerde cilt altından görülebilen kıvrımlı damarlar",
        ],
      },
      { type: "h2", text: "Varikoselin çoğu belirti vermez" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre varikosellerin çoğu belirti vermez; MedlinePlus da bazı erkeklerde hiçbir şikayet olmadığını belirtir. Ağrı, varikoseli olan erkeklerin yaklaşık yüzde 2 ile 10'unda görülür. Belirti olmaması varikoselin önemsiz olduğu anlamına gelmez: Bazı erkeklerde tek bulgu, çocuk sahibi olamama nedeniyle yapılan araştırmada ortaya çıkar.",
      },
      { type: "h2", text: "Varikosel elle nasıl hissedilir?" },
      {
        type: "p",
        text: "Büyük bir varikosel, testisin üstünde ve sperm kordonu boyunca yumuşak, kıvrımlı bir damar yumağı gibi hissedilir. Cleveland Clinic bu dokuyu spagettiye benzetir; Türkçede \"solucan dolu torba\" benzetmesi de kullanılır. Küçük varikoseller ise elle hiç fark edilmeyebilir.",
      },
      {
        type: "p",
        text: "Varikosel ayakta dururken ve ıkınırken belirginleşir. MedlinePlus'a göre sırtüstü yatınca görülmeyebilir ya da ele gelmeyebilir. Doktor da muayeneyi ayakta yapar ve sizden ıkınmanızı ister (Valsalva manevrası). Muayene bulgusuna göre verilen dereceler için [varikosel dereceleri](/varikosel-dereceleri#muayeneye-gore-dereceler) sayfasına bakın.",
      },
      { type: "h2", text: "Varikosel dışarıdan görülür mü?" },
      {
        type: "p",
        text: "Yalnızca büyük olanlar. Muayene bulgusuna göre 1. derece varikosel yalnızca ıkınırken elle hissedilir, 2. derece ıkınmadan da hissedilir ama görülmez; yalnızca 3. derece varikosel skrotum derisinin altından görülür. Cleveland Clinic de en büyük varikoselin hem görülüp hem hissedildiğini, küçük varikosellerin ise fark edilmeyebileceğini belirtir. MedlinePlus'a göre varikosel yatarken görülmeyebilir; kesin tanı ayakta yapılan muayeneyle konur.",
      },
      { type: "h2", text: "Tek taraflı mı, iki taraflı mı?" },
      {
        type: "p",
        text: "Varikosel çoğunlukla sol taraftadır: Kapakçık yetmezliğine bağlı varikosellerin yaklaşık yüzde 85'i soldadır; Avrupa Üroloji Derneği'nin (EAU) çocuk ürolojisi kılavuzu ergenlerde bu oranı yüzde 78-93 olarak verir. Cleveland Clinic'e göre daha seyrek olarak sağ tarafta ya da iki tarafta birden görülebilir. Kılavuza göre sağ taraftaki varikosel genellikle iki taraflı varikoselin parçasıdır, tek başına nadiren görülür. Yalnızca sağ taraftaki bir varikoselde hangi tetkiklerin gerektiği için [karın ve böbrek ultrasonu ne zaman gerekir?](/varikosel-tanisi#karin-ve-bobrek-ultrasonu-ne-zaman-gerekir) bölümüne bakın.",
      },
      { type: "h2", text: "Belirtiler dereceye göre değişir mi?" },
      {
        type: "p",
        text: "Büyük varikoseller daha çok iz bırakabilir. EAU'ya göre varikoselin derecesi arttıkça sperm değerleri daha çok bozulur. EAU çocuk ürolojisi kılavuzunun aktardığı çalışmalarda 2. ve 3. derece varikoseli olan gençlerin yüzde 70'inde sol testis hacminde azalma bulunmuştur. Cleveland Clinic'e göre büyük varikoseller düşük testosteron ve menide hiç sperm bulunmaması (azospermi) riskini de artırabilir. Ağrının dereceyle ilişkisi için [varikosel ağrısı](/varikosel-agrisi) sayfasına bakın.",
      },
      { type: "h2", text: "Testiste küçülme" },
      {
        type: "p",
        text: "Varikosel olan taraftaki testis zamanla diğerinden küçük kalabilir. Bu bulgu özellikle ergenlerde tedavi kararını etkileyen başlıca ölçütlerden biridir. Avrupa Üroloji Derneği'ne (EAU) göre ergenlerde altı ay arayla yapılan iki kontrolde de iki testis arasında 2 mL'den ya da yüzde 20'den fazla hacim farkı bulunması tedavi nedenidir. Ayrıntılar: [ergenlerde varikosel](/ergenlerde-varikosel).",
      },
      { type: "h2", text: "Çocuk sahibi olmada güçlük" },
      {
        type: "p",
        text: "Bazı erkeklerde tek belirti, çocuk sahibi olmakta yaşanan güçlüktür. Varikosel sperm sayısını, hareketini ve şeklini olumsuz etkileyebilir. EAU'ya göre kısırlık nedeniyle başvuran erkeklerin yüzde 35-40'ında varikosel bulunur; yine de varikoseli olan erkeklerin çoğu çocuk sahibi olabilir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
      },
      { type: "h2", text: "Cinsel isteksizlik ya da sertleşme sorunu yapar mı?" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre varikoselin sertleşme sorununa yol açtığını kesin olarak söyleyecek kadar araştırma yoktur, ancak bir bağlantı olabilir. Büyük varikoseller ise düşük testosteron riskini artırabilir; düşük testosteron cinsel isteği azaltabilir. Testosteron ve tedaviyle ilgili veriler için [varikosel testosteronu düşürür mü?](/varikosel-ve-kisirlik#varikosel-testosteronu-dusurur-mu) bölümüne bakın.",
      },
      { type: "h2", text: "Belirtiler hangi yaşta başlar?" },
      {
        type: "p",
        text: "Varikosel çoğunlukla yavaş gelişir. MedlinePlus'a göre 15 ile 25 yaş arasındaki erkeklerde daha sık görülür. Cleveland Clinic'e göre çoğu zaman ergenlik yıllarında fark edilir; bunun, ergenlikte cinsel organlara giden kan akımının artmasıyla ilgili olabileceği düşünülür. Gençlerde nasıl takip edildiği için [ergenlerde varikosel](/ergenlerde-varikosel) sayfasına bakın.",
      },
      { type: "h2", text: "Varikosel zamanla ilerler mi?" },
      {
        type: "p",
        text: "Bazı erkeklerde ilerleyebilir. MedlinePlus'a göre varikosel çoğunlukla yavaş gelişir. EAU çocuk ürolojisi kılavuzuna göre varikoselin testis üzerindeki olumsuz etkisi zamanla artar; EAU'nun yetişkin kılavuzu da bazı erkeklerde ergenlikten itibaren testiste ilerleyen bir hasar görülebildiğini belirtir. Cleveland Clinic'e göre tedavi edilmeyen yüksek dereceli bir varikosel testislere kalıcı zarar verebilir. Yine de varikosellerin çoğu zararsızdır; ayrıntılar için [tedavi olmazsam ne olur?](/varikosel-tedavisi#tedavi-olmazsam-ne-olur) bölümüne bakın.",
      },
      { type: "h2", text: "Varikosel ağrısı nasıl bir ağrıdır?" },
      {
        type: "p",
        text: "2019 tarihli bir derlemeye göre varikosel ağrısı testiste, skrotumda ya da kasıkta hissedilir; genellikle künt, sızlayıcı ya da zonklayıcıdır, nadiren keskin ya da batıcı olabilir. Gün içinde artıp yatınca hafifleyebilir. Ani başlayan şiddetli testis ağrısı varikoselin tipik belirtisi değildir. Ağrının nereye vurduğu, evde neyin iyi geldiği ve ameliyatın ağrıyı ne kadar geçirdiği için [varikosel ağrısı](/varikosel-agrisi) sayfasına bakın.",
      },
      { type: "h2", text: "Hangi belirtiler acildir?" },
      {
        type: "p",
        text: "MedlinePlus'a göre varikosel daha çok hafif bir testis ağrısına yol açar. Şu durumlarda ise hemen doktorunuza başvurun ya da acil servise gidin:",
      },
      {
        type: "ul",
        items: [
          "Testis ağrısı şiddetliyse ya da aniden başladıysa",
          "Testise darbe aldıysanız ve bir saat sonra hâlâ ağrı ya da şişlik varsa",
          "Ağrıya bulantı ya da kusma eşlik ediyorsa",
        ],
      },
      {
        type: "p",
        text: "Testisin kendi etrafında dönmesi (torsiyon) en sık 10-20 yaş arasındaki gençlerde görülür ve testisin kanlanmasını kesebilir. MedlinePlus'a göre ameliyat ilk 4 saat içinde yapılırsa testislerin çoğu kurtarılabilir. Skrotumda yumru fark ederseniz, ateşiniz varsa ya da skrotum sıcak, kızarık ve dokununca ağrılıysa da gecikmeden doktorunuza başvurun.",
      },
      {
        type: "warn",
        text: "Ani ve şiddetli testis ağrısı, testis dönmesi (torsiyon) gibi acil bir durumun işareti olabilir. Bu durumda beklemeden acil servise başvurun.",
      },
      { type: "h2", text: "Ne zaman doktora gitmeli?" },
      {
        type: "ul",
        items: [
          "Skrotumda ya da testisinizde yeni fark ettiğiniz bir şişlik ya da yumru varsa",
          "Ağrı geçmiyor ya da günlük yaşamınızı etkiliyorsa",
          "İki testis arasında belirgin boyut farkı varsa",
          "Bir yıl boyunca düzenli ve korunmasız ilişkiye rağmen gebelik olmadıysa",
          "Varikosel aniden ortaya çıktıysa, yalnızca sağ taraftaysa ya da yatınca kaybolmuyorsa",
        ],
      },
      {
        type: "p",
        text: "Yetişkinlerde üroloji uzmanına başvurabilirsiniz. Muayene, Doppler ultrason ve sperm analizinin nasıl yapıldığı için [varikosel tanısı](/varikosel-tanisi) sayfasına bakın.",
      },
      { type: "h2", text: "Benzer belirti veren durumlar" },
      {
        type: "p",
        text: "Skrotumdaki şişlik hidrosel (testis çevresinde sıvı birikmesi), epididim kisti, kasık fıtığı ya da testis tümörü gibi başka nedenlerden de kaynaklanabilir. MedlinePlus'a göre testis ağrısı kasık fıtığından ya da böbrek taşından da kaynaklanabilir. Testis kanseri çoğunlukla ağrısızdır; bu yüzden ağrı olmasa da testisteki her yeni yumru muayene edilmelidir. Kesin ayrım muayene ve ultrason ile yapılır. Farklar için [varikosel, fıtık ve hidrosel farkı](/varikosel-fitik-hidrosel-farki) sayfasına bakın.",
      },
    ],
  },
  {
    slug: "varikosel-nedenleri",
    navTitle: "Nedenleri",
    title: "Varikosel Neden Olur? Nedenleri ve Risk Faktörleri",
    description:
      "Varikosel, testis toplardamarlarındaki kapakçıklar yetersiz kalınca oluşur. Neden solda görülür, kalıtım, boy ve kilo, başka bir hastalığa bağlı olanlar.",
    published: "2026-11-07",
    updated: "2026-12-17",
    condition: {
      riskFactor: ["Ergenlik", "Ailede varikosel öyküsü", "Uzun boy ve düşük vücut kitle indeksi"],
    },
    h1: "Varikosel neden olur?",
    lead: "Varikoselin tek bir kesin nedeni yoktur. Temel sorun, testis toplardamarlarındaki kapakçıkların yetersiz kalması ve kanın kalbe doğru düzgün akamamasıdır. Sol taraftaki damar yapısı, ergenlikte artan kan akımı ve kalıtım bu duruma zemin hazırlar. İleri yaşta aniden ortaya çıkan bir varikosel ise nadiren başka bir hastalığın işareti olabilir.",
    summary:
      "Kapakçık yetmezliği, sol taraftaki damar yapısı, kalıtım, boy ve kilo, ikincil nedenler ve doğru bilinen yanlışlar.",
    sources: [
      "eauPaed",
      "eauSrh",
      "medlineplus",
      "clevelandVaricocele",
      "pauroso2011",
      "paickChoi2019",
      "raman2005",
      "bmiMeta2021",
      "li2021",
      "asrmPart1",
    ],
    related: ["varikosel-nedir", "ergenlerde-varikosel", "varikosel-ve-spor"],
    blocks: [
      { type: "h2", text: "Kapakçık yetmezliği" },
      {
        type: "p",
        text: "Toplardamarların içinde, kanın geriye kaçmasını önleyen küçük kapakçıklar bulunur. Bu kapakçıklar zayıf ya da eksik olduğunda kan yerçekimiyle geriye akar (reflü) ve testis çevresindeki damar ağında birikir. Damarlar zamanla genişler ve kıvrılır.",
      },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği (EAU) çocuk ürolojisi kılavuzu varikoseli, toplardamarlardaki geri akışın yol açtığı genişleme olarak tanımlar. Cleveland Clinic'e göre bu geri akışın neden başladığı tam olarak bilinmemektedir; kapakçıkların iyi çalışmaması öne sürülen başlıca açıklamadır.",
      },
      { type: "h2", text: "Neden çoğunlukla sol tarafta görülür?" },
      {
        type: "p",
        text: "Kapakçık yetmezliğine bağlı varikosellerin yaklaşık yüzde 85'i sol taraftadır; EAU çocuk ürolojisi kılavuzu ergenlerde bu oranı yüzde 78-93 olarak verir. Sol testis toplardamarı sağdakinden daha uzundur ve sol böbrek toplardamarına neredeyse dik açıyla bağlanır; böbrek toplardamarındaki basınç geriye, testis toplardamarına yansır. Sağ testis toplardamarı ise doğrudan alt ana toplardamara dar bir açıyla açılır. Şema için [varikosel nedir?](/varikosel-nedir#neden-cogunlukla-sol-tarafta-gorulur) sayfasına bakın.",
      },
      {
        type: "p",
        text: "Bazı kişilerde sol böbrek toplardamarı, karın içindeki iki büyük atardamar arasında sıkışabilir. Bu duruma fındıkkıran (nutcracker) fenomeni denir; sol taraftaki basıncı artırarak varikosele katkıda bulunabilir.",
      },
      { type: "h2", text: "Neden ergenlikte belirginleşir?" },
      {
        type: "p",
        text: "EAU çocuk ürolojisi kılavuzuna göre varikosel 10 yaşından küçük çocuklarda seyrektir, ergenliğin başlamasıyla sıklaşır ve ergenlerin yüzde 14-20'sinde görülür. Kılavuz, varikoselin vücudun hızla büyüdüğü ve testislere giden kan akımının arttığı bu dönemde geliştiğini, ama mekanizmanın tam olarak anlaşılmadığını belirtir. Cleveland Clinic de birçok varikoselin doğuştan olduğunun düşünüldüğünü ve çoğunun ergenlik yıllarında fark edildiğini yazar. Gençlerde takip için [ergenlerde varikosel](/ergenlerde-varikosel) sayfasına bakın.",
      },
      { type: "h2", text: "Kalıtım: Ailede varikosel" },
      {
        type: "p",
        text: "EAU çocuk ürolojisi kılavuzu genetik etkenlerin rol oynayabileceğini belirtir. 2005 tarihli bir çalışmada, varikoseli olan 44 hastanın muayene edilen 62 birinci derece akrabasının yüzde 56,5'inde muayeneyle hissedilen varikosel bulunmuştur. Bu oran, karşılaştırma grubundaki erkeklerde yüzde 6,8'di. Oran en çok erkek kardeşlerde yüksekti: 27 kardeşin 20'sinde (yüzde 74) varikosel vardı.",
      },
      {
        type: "p",
        text: "Çalışmanın yazarları, varikoseli olan erkeklerin ailesindeki erkeklere bu artmış risk hakkında bilgi verilmesini önerir. Çalışmanın tek bir merkezde yapıldığını ve küçük olduğunu da akılda tutmak gerekir.",
      },
      { type: "h2", text: "Boy ve kilo" },
      {
        type: "p",
        text: "Uzun boylu ve zayıf erkeklerde varikosel daha sık görülür. 11 çalışmayı ve yaklaşık 1,38 milyon kişiyi kapsayan 2021 tarihli bir meta-analizde, normal kilolu erkeklere göre obez erkeklerde varikosel olasılığı daha düşük (olasılık oranı 0,46), zayıf erkeklerde ise yüzde 30'dan fazla daha yüksek bulunmuştur (olasılık oranı 1,31). 18 çalışmayı kapsayan bir başka meta-analiz de varikoselin daha uzun boyla ve daha düşük vücut kitle indeksiyle ilişkili olduğunu göstermiştir.",
      },
      {
        type: "p",
        text: "Bu çalışmalar bir ilişki gösterir; boyun ya da kilonun varikosele doğrudan yol açtığını kanıtlamaz.",
      },
      { type: "h2", text: "İkincil varikosel: başka bir duruma bağlı olanlar" },
      {
        type: "p",
        text: "Nadiren varikosel, testis toplardamarındaki basıncı artıran başka bir durumdan kaynaklanır. 2011 tarihli bir ultrason çalışmasının saydığı nedenler arasında böbrekte idrar birikmesi (hidronefroz), karaciğer sirozuna bağlı damar basıncı artışı, karın içindeki ya da karın arka duvarındaki tümörler ve fındıkkıran fenomeni vardır. MedlinePlus'a göre ileri yaşta aniden ortaya çıkan bir varikosel, toplardamar akışını engelleyen bir böbrek tümöründen kaynaklanabilir.",
      },
      {
        type: "p",
        text: "Hangi durumda karın görüntülemesi yapılacağı konusunda kılavuzlar farklıdır. EAU çocuk ürolojisi kılavuzu, ergenlik öncesi çocuklarda ve yalnızca sağ tarafta görülen varikoselde karın ultrasonu önerir. Amerikan kılavuzu (AUA/ASRM) ise yetişkinlerde, varikosel yalnızca sağ tarafta olduğu için rutin karın görüntülemesi gerekmediğini; yeni başlayan ya da yatınca kaybolmayan, özellikle büyük varikoselde görüntülemenin düşünülmesini önerir. Ayrıntılar: [karın ve böbrek ultrasonu ne zaman gerekir?](/varikosel-tanisi#karin-ve-bobrek-ultrasonu-ne-zaman-gerekir)",
      },
      { type: "h2", text: "Varikosel sperm üretimini neden etkiler?" },
      {
        type: "p",
        text: "Testisler, sağlıklı sperm üretimi için vücut ısısından biraz daha serin tutulur. Cleveland Clinic'e göre genişlemiş damarlarda biriken kan skrotumun içindeki ısıyı artırabilir ve bu da sperm üretimini etkileyebilir. 2019 tarihli bir derlemeye göre artan ısının yanında damar içi basınç artışı, oksijen yetersizliği, oksidatif stres, hormon dengesizlikleri ve böbrekten ya da böbrek üstü bezinden gelen zararlı maddelerin geri akışı da sorumlu tutulan mekanizmalar arasındadır.",
      },
      {
        type: "p",
        text: "EAU çocuk ürolojisi kılavuzu da ısı stresi, erkeklik hormonu eksikliği ve zararlı maddelerin birikmesinin testiste hücre ölümünü tetikleyebileceğini belirtir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
      },
      { type: "h2", text: "Yaygın yanlış inanışlar" },
      {
        type: "ul",
        items: [
          "\"Ağır kaldırmak varikosele neden olur.\" Ağır efor şikayetleri artırabilir, ancak varikoselin doğrudan nedeni olduğu gösterilmemiştir. Ayrıntılar: [varikosel ve spor](/varikosel-ve-spor).",
          "\"Dar iç çamaşırı varikosel yapar.\" Bunu destekleyen bir kanıt yoktur. Destekleyici iç çamaşırı aksine ağrıyı hafifletebilir. Ayrıntılar: [hangi iç çamaşırı giyilmeli?](/varikosel-ve-spor#hangi-ic-camasiri-giyilmeli)",
          "\"Varikosel önlenebilir.\" Bilinen bir önleme yöntemi yoktur. Cleveland Clinic'e göre varikoselin neden geliştiği tam olarak bilinmediği için nasıl önleneceği de bilinmemektedir.",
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
    related: ["varikosel-ve-spor", "varikosel-bitkisel-tedavi", "varikosel-ameliyati"],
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
        text: "Ayrım muayene, ultrason ve gerektiğinde idrar tetkikleriyle yapılır. Varikosel ağrısında tedaviye ameliyatsız yöntemlerle ve bir süre izlemle başlanmasının bir nedeni de budur: Küçük bir darbe ya da kas zorlanması gibi başka nedenlere bağlı ağrı bu sürede geçebilir. Skrotumdaki şişliklerin farkları için [varikosel, fıtık ve hidrosel farkı](/varikosel-fitik-hidrosel-farki) sayfasına bakın.",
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
        text: "Bu yöntemler şikayeti hafifletebilir ama genişlemiş damarları düzeltmez ve etkileri sınırlıdır. İki çalışmada ameliyatsız yöntemlerle ağrısı geçen ya da hafifleyen hasta oranı yüzde 4,2 (119 hastadan 5'i) ve yüzde 15,2 (99 hastadan 15'i) bulunmuştur. İç çamaşırı seçimi ve spor için [varikosel ve spor](/varikosel-ve-spor) sayfasına bakın.",
      },
      { type: "h3", text: "Hangi ilaç iyi gelir?" },
      {
        type: "p",
        text: "Varikoseli ortadan kaldıran bir ilaç yoktur; ağrı kesiciler yalnızca şikayeti hafifletir. Toplardamar ilaçlarından mikronize saflaştırılmış flavonoid fraksiyonu (MPFF), ağrılı varikoseli olan 16 hastalık küçük bir çalışmada altı ay kullanılmış, güvenli ve etkili bulunmuştur. Derlemenin yazarlarına göre bu sonuç randomize ve plasebo kontrollü bir çalışmayla doğrulanmadan ilaç önerilemez.",
      },
      {
        type: "p",
        text: "Antioksidanlar, hormon ilaçları ve geleneksel Çin tıbbından bazı ürünler varikosele bağlı kısırlıkta denenmiştir; aynı derlemeye göre bunların varikosel ağrısına etkisini inceleyen bir çalışma yoktur. Bir ilaca ya da takviyeye başlamadan önce doktorunuza danışın. Ayrıntılar: [bitkisel tedavi ve ilaçlar](/varikosel-bitkisel-tedavi).",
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
    slug: "varikosel-ve-spor",
    navTitle: "Spor ve iç çamaşırı",
    title: "Varikosel ve Spor: Hangi Sporlar Yapılır, Ne Giyilmeli?",
    description:
      "Varikoselle spor yapılır mı, ağırlık kaldırmak zararlı mı, hangi iç çamaşırı giyilmeli? Çalışmaların gösterdikleri ve spor yaparken dikkat edilecekler.",
    published: "2026-12-17",
    updated: "2026-12-17",
    h1: "Varikosel ve spor",
    lead: "Varikosel tek başına spora engel sayılmaz: İncelediğimiz kılavuzlarda varikoseli olanlara yasaklanan bir spor yer almaz. Ağırlık hissi ve ağrı egzersizden ve uzun süre ayakta kaldıktan sonra artabilir; destekleyici iç çamaşırı ve egzersizi bir süre azaltmak rahatlatabilir. Gençlerde yapılan küçük çalışmalar, yoğun sporun var olan bir varikoselin ilerlemesiyle ilişkili olabileceğini düşündürür.",
    summary:
      "Spor varikoseli etkiler mi, ağırlık kaldırmak, iç çamaşırı seçimi, sauna ve ameliyattan sonra spora dönüş.",
    sources: [
      "paickChoi2019",
      "rigano2004",
      "zampieri2011",
      "hariri2019",
      "panara2019",
      "medlineplus",
      "medlineplusTesticlePain",
      "medlineplusHernia",
      "clevelandVaricocele",
      "nice",
      "minguez2018",
      "sapra2016",
      "garolla2013",
      "eauSrh",
      "bausOpen",
      "rbhEmbo",
    ],
    related: ["varikosel-agrisi", "varikosel-ameliyati-sonrasi", "ergenlerde-varikosel"],
    blocks: [
      { type: "h2", text: "Spor varikoseli etkiler mi?" },
      {
        type: "p",
        text: "Bu konudaki çalışmalar az ve küçüktür, çoğu ergenlerde yapılmıştır ve sonuçları birbirinden farklıdır:",
      },
      {
        type: "ul",
        items: [
          "10-16 yaşında 150 sporcu ile 150 sporcu olmayan ergeni karşılaştıran bir çalışmada (2004) varikosel iki grupta benzer sıklıkta görülmüştür. Ancak haftada 7-12 saat antrenman yapan sporcularda varikosel daha ileri derecedeydi; yazarlar sporu varikoselin seyrini ağırlaştıran bir etken olarak değerlendirmiştir.",
          "14-16 yaşındaki erkekleri üç yıl izleyen bir çalışmada (2011) sağlıklı sporcularda ve sporcu olmayanlarda subklinik varikosel gelişme olasılığı benzerdi (yüzde 23'e karşı yüzde 20). Öte yandan subklinik varikoseli olan sporcuların yüzde 36'sında varikosel izlem süresinde elle hissedilir hale geldi; subklinik varikoseli olmayan sağlıklı gençlerde bu oran yüzde 5'ti. Çalışmada haftada en az üç kez, en az ikişer saat spor yapan gençler sporcu sayılmıştır.",
          "Spor salonlarında 48 erkeğin muayene edildiği küçük bir çalışmada (2019) haftada üç kereden sık spor yapanlarda varikosel daha sık bulunmuş, vücut geliştirme ile aerobik egzersiz arasında fark görülmemiştir.",
          "2019 tarihli bir derlemede futbol, basketbol, hentbol ve voleybol gibi bazı sporların varikoselin daha sık ve daha ileri derecede görülmesiyle ilişkilendirildiği aktarılmıştır.",
        ],
      },
      {
        type: "p",
        text: "Bu çalışmaların hiçbiri sporu azaltmanın ya da bırakmanın varikoselin ilerlemesini önleyip önlemediğini incelememiştir. Takip edilen bir genç yoğun spor yapıyorsa, sporun türünü ve haftalık süresini kontrol muayenesinde doktorla konuşmak yararlı olur. Ayrıntılar: [ergenlerde varikosel](/ergenlerde-varikosel).",
      },
      { type: "h2", text: "Ağırlık kaldırmak zararlı mı?" },
      {
        type: "p",
        text: "Ağırlık kaldırmanın varikosel üzerindeki etkisini doğrudan inceleyen bir çalışma bulamadık. Ağır kaldırırken nefesi tutup ıkınmak karın içindeki basıncı artırır. Doktorlar da muayenede genişlemiş damarları belirgin hale getirmek için hastadan ıkınmasını ister; buna Valsalva manevrası denir.",
      },
      {
        type: "p",
        text: "Varikosel ve testis ağrısı üzerine 2019 tarihli bir derlemeye göre skrotumdaki ağırlık hissi egzersizle ve hareketle artar; ameliyatsız bakımın bir parçası olarak fiziksel etkinliği sınırlamak önerilir. Ağrı ya da ağırlık hissi artıyorsa kaldırdığınız ağırlığı ve antrenmanın süresini bir süre azaltmak bu öneriye uygundur.",
      },
      {
        type: "p",
        text: "MedlinePlus'a göre ağır kaldırmak kasık fıtığının olası nedenlerinden biridir. Kasıkta yeni bir şişlik ya da öksürünce büyüyen bir kabarıklık fark ederseniz doktora başvurun. Ayrıntılar: [varikosel, fıtık ve hidrosel farkı](/varikosel-fitik-hidrosel-farki).",
      },
      { type: "h2", text: "Spor yaparken nelere dikkat etmeli?" },
      {
        type: "ul",
        items: [
          "Destekleyici iç çamaşırı ya da suspansuar giyin. MedlinePlus'a göre bu, varikoselin verdiği rahatsızlığı azaltabilir.",
          "Futbol ve dövüş sporları gibi temas sporlarında testisleri koruyucu kapla (kasık koruyucu) darbeye karşı koruyun. MedlinePlus bunu testis yaralanmalarını önlemek için önerir.",
          "Ağrı ya da ağırlık hissi artıyorsa antrenmanın süresini ve yoğunluğunu bir süre azaltın, uzun süre ayakta kalmaya ara verin.",
          "Spordan sonra sırtüstü uzanmak rahatlatabilir. Cleveland Clinic'e göre varikoselin künt ağrısı çoğu zaman uzanınca hafifler.",
          "Spor sırasında ya da sonrasında ani ve şiddetli testis ağrısı olursa sporu bırakın, beklemeden 112'yi arayın ya da acil servise başvurun. Ayrıntılar: [hangi ağrı acildir?](/varikosel-agrisi#hangi-agri-acildir)",
        ],
      },
      { type: "h2", text: "Hangi iç çamaşırı giyilmeli?" },
      {
        type: "p",
        text: "Ağrı için ve sperm değerleri için yapılan öneriler farklıdır:",
      },
      {
        type: "ul",
        items: [
          "Ağrı ve ağırlık hissi için: MedlinePlus'a göre suspansuar ya da vücudu saran dar kesimli iç çamaşırı rahatsızlığı azaltabilir. Bu, varikoseli düzeltmez; yalnızca şikayeti hafifletir.",
          "Sperm değerleri için: İngiltere'nin ulusal kılavuzu NICE'a göre testis ısısının yükselmesi ile sperm kalitesinin düşmesi arasında bir ilişki vardır, ancak bol iç çamaşırı giymenin doğurganlığı artırıp artırmadığı belirsizdir.",
        ],
      },
      {
        type: "p",
        text: "Bir doğurganlık merkezine başvuran 656 erkeği inceleyen bir çalışmada (2018) çoğunlukla boxer giyenlerin sperm yoğunluğu yüzde 25, toplam sperm sayısı yüzde 17 daha yüksek bulunmuştur. Çocuk sahibi olmaya çalışan 501 çiftin izlendiği başka bir çalışmada (2016) ise iç çamaşırı seçimiyle sperm değerleri arasında yalnızca birkaç küçük fark görülmüş, gebeliğe kadar geçen sürede fark bulunmamıştır. İki çalışma da varikoseli olan erkeklere özgü değildir.",
      },
      {
        type: "p",
        text: "İncelediğimiz kaynaklarda dar iç çamaşırı varikoselin nedenleri arasında sayılmaz. Ağrınız varsa gün içinde ya da spor yaparken destekleyici iç çamaşırı kullanabilirsiniz. Çocuk isteğiniz varsa sperm değerlerinizi ve varikoselinizi bir üroloji uzmanıyla değerlendirin. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
      },
      { type: "h2", text: "Sauna, sıcak banyo ve dizüstü bilgisayar" },
      {
        type: "p",
        text: "Testisler ısıya duyarlıdır; varikoselin sperm üretimini etkilemesinin olası nedenlerinden biri de testis ısısının artmasıdır. Sperm değerleri normal olan 10 gönüllünün üç ay boyunca haftada iki kez 15 dakika Fin saunasına girdiği bir çalışmada (2013) sperm sayısı ve hareketliliği belirgin şekilde düşmüş, sauna bırakıldıktan altı ay sonra değerler tamamen düzelmiştir.",
      },
      {
        type: "p",
        text: "2019 tarihli bir derlemeye göre sauna, sıcak küvet ve jakuzi, ısıtmalı araba koltuğu ve dizüstü bilgisayar kullanımı testis ısısının yükselmesiyle ilişkilendirilmiştir. Bu bulgular varikoseli olan erkeklere özgü değildir. Çocuk isteğiniz varsa bu alışkanlıkları doktorunuzla konuşabilirsiniz.",
      },
      { type: "h2", text: "Ameliyattan sonra ne zaman spora dönülür?" },
      {
        type: "p",
        text: "İngiliz Üroloji Cerrahları Derneği (BAUS), kasıktan yapılan ameliyattan sonraki ilk iki-üç hafta ağır kaldırma ve yoğun spordan kaçınmayı önerir. Embolizasyondan sonra ise bir hafta ağır kaldırma ve yoğun spor önerilmez. Ayrıntılı takvim için [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi#spor-ve-agir-kaldirma) bölümüne bakın.",
      },
    ],
  },
  {
    slug: "varikosel-bitkisel-tedavi",
    navTitle: "Bitkisel tedavi ve ilaçlar",
    title: "Varikosel Bitkisel Tedavi ve İlaçlar: İşe Yarar mı?",
    description:
      "Varikosel ilaçla, kremle ya da bitkisel kürle geçer mi? MPFF (Daflon), at kestanesi, vitamin ve antioksidanlar, hacamat: çalışmalar ne gösteriyor?",
    published: "2026-12-17",
    updated: "2026-12-17",
    condition: {
      possibleTreatment: ["Varikoselektomi", "Perkütan embolizasyon"],
    },
    h1: "Varikosel bitkisel tedavi ve ilaçlar",
    lead: "Varikoseli ortadan kaldırdığı kanıtlanmış bir ilaç, krem ya da bitkisel ürün yoktur. Genişlemiş damarları düzelten tedaviler ameliyat ve embolizasyondur. Bazı ilaç ve takviyeler küçük çalışmalarda ağrıyı ya da sperm değerlerini iyileştirmiş görünse de kılavuzların bunları önermesine yetecek kanıt henüz yoktur.",
    summary:
      "İlaçlar, kremler, at kestanesi, vitamin ve antioksidanlar, hacamat: çalışmalar ne gösteriyor, nelere dikkat etmeli?",
    sources: [
      "garg2016",
      "aua",
      "eauSrh",
      "kilic2005",
      "soylemez2012",
      "paickChoi2019",
      "nccihHorseChestnut",
      "fang2010",
      "cochraneAntiox2022",
      "schisterman2020",
      "pyrgidis2021",
      "ioannidou2022",
      "nice",
      "nccihCupping",
    ],
    related: ["varikosel-tedavisi", "varikosel-agrisi", "varikosel-ve-kisirlik"],
    blocks: [
      { type: "h2", text: "Varikosel ilaçla geçer mi?" },
      {
        type: "p",
        text: "Hayır. Genişlemiş damarları eski haline getirdiği kanıtlanmış bir ilaç yoktur. Varikoselde ilaç tedavisini inceleyen 2016 tarihli bir derlemeye göre çalışmalar birbirinden çok farklıdır ve iyi tasarlanmış çalışma azdır. Bu yüzden çocuk sahibi olamayan, muayeneyle hissedilen varikoseli ve bozuk sperm değerleri olan erkeklere tek başına ilaç tedavisi önerilemez; ilk tedavi seçeneği ameliyattır.",
      },
      {
        type: "p",
        text: "Aynı derlemeye göre bu çalışmaların çoğu gebelik ve canlı doğum oranını bildirmez; yalnızca sperm değerlerindeki düzelme bir ilacın rutin kullanımını desteklemeye yetmez. Avrupa Üroloji Derneği kılavuzunun varikosel tedavileri tablosunda ameliyat yöntemleri ve damar içinden tıkama (embolizasyon ya da skleroterapi) yer alır; ilaç, krem ya da bitkisel ürün bu tabloda yoktur.",
      },
      {
        type: "p",
        text: "Ağrı kesiciler ağrıyı hafifletebilir ama varikoseli düzeltmez. Ayrıntılar: [varikosel ağrısı](/varikosel-agrisi), [varikosel tedavisi](/varikosel-tedavisi).",
      },
      { type: "h2", text: "Toplardamar ilaçları (MPFF)" },
      {
        type: "p",
        text: "Mikronize saflaştırılmış flavonoid fraksiyonu (MPFF), toplardamar yetmezliğinde kullanılan ve yaygın olarak Daflon adıyla bilinen bir ilaçtır. Toplardamarların gerginliğini artırdığı ve genişlemesini azalttığı bildirilmiştir. Varikoselde yapılan iki küçük çalışmanın sonuçları şöyledir:",
      },
      {
        type: "ul",
        items: [
          "Ağrılı varikoseli olan 16 hastalık bir çalışmada (2005) altı ay MPFF kullanılmış; ağrı belirgin şekilde azalmış, sperm hareketliliği artmış, sperm sayısı değişmemiştir. Bu çalışmada karşılaştırma grubu yoktur.",
          "Ağrılı varikoseli olan ve sperm yoğunluğu normal olan 40 hastanın yarısına MPFF, yarısına plasebo verilen randomize bir çalışmada (2012) MPFF grubunda ağrı puanları tedavi öncesine göre belirgin şekilde düşmüş, sperm hareketliliği artmıştır.",
        ],
      },
      {
        type: "p",
        text: "İki çalışmanın yazarları da ilacın önerilebilmesi için bu sonuçların başka randomize, plasebo kontrollü çalışmalarla doğrulanması gerektiğini belirtir. Varikosel ve testis ağrısı üzerine 2019 tarihli bir derleme de bu doğrulama olmadan MPFF önerilemeyeceğini yazar. Bu ilacı ya da benzerlerini doktorunuza danışmadan kullanmayın.",
      },
      { type: "h2", text: "At kestanesi (escin)" },
      {
        type: "warn",
        text: "At kestanesinin çiğ tohumu, kabuğu, çiçeği ve yaprağı zehirli bir madde içerir; ağızdan alınması güvenli değildir. ABD Ulusal Tamamlayıcı ve Bütünleştirici Sağlık Merkezi'ne (NCCIH) göre bu maddeden arındırılmış standart tohum özütleri ise kısa süreli kullanımda muhtemelen güvenlidir.",
      },
      {
        type: "p",
        text: "At kestanesi tohum özütü, bacak toplardamarlarındaki dolaşım yetmezliğinde kullanılır. NCCIH'e göre varikosele bağlı kısırlıkta kullanımı üzerine az sayıda çalışma vardır ve kesin bir sonuca varmak için bilgi yetersizdir.",
      },
      {
        type: "p",
        text: "Çinli 219 erkekle yapılan bir çalışmada (2010) hastalar rastgele kontrol, ameliyat ve escin gruplarına ayrılmış; escin grubuna tohumdan elde edilen bu madde iki ay boyunca günde 60 mg verilmiştir. Sperm yoğunluğunda düzelme görülen hasta oranı escin grubunda yüzde 57,5, ameliyat grubunda yüzde 68,8, kontrol grubunda yüzde 38,5 bulunmuştur. Sperm hareketliliğinde escin ile kontrol grubu arasında anlamlı bir fark çıkmamıştır. Escin grubunda damar çapına göre belirlenen varikosel derecesinin hastaların bir kısmında gerilediği bildirilmiştir; bu oran ağır varikoselde en düşüktür (yüzde 20). Bütün gruplar sperm kalitesine yönelik başka ilaçlar da almıştır ve çalışmanın özetinde gebelik sonuçları yer almaz.",
      },
      {
        type: "p",
        text: "Standart özütler bazı kişilerde baş dönmesi, mide-bağırsak şikayetleri, baş ağrısı ve kaşıntı yapabilir. Düzenli ilaç kullanıyorsanız bitkisel bir ürüne başlamadan önce doktorunuza danışın; NCCIH'e göre bazı bitkiler ilaçlarla zararlı etkileşime girebilir.",
      },
      { type: "h2", text: "Vitaminler, çinko ve antioksidanlar" },
      {
        type: "p",
        text: "L-karnitin, koenzim Q10, çinko, folik asit, selenyum ve E vitamini gibi takviyeler, sperm hücrelerini oksidatif hasardan koruma düşüncesiyle kullanılır ve varikoselde de denenmiştir. Kanıtların özeti şöyledir:",
      },
      {
        type: "ul",
        items: [
          "Amerikan Üroloji Derneği ve Amerikan Üreme Tıbbı Derneği'nin (AUA/ASRM) kılavuzu, vitamin ve antioksidan gibi takviyelerin erkek kısırlığının tedavisindeki yararının şüpheli olduğunu ve belirli bir ürünü önermek için verilerin yetersiz olduğunu belirtir. Kılavuza göre bu ürünler muhtemelen zararsızdır, ama doğurganlığı artırıp artırmadıkları belirsizdir.",
          "Cochrane'in 90 çalışmayı ve 10.303 erkeği kapsayan 2022 tarihli derlemesine göre antioksidanlar canlı doğum oranını artırabilir, ancak bu kanıtın kesinliği çok düşüktür: Yanlılık riski yüksek çalışmalar çıkarıldığında artış görülmemiştir. Derleme mevcut kanıtı sonuçsuz bulur; antioksidanlar hafif mide-bağırsak şikayetlerini artırabilir.",
          "Kısırlık tedavisine başlayacak 2.370 çiftin katıldığı randomize bir çalışmada (2020) erkeklerin altı ay boyunca her gün folik asit ve çinko alması canlı doğum oranını değiştirmemiştir (plaseboyla yüzde 35, takviyeyle yüzde 34). Sperm değerlerinin çoğu da değişmemiş, sperm DNA hasarı biraz artmış, mide-bağırsak şikayetleri daha sık görülmüştür.",
          "Varikosele bağlı kısırlığı olan erkeklerde 14 çalışmayı (980 kişi) inceleyen bir derlemede (2021) antioksidanların gebelik oranını artırdığı gösterilememiştir; sperm değerlerine etkisi konusunda sonuçlar çelişkilidir ve çalışmaların çoğunda yöntem sorunları vardır.",
          "Kısırlığı olan ve ameliyat olmamış varikoselli erkeklerdeki çalışmaları birleştiren bir meta-analizde (2022) antioksidanların sperm yoğunluğunu ve hareketliliğini bir miktar artırdığı bildirilmiştir; yazarlar kanıtın sınırlı olduğunu belirtir.",
        ],
      },
      {
        type: "p",
        text: "Cochrane derlemesine göre antioksidanların çoğu ilaçlar gibi denetlenmez. Takviyeler, sperm değerleri bozuk olan bir erkekte üroloji muayenesinin yerini tutmaz; çocuk isteği varsa kadın partnerin yaşı da zaman açısından önemlidir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
      },
      { type: "h2", text: "Bitkisel kürler ve kremler" },
      {
        type: "p",
        text: "İnternette ve televizyonda varikosel için önerilen bitkisel karışımların, kürlerin ve kremlerin varikoseli geçirdiğini gösteren bir çalışma bulamadık. İngiltere'nin ulusal kılavuzu NICE de tamamlayıcı tedavilerin doğurganlık sorunlarındaki etkinliğinin gerektiği gibi değerlendirilmediğini ve önerilebilmeleri için daha fazla araştırma gerektiğini belirtir.",
      },
      {
        type: "p",
        text: "Bir ürünün bitkisel olması zararsız olduğu anlamına gelmez: At kestanesi örneğinde olduğu gibi bitkinin bazı kısımları zehirli olabilir ve bitkiler kullandığınız ilaçlarla etkileşebilir. Kremler ve merhemler ise kılavuzların tedavi seçenekleri arasında yer almaz.",
      },
      { type: "h2", text: "Hacamat işe yarar mı?" },
      {
        type: "p",
        text: "Varikoselde hacamatın etkisini inceleyen bir çalışma bulamadık. NCCIH'e göre hacamat üzerine yapılan araştırmaların çoğu düşük kalitededir; ağrıyı azaltabileceğine dair kanıt güçlü değildir ve başka durumlarda işe yarayıp yaramadığına karar vermek için yeterli araştırma yoktur.",
      },
      {
        type: "p",
        text: "Hacamat ciltte kalıcı renk değişikliğine, iz kalmasına, yanığa ve enfeksiyona yol açabilir. Malzeme sterilize edilmeden birden fazla kişide kullanılırsa hepatit B ve C gibi kanla bulaşan hastalıklar geçebilir.",
      },
      { type: "h2", text: "Ne zaman tedavi gerekir?" },
      {
        type: "p",
        text: "Şikayeti olmayan, sperm değerleri normal olan ve testis büyüklüğü korunan erkeklerde çoğu zaman izlem yeterlidir. Geçmeyen ağrı, testiste küçülme ya da çocuk isteğiyle birlikte bozuk sperm değerleri varsa tedavi seçenekleri bir üroloji uzmanıyla konuşulur. Ayrıntılar: [varikosel tedavisi](/varikosel-tedavisi), [varikosel ameliyatı](/varikosel-ameliyati), [ergenlerde varikosel](/ergenlerde-varikosel).",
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
        "Testis hacmi ölçümü",
        "Sperm analizi",
        "Hormon testleri (FSH, testosteron)",
      ],
    },
    h1: "Varikosel nasıl teşhis edilir?",
    lead: "Varikosel tanısı çoğunlukla bir üroloji uzmanının ayakta yaptığı muayeneyle konur. Gerekirse renkli Doppler ultrasonla doğrulanır. Çocuk isteği olan erkeklerde sperm analizi, bazı hastalarda hormon testleri de istenir; gençlerde ise en önemli ölçüm testis hacmidir.",
    summary:
      "Ayakta muayene, ıkınma testi, Doppler ultrason, testis hacmi, sperm analizi, hormon testleri ve karın ultrasonu.",
    sources: [
      "eauSrh",
      "eauPaed",
      "aua",
      "asrmPart1",
      "esurUs",
      "medlineplus",
      "clevelandVaricocele",
      "paickChoi2019",
    ],
    related: ["varikosel-dereceleri", "varikosel-fitik-hidrosel-farki", "varikosel-tedavisi"],
    blocks: [
      { type: "h2", text: "Hangi doktora gidilir?" },
      {
        type: "p",
        text: "Yetişkinlerde üroloji uzmanına başvurulur. Çocuk ve ergenlerde varikosel çoğunlukla belirti vermez; EAU çocuk ürolojisi kılavuzuna göre genellikle gencin ya da ailesinin fark etmesiyle ya da çocuk doktorunun rutin muayenesinde ortaya çıkar. Cleveland Clinic'e göre doktor önce şikayetlerinizi ve tıbbi geçmişinizi sorar, sonra muayene eder.",
      },
      { type: "h2", text: "Fizik muayene" },
      {
        type: "p",
        text: "Muayene ayakta ve sıcak bir odada yapılır; sıcak oda skrotumdaki kasların gevşemesine yardımcı olur. Yatınca damarlar boşalır ve varikosel kaybolabilir. Doktor skrotumu ve sperm kordonunu elle inceler, iki testisin büyüklüğünü karşılaştırır. EAU çocuk ürolojisi kılavuzunun güçlü önerilerinden biri de varikoselin ayakta muayene edilmesi ve üç dereceye ayrılmasıdır.",
      },
      {
        type: "p",
        text: "Muayene sırasında hastadan ıkınması istenir. Buna Valsalva manevrası denir: Derin nefes alıp ağzı ve burnu kapatarak ıkınmaktır. Karın içi basınç arttığında genişlemiş damarlar daha belirgin hale gelir.",
      },
      {
        type: "p",
        text: "Amerikan kılavuzuna (AUA/ASRM) göre skrotum bazen zor muayene edilir; örneğin fazla kilolu erkeklerde ya da sıcak odada bile skrotum kasları gevşemediğinde. Bu durumlarda renkli Doppler ultrason yardımcı olur.",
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
      { type: "h2", text: "Testis hacminin ölçülmesi" },
      {
        type: "p",
        text: "Varikosel tarafındaki testisin küçük kalıp kalmadığı, özellikle gençlerde tedavi kararını etkiler. EAU çocuk ürolojisi kılavuzuna göre testis hacmi ultrasonla ya da orşidometre adı verilen bir ölçüm aletiyle ölçülür. Ergenlerde bir testisin diğerinden 2 mL'den ya da yüzde 20'den fazla küçük olması, küçük kalmış testis (hipotrofi) sayılır. Ayrıntılar: [ergenlerde varikosel](/ergenlerde-varikosel).",
      },
      { type: "h2", text: "Renkli Doppler ultrason" },
      {
        type: "p",
        text: "Ses dalgalarıyla çalışan, ağrısız ve radyasyon içermeyen bir yöntemdir. Damarların genişliğini ve ıkınma sırasında kanın geriye kaçıp kaçmadığını (reflü) gösterir. Testis hacmini ölçer ve şişliğin başka bir nedenden kaynaklanıp kaynaklanmadığını ayırt etmeye yardımcı olur. Cleveland Clinic'e göre varikosel tanısında en sık istenen görüntüleme yöntemidir.",
      },
      {
        type: "p",
        text: "EAU çocuk ürolojisi kılavuzu, gençlerde testis hacminin ve toplardamarlardaki geri akışın yatarken, ayakta ve ıkınırken ultrasonla değerlendirilmesini önerir. Avrupa Üroloji Derneği'ne göre ayakta ve ıkınırken ölçülen en geniş damarın 3 mm'den geniş olması, 2 saniyeden uzun süren geri akışla birlikte, klinik olarak anlamlı varikoselle ilişkilidir.",
      },
      {
        type: "p",
        text: "Amerikan kılavuzu (AUA/ASRM) ise kısırlık araştırmasında skrotum ultrasonunun ilk aşamada rutin olarak yapılmamasını önerir; ultrason daha çok muayenenin zor olduğu durumlarda kullanılır. Muayeneyle hissedilmeyen, yalnızca ultrasonla görülen (subklinik) varikoseli bulmak için rutin ultrason önerilmez, çünkü bu varikosellerin tedavisi yarar sağlamaz.",
      },
      {
        type: "p",
        text: "Hangi damar genişliğinin varikosel sayılacağı merkezden merkeze değişebilir. Sonuç, muayene bulgusuyla birlikte yorumlanır. Ölçümün nasıl yapıldığı ve raporda nelerin yazdığı için [Doppler ultrason nasıl yapılır?](/varikosel-dereceleri#doppler-ultrason-nasil-yapilir) bölümüne bakın.",
      },
      { type: "h2", text: "Karın ve böbrek ultrasonu ne zaman gerekir?" },
      {
        type: "p",
        text: "MedlinePlus'a göre varikosel değerlendirilirken böbreklerin ultrasonu da istenebilir; ileri yaşta aniden ortaya çıkan bir varikosel, toplardamar akışını engelleyen bir böbrek tümöründen kaynaklanabilir. Kılavuzların önerileri ise yaşa göre farklıdır:",
      },
      {
        type: "ul",
        items: [
          "EAU çocuk ürolojisi kılavuzu: Ergenlik öncesi çocuklarda ve yalnızca sağ tarafta görülen varikoselde, karın arka duvarındaki bir kitleyi dışlamak için karın ultrasonu yapılmalıdır (güçlü öneri).",
          "AUA/ASRM kılavuzu (yetişkinler): Küçük ya da orta büyüklükte, yalnızca sağ tarafta olan bir varikosel için rutin karın görüntülemesi gerekmez. 4.000'den fazla erkeği kapsayan bir çalışmada kanser tanısı, varikoselin hangi tarafta olduğuna göre farklı bulunmamıştır. Yeni başlayan ya da yatınca kaybolmayan, özellikle büyük bir varikoselde karın görüntülemesi düşünülmelidir.",
        ],
      },
      { type: "h2", text: "Sperm analizi" },
      {
        type: "p",
        text: "Çocuk isteği olan ya da kısırlık araştırması yapılan erkeklerde sperm sayısı, hareketi ve şekli değerlendirilir. Sonuçlar örnekten örneğe değişebildiği için anormal bir sonuç genellikle tekrarlanır. Alt referans değerleri için [sperm analizinde hangi değerlere bakılır?](/varikosel-ve-kisirlik#sperm-analizinde-hangi-degerlere-bakilir) bölümüne bakın.",
      },
      {
        type: "p",
        text: "Gençlerde sperm analizi her zaman uygun değildir. EAU çocuk ürolojisi kılavuzu bu testi genellikle ergenliğin son dönemindeki gençler için önerir.",
      },
      { type: "h2", text: "Hormon testleri" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre kanda FSH ve testosteron gibi hormonlara bakılabilir. EAU çocuk ürolojisi kılavuzuna göre varikoselin şiddeti arttıkça FSH ve LH düzeylerinin yükseldiği, inhibin B düzeyinin düştüğü bildirilmiştir. Testosteronla ilişkisi için [varikosel testosteronu düşürür mü?](/varikosel-ve-kisirlik#varikosel-testosteronu-dusurur-mu) bölümüne bakın.",
      },
      { type: "h2", text: "Benzer belirti veren durumlar" },
      {
        type: "p",
        text: "Skrotumdaki her şişlik varikosel değildir. Hidrosel, epididim kisti, kasık fıtığı ve testis tümörü de benzer şikayetlere yol açabilir; ayrım muayene ve ultrasonla yapılır. Farklar için [varikosel, fıtık ve hidrosel farkı](/varikosel-fitik-hidrosel-farki) sayfasına bakın.",
      },
      { type: "h2", text: "Tanıdan sonra ne olur?" },
      {
        type: "p",
        text: "Varikoselin çoğu tedavi gerektirmez. Tedavi kararı muayene bulgusuna, şikayetlere, sperm değerlerine ve gençlerde testis büyümesine göre verilir. Ayrıntılar: [varikosel tedavisi](/varikosel-tedavisi).",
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
        type: "figure",
        src: "/gorseller/varikosel-dereceleri-sema.svg",
        width: 560,
        height: 690,
        alt: "Şematik çizim: Dört küçük çizimde subklinik, 1., 2. ve 3. derece varikosel. Damarlar dereceyle birlikte genişler; her çizimin altında o derecenin muayene bulgusu yazar.",
        caption:
          "Şematik çizim. Derece, damarların çizimdeki büyüklüğüne göre değil muayene bulgusuna göre belirlenir: yalnızca ultrasonla görülen (subklinik), ıkınırken elle hissedilen (1), ıkınmadan da elle hissedilen (2) ve dışarıdan görülen (3) varikosel.",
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
    slug: "varikosel-fitik-hidrosel-farki",
    navTitle: "Fıtık ve hidrosel farkı",
    title: "Varikosel mi, Fıtık mı, Hidrosel mi? Farkları Nelerdir?",
    description:
      "Skrotumdaki şişlik varikosel, kasık fıtığı, hidrosel ya da başka bir nedenden olabilir. Farkları, acil işaretler ve kesin ayrımın nasıl yapıldığı.",
    published: "2026-12-17",
    updated: "2026-12-17",
    h1: "Varikosel, fıtık ve hidrosel farkı",
    lead: "Skrotumda şişlik ya da yumru birçok nedenden kaynaklanabilir; en sık karıştırılanlar varikosel, kasık fıtığı ve hidroseldir. Bu şişliklerin çoğu ciddi değildir, ama bazen testis kanseri gibi ciddi bir nedenin işareti olabilir. Aşağıdaki özellikler yalnızca fikir verir: NHS'nin de önerdiği gibi nedeni kendiniz koymaya çalışmayın; kesin ayrım muayene ve ultrasonla yapılır.",
    summary:
      "Varikosel, kasık fıtığı, hidrosel, kist ve tümör nasıl ayırt edilir, hangi şişlik acildir?",
    sources: [
      "nhsTesticleLumps",
      "medlineplusScrotalMasses",
      "medlineplus",
      "medlineplusHernia",
      "nhsHernia",
      "nhsHerniaRepair",
      "medlineplusHydrocele",
      "clevelandSpermatocele",
      "medlineplusTesticleLump",
      "nhsTesticularCancer",
      "medlineplusTesticlePain",
    ],
    related: ["varikosel-belirtileri", "varikosel-tanisi", "varikosel-agrisi"],
    blocks: [
      { type: "h2", text: "Kısa karşılaştırma" },
      {
        type: "p",
        text: "Skrotumdaki şişliklerin en sık nedenlerinin tipik özellikleri aşağıdadır. Bazen iki durum birlikte görülür; örneğin hidrosel kasık fıtığıyla birlikte olabilir.",
      },
      {
        type: "table",
        headers: ["Durum", "Nedir?", "Tipik özellikleri"],
        rows: [
          [
            "Varikosel",
            "Testisten kanı taşıyan toplardamarların genişlemesi",
            "Testisin üstünde, sperm kordonu boyunca yumuşak ve kıvrımlı bir yapı. Çoğunlukla soldadır. Ayakta ve ıkınınca belirginleşir, yatınca ele gelmeyebilir.",
          ],
          [
            "Kasık fıtığı",
            "Karın içini döşeyen zardan oluşan bir kesenin, karın duvarındaki zayıf bir yerden kasığa doğru çıkması; içinde bağırsak bulunabilir",
            "Kasıkta şişlik; skrotuma kadar inebilir. Öksürünce ya da ıkınınca büyüyebilir, yatınca küçülebilir. Ayakta durunca, ıkınınca ya da yük kaldırınca rahatsızlık artabilir.",
          ],
          [
            "Hidrosel",
            "Testisin çevresinde sıvı birikmesi",
            "Su dolu bir balon gibi düzgün, yuvarlak ve genellikle ağrısız şişlik. Testis sıvının içinde ele gelmeyebilir. Işık tutulunca içi aydınlanır.",
          ],
          [
            "Spermatosel (epididim kisti)",
            "Testisin üstünde ve arkasında yer alan sperm kanalından (epididim) gelişen, sıvı dolu kist",
            "Testisin hemen üstünde ya da arkasında, çoğunlukla bezelye büyüklüğünde düzgün bir yumru. Küçükken şikayet yapmaz; büyükse ağırlık hissi ya da künt ağrı yapabilir.",
          ],
          [
            "Testis kanseri",
            "Testisin kendisinden gelişen tümör",
            "Testisin içinde yumru ya da şişlik, testiste büyüme, skrotumda ağırlık ya da sertlik. Çoğunlukla ağrısızdır. En sık 15 ile 40 yaş arasında görülür.",
          ],
          [
            "Epididimit ve orşit",
            "Epididimin ya da testisin iltihabı",
            "Ağrılı şişlik. Skrotumda kızarıklık, sıcaklık, dokununca hassasiyet ya da ateş varsa hemen doktora başvurulmalıdır.",
          ],
          [
            "Testis torsiyonu",
            "Testisin kendi etrafında dönmesi ve kan akımının kesilmesi",
            "Ani ve şiddetli ağrı; bulantı ve kusma olabilir. En sık 10 ile 20 yaş arasında görülür. Acil bir durumdur.",
          ],
        ],
      },
      {
        type: "figure",
        src: "/gorseller/skrotum-sisliklerinin-yerleri.svg",
        width: 560,
        height: 624,
        alt: "Şematik çizim: Skrotumdaki şişliklerin tipik yerleri. Kasık fıtığı kasık kanalından skrotuma doğru iner; varikosel testisin üstünde sperm kordonu boyunca, spermatosel testisin üstünde, hidrosel testisin çevresinde, testis kanseri testisin içinde yer alır.",
        caption:
          "Şematik çizim: şişliklerin tipik yerleri. Gerçekte bir kişide çoğunlukla bunlardan yalnızca biri bulunur. Şişliğin yeri tek başına tanı koydurmaz; kesin ayrım muayene ve ultrasonla yapılır.",
      },
      { type: "h2", text: "Varikosel mi, fıtık mı?" },
      {
        type: "p",
        text: "İkisi de ayakta durunca ya da ıkınınca belirginleşip yatınca küçülebildiği için evde ayırt etmek zordur. Yerleri farklıdır: Kasık fıtığı kasıkta, bacağın karınla birleştiği yerde görülür ve skrotuma kadar inebilir. Varikosel ise skrotumun içinde, testisin üstünde ve sperm kordonu boyunca hissedilir.",
      },
      {
        type: "p",
        text: "Muayenede doktor sizden öksürmenizi, eğilmenizi ya da ıkınmanızı isteyebilir; fıtık bu sırada büyüyebilir. Gerekirse ultrason yapılır. Tedavileri de farklıdır: Fıtığı kalıcı olarak düzelten tek tedavi ameliyattır; ancak NHS'ye göre şikayet yapmayan bir kasık fıtığı tedavi gerektirmeyebilir.",
      },
      {
        type: "warn",
        text: "Ağrılı bir fıtık uzanıp hafifçe bastırınca geri girmiyorsa, ağrılı fıtığa bulantı, kusma ya da ateş eşlik ediyorsa ya da fıtığın üstü kızarıp mor veya koyu renge döndüyse hemen doktora başvurun. MedlinePlus'a göre fıtığın içindeki bağırsak sıkışıp kan akımını kaybedebilir (boğulma) ve bu durumda hemen ameliyat gerekir.",
      },
      { type: "h2", text: "Varikosel mi, hidrosel mi?" },
      {
        type: "p",
        text: "Hidrosel testisi saran, su dolu balon gibi düzgün bir şişlik yapar; testis çoğu zaman sıvının içinde ele gelmez. Varikosel ise testisin üstünde, yumuşak ve kıvrımlı bir yapı olarak hissedilir. Doktor skrotuma ışık tutarak sıvı birikmesine bakabilir: Berrak sıvıyla dolu bir hidroselde skrotum aydınlanır.",
      },
      {
        type: "p",
        text: "MedlinePlus'a göre hidroselin büyüklüğü değişiyorsa neden daha çok kasık fıtığıdır. Hidrosel yenidoğanlarda sıktır ve çoğu doğumdan birkaç ay sonra kendiliğinden geçer; yetişkinlerde ise genellikle kendiliğinden geçmez. Çoğu zaman zararsızdır ve yalnızca rahatsızlık ya da enfeksiyon yaptığında tedavi edilir.",
      },
      {
        type: "p",
        text: "Hidrosel, varikosel ameliyatından sonra da gelişebilir. Yöntemlere göre oranlar için [yöntemlerin karşılaştırması](/varikosel-ameliyati#yontemlerin-karsilastirmasi) bölümüne bakın.",
      },
      { type: "h2", text: "Testisteki her yumru muayene edilmeli" },
      {
        type: "p",
        text: "Skrotumdaki şişliklerin çoğu ciddi değildir. Ancak MedlinePlus'a göre testisin kendisinden kaynaklanan bir kitlenin kanser olma olasılığı daha yüksektir ve ağrısız bir testis yumrusu testis kanserinin ilk işareti olabilir. Testis kanseri erken bulunup tedavi edildiğinde iyileşme oranı yüksektir.",
      },
      {
        type: "p",
        text: "Testisinizde yeni bir yumru ya da şişlik, büyüme, şekil değişikliği ya da geçmeyen bir sızı fark ederseniz doktora başvurun. MedlinePlus, geçmeyen bir yumru için yeniden doktora gidilmesini önerir. NHS de testislerinizi düzenli olarak kontrol ederek sizin için neyin normal olduğunu bilmenizi önerir; böylece değişiklikleri fark etmek kolaylaşır.",
      },
      { type: "h2", text: "Hangi durumda acile gitmeli?" },
      {
        type: "warn",
        text: "Testiste ani ve şiddetli ağrı olursa ya da testis ağrısına bulantı, kusma veya karın ağrısı eşlik ederse beklemeden 112'yi arayın ya da acil servise başvurun. Bu belirtiler testis torsiyonu gibi hemen tedavi edilmesi gereken bir durumun işareti olabilir. NHS, acil servise kendiniz araç kullanarak gitmemenizi önerir.",
      },
      {
        type: "p",
        text: "Ağrılı ve geri girmeyen bir fıtığın işaretleri için [varikosel mi, fıtık mı?](/varikosel-fitik-hidrosel-farki#varikosel-mi-fitik-mi) bölümüne bakın.",
      },
      { type: "h2", text: "Ayrım nasıl yapılır?" },
      {
        type: "p",
        text: "Doktor şişliğe bakar ve elle inceler; gerekirse skrotuma ışık tutar, sizden öksürmenizi ya da ıkınmanızı ister. Şişliğin nedeni çoğu zaman skrotal ultrasonla netleşir. Enfeksiyon düşünülürse idrar tahlili ve idrar kültürü istenebilir.",
      },
      {
        type: "p",
        text: "Tedavi nedene göre değişir. NHS'ye göre sorun yapmayan ve büyümeyen bir şişlik için tedavi gerekmeyebilir; şişlik ağrılı ya da çok büyükse uzmana yönlendirilebilirsiniz. Varikoselde muayenenin ve Doppler ultrasonun nasıl yapıldığı için [varikosel tanısı](/varikosel-tanisi) ve [varikosel dereceleri](/varikosel-dereceleri) sayfalarına bakın.",
      },
    ],
  },
  {
    slug: "varikosel-tedavisi",
    navTitle: "Tedavi",
    title: "Varikosel Tedavisi: Nasıl Geçer, Ameliyat Şart mı?",
    description:
      "Her varikosel tedavi gerektirmez. Kimlere önerilir, tedavi edilmezse ne olur, mikrocerrahi, laparoskopi ve embolizasyon arasında nasıl seçim yapılır?",
    published: "2026-11-07",
    updated: "2026-12-17",
    condition: {
      possibleTreatment: [
        "Mikrocerrahi varikoselektomi",
        "Laparoskopik varikoselektomi",
        "Açık varikoselektomi",
        "Perkütan embolizasyon",
        "Skleroterapi",
      ],
    },
    h1: "Varikosel tedavisi",
    lead: "Her varikosel tedavi gerektirmez. Şikayeti olmayan, sperm değerleri normal olan ve testis büyüklüğü korunan erkeklerde genellikle izlem yeterlidir. Tedavi gerektiğinde seçenekler ameliyat (en etkilisi mikrocerrahi) ve damarın içinden yapılan embolizasyondur; varikoseli ortadan kaldıran bir ilaç yoktur.",
    summary:
      "Kimlere tedavi gerekir, tedavi edilmezse ne olur? Mikrocerrahi, laparoskopi ve embolizasyon arasında seçim.",
    sources: [
      "eauSrh",
      "aua",
      "asrmPart2",
      "nice",
      "cochraneVx2021",
      "medlineplus",
      "clevelandVaricocele",
      "bausOpen",
      "cuhLap",
      "cuhEmbo",
    ],
    related: [
      "varikosel-ameliyati",
      "varikosel-embolizasyonu",
      "varikosel-ve-kisirlik",
    ],
    blocks: [
      { type: "h2", text: "Kimlere tedavi gerekir?" },
      {
        type: "ul",
        items: [
          "Çocuk sahibi olmaya çalışan, muayeneyle hissedilen varikoseli ve bozuk sperm değerleri olan erkekler. Avrupa (EAU), Amerikan (AUA/ASRM) ve İngiliz (NICE) kılavuzları bu konuda aynı görüştedir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
          "Geçmeyen ve günlük yaşamı etkileyen [ağrısı](/varikosel-agrisi) olanlar.",
          "Ergenlerde, varikosel tarafındaki testisin altı ay arayla yapılan iki kontrolde de belirgin şekilde küçük kalması (EAU'ya göre 2 mL'den ya da yüzde 20'den fazla fark). Ayrıntılar: [ergenlerde varikosel](/ergenlerde-varikosel).",
          "Belirgin varikoseli ve düşük testosteronu (hipogonadizm) olan erkekler: EAU'ya göre ameliyat önerilebilir, ancak yararının tam olarak ortaya konması için ileriye dönük randomize çalışmalar gerekir.",
        ],
      },
      {
        type: "p",
        text: "Tedavi kararı kişiye özeldir ve bir üroloji uzmanıyla birlikte verilir. Cleveland Clinic'e göre şikayet yapmayan ve doğurganlığı etkilemeyen bir varikosel tedavi gerektirmeyebilir; tedavi olup olmamaya sonuçta kişi kendisi karar verir.",
      },
      { type: "h2", text: "Kimlere tedavi gerekmez?" },
      {
        type: "ul",
        items: [
          "Yalnızca ultrasonla görülen, elle hissedilmeyen (subklinik) varikoseli olanlar: EAU ve AUA/ASRM bu durumda kısırlık amacıyla tedaviyi önermez (güçlü öneri).",
          "Sperm değerleri normal olan erkekler: EAU kısırlık amacıyla tedaviyi önermez (güçlü öneri).",
          "Şikayeti olmayan, testis büyüklüğü korunan ve çocuk isteğiyle ilgili bir sorunu olmayan erkekler: MedlinePlus'a göre varikosel çoğu zaman zararsızdır ve testis büyüklüğünde bir değişiklik ya da doğurganlık sorunu yoksa çoğu zaman tedavi gerektirmez.",
        ],
      },
      { type: "h2", text: "Tedavi olmazsam ne olur?" },
      {
        type: "p",
        text: "Bu, varikoselin büyüklüğüne ve yol açtığı sorunlara bağlıdır. Cleveland Clinic'e göre şikayet yapmayan ve doğurganlığı etkilemeyen küçük bir varikosel için tedavi önerilmeyebilir; yüksek dereceli bir varikosel ise tedavi edilmezse testislere kalıcı zarar verebilir. Varikoseli olan birçok kişide hiç belirti olmaz, bazılarında yalnızca belirli etkinlikler sırasında hafif bir rahatsızlık görülür.",
      },
      {
        type: "p",
        text: "EAU'ya göre bazı erkeklerde varikosel, ergenlikten itibaren testiste ilerleyen bir hasarla ve buna bağlı olarak doğurganlıkta azalmayla ilişkilidir. Aynı kılavuz, varikoseli olan ergenlerin çoğunun ileride çocuk sahibi olmakta sorun yaşamadığını da vurgular.",
      },
      {
        type: "p",
        text: "MedlinePlus'a göre testisteki küçülme, çoğu zaman ancak ergenliğin erken döneminde yapılan ameliyatla düzelir. Bu yüzden gençlerde testis büyümesi düzenli olarak izlenir; çocuk isteği olan yetişkinlerde de sperm analizi yol gösterir.",
      },
      { type: "h2", text: "Ameliyatsız yaklaşım" },
      {
        type: "p",
        text: "Hafif ağrısı olanlarda önce destekleyici yöntemler denenir: dar kesimli destekleyici iç çamaşırı ya da suspansuar, havluya sarılmış buz ve doktorun önerdiği ağrı kesiciler. Cleveland Clinic buzu doğrudan cilde koymamayı ve bir seferde 15 dakikadan uzun uygulamamayı, ağrı kesiciye başlamadan önce doktora danışmayı önerir. Bu yöntemler şikayetleri hafifletir ama genişlemiş damarları düzeltmez. Ayrıntılar: [varikosel ağrısına evde ne iyi gelir?](/varikosel-agrisi#evde-ne-iyi-gelir)",
      },
      {
        type: "p",
        text: "Varikoseli ortadan kaldıran bir ilaç ya da krem yoktur. İlaç, takviye ve bitkisel yöntemler üzerine yapılan çalışmalar için [bitkisel tedavi ve ilaçlar](/varikosel-bitkisel-tedavi) sayfasına bakın.",
      },
      { type: "h2", text: "Tedavi seçenekleri" },
      {
        type: "p",
        text: "Tedavinin amacı, kanın geri aktığı genişlemiş toplardamarları kapatmaktır. Kan, skrotumdaki diğer sağlıklı toplardamarlara yönelir. Bunun için iki yol vardır: damarların ameliyatla bağlanması ya da damarın içinden kapatılması.",
      },
      { type: "h3", text: "Mikrocerrahi varikoselektomi" },
      {
        type: "p",
        text: "Kasık bölgesinden ya da kasığın hemen altından yapılan küçük bir kesiyle, ameliyat mikroskobu altında genişlemiş toplardamarlar bağlanır. Mikroskop, testis atardamarının ve lenf damarlarının korunmasına yardımcı olur. EAU'ya göre ameliyat yöntemleri içinde en etkilisidir; tekrarlama ve yan etki oranları en düşüktür, ancak mikrocerrahi eğitimi gerektirir. Genellikle günübirlik yapılır.",
      },
      { type: "h3", text: "Laparoskopik ve açık ameliyat" },
      {
        type: "p",
        text: "Laparoskopide karın duvarındaki küçük deliklerden kamerayla girilir ve damarlar karın içinde bağlanır; genel anestezi gerekir. Açık ameliyat ise mikroskop kullanmadan kasıktan ya da karın içinde daha yukarıdan yapılır. EAU'ya göre bu yöntemler geçerli seçeneklerdir, ancak tekrarlama ve hidrosel oranları mikrocerrahiden yüksektir.",
      },
      { type: "h3", text: "Embolizasyon ve skleroterapi" },
      {
        type: "p",
        text: "Embolizasyonu girişimsel radyolog yapar: Kasıktaki ya da boyundaki bir toplardamardan ince bir kateterle girilir ve röntgen eşliğinde genişlemiş damar küçük spirallerle (koil) kapatılır. Skleroterapide ise damar, içine verilen ve damarı tıkayan bir ilaçla kapatılır. MedlinePlus'a göre embolizasyonda hastanede gece kalmak gerekmez ve kesi ameliyattan çok daha küçük olduğu için iyileşme daha hızlıdır. Röntgen ışını kullanılır ve damar yapısı nedeniyle işlem her hastada tamamlanamayabilir.",
      },
      {
        type: "p",
        text: "Embolizasyonun nasıl yapıldığı ve sonrası için [varikosel embolizasyonu](/varikosel-embolizasyonu), yöntemlerin süreleri, anestezi türleri, tekrarlama ve yan etki oranları için [varikosel ameliyatı](/varikosel-ameliyati) sayfasına bakın.",
      },
      { type: "h2", text: "Yöntemlerin karşılaştırması" },
      {
        type: "table",
        headers: ["Yöntem", "Kim yapar?", "Anestezi", "Tekrarlama (EAU)", "Öne çıkan özellik"],
        rows: [
          [
            "Mikrocerrahi",
            "Üroloji uzmanı",
            "Genellikle genel; spinal de olabilir",
            "%0,4",
            "En düşük tekrarlama ve hidrosel oranı",
          ],
          [
            "Laparoskopik",
            "Üroloji uzmanı",
            "Genel",
            "%3-6",
            "Karın içinden, kamerayla",
          ],
          [
            "Embolizasyon",
            "Girişimsel radyolog",
            "Lokal (hasta uyanık)",
            "%3-11",
            "Damarın içinden, kateterle; iyileşme hızlı",
          ],
        ],
      },
      {
        type: "p",
        text: "Oranlar, Avrupa Üroloji Derneği kılavuzunun farklı çalışmalardan derlediği değerlerdir; ekipten ekibe değişir.",
      },
      { type: "h2", text: "Hangi yöntem daha iyi?" },
      {
        type: "p",
        text: "EAU'ya göre yöntemleri karşılaştıran büyük, ileriye dönük randomize çalışma yoktur. 2021 tarihli Cochrane derlemesine göre kasık altından yapılan mikrocerrahi, diğer ameliyat yöntemlerine göre gebelik oranını muhtemelen biraz artırır ve tekrarlama riskini azaltır (orta kesinlikte kanıt). Ameliyatın embolizasyondan daha iyi ya da daha kötü olup olmadığı ise gebelik ve tekrarlama açısından belirsizdir.",
      },
      {
        type: "p",
        text: "Hangi yöntemin uygun olduğu kişiden kişiye değişir ve hekimle birlikte konuşulur. EAU, mikrocerrahinin özel bir eğitim gerektirdiğini, diğer yöntemlerin de geçerli seçenekler olduğunu belirtir. Cerrahınıza ya da girişimsel radyoloğunuza kendi tekrarlama ve yan etki oranlarını sorabilirsiniz.",
      },
      { type: "h2", text: "Olası riskler" },
      {
        type: "ul",
        items: [
          "Varikoselin tekrarlaması ya da geçmemesi",
          "Testis çevresinde sıvı birikmesi (hidrosel)",
          "Enfeksiyon, kanama ya da morarma",
          "Nadiren testis atardamarının zarar görmesi ve testiste küçülme",
        ],
      },
      {
        type: "p",
        text: "Risklerin sıklığı yönteme ve uygulayan ekibin deneyimine göre değişir. Sıklıklar için [varikosel ameliyatı riskli mi?](/varikosel-ameliyati#varikosel-ameliyati-riskli-mi) bölümüne bakın.",
      },
      { type: "h2", text: "Tedaviden ne beklenmeli?" },
      {
        type: "ul",
        items: [
          "Ağrı: EAU'nun aktardığı çalışmalarda ağrı, ameliyattan sonra hastaların yüzde 48 ile 90'ında geçmiştir; herkesin ağrısı tamamen geçmeyebilir.",
          "Sperm değerleri: Düzelme hemen görülmez. EAU'ya göre düzelme ortalama iki sperm üretim döngüsü içinde ortaya çıkar. İngiliz Üroloji Cerrahları Derneği'ne (BAUS) göre kısırlık nedeniyle ameliyat olanlarda kontrol sperm analizi üç ay sonra yapılır; sperm sayısındaki düzelmenin görülmesi en az bu kadar sürer.",
          "Gebelik: EAU'ya göre doğal yolla gebelik çoğunlukla ameliyattan 6 ile 12 ay sonra gerçekleşir. Cochrane derlemesine göre tedavi gebelik olasılığını artırabilir, ama sonuç garanti değildir.",
          "İyileşme: Cleveland Clinic'e göre ameliyattan sonra çoğu kişi altı hafta içinde tamamen iyileşir. BAUS'a göre skrotumdaki şişkin damarlar zamanla belirginliğini yitirir, ama nadiren tamamen kaybolur.",
        ],
      },
      {
        type: "p",
        text: "İyileşme takvimi ve kontroller için [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi), tekrarlama için [varikosel tekrarlar mı?](/varikosel-ameliyati-sonrasi#varikosel-tekrarlar-mi) bölümüne bakın.",
      },
      { type: "h2", text: "Doktorunuza sorabileceğiniz sorular" },
      {
        type: "ul",
        items: [
          "Varikoselim tedavi gerektiriyor mu, yoksa izlemek yeterli mi?",
          "Tedavi olmazsam şikayetlerim artar ya da varikosel büyür mü?",
          "Evde şikayetlerimi hafifletmek için neler yapabilirim?",
          "Varikosel doğurganlığımı etkiler mi, sperm analizi yaptırmalı mıyım?",
          "Benim için hangi tedavi seçenekleri uygun, neden?",
          "Tedavi doğurganlığımı ne kadar iyileştirebilir?",
        ],
      },
      {
        type: "p",
        text: "Bu sorular Cleveland Clinic'in önerdiği sorulardan uyarlanmıştır. Ameliyat kararı verildiyse sorulabilecek ek sorular için [varikosel ameliyatı](/varikosel-ameliyati#ameliyattan-once-sorulabilecek-sorular) sayfasına bakın.",
      },
      { type: "h2", text: "Lazerle ya da ilaçla tedavi olur mu?" },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği kılavuzunda \"lazer\" adıyla ayrı bir varikosel tedavisi yer almaz; ayrıntılar için [lazerle varikosel ameliyatı olur mu?](/varikosel-ameliyati#lazerle-varikosel-ameliyati-olur-mu) bölümüne bakın. Varikoseli ortadan kaldırdığı kanıtlanmış bir ilaç da yoktur.",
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
    updated: "2026-12-18",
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
      "gonzalez2014",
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
      {
        type: "p",
        text: "Yöntemler, damarlara hangi düzeyden ulaşıldığına göre ayrılır. 2014 tarihli bir makalede önerilen adlandırmaya göre damarlara kasığın hemen altından, kasıktan, kasığın üstünden (retroperitoneal) ya da laparoskopiyle ulaşılabilir; embolizasyon ise damarın içinden yapılan ayrı bir yoldur. Cleveland Clinic'e göre kasıktan yapılan ameliyatta damarlara kasık kanalından, laparoskopide ise karın altındaki birkaç küçük kesiden ulaşılır.",
      },
      {
        type: "figure",
        src: "/gorseller/varikosel-ameliyat-kesi-yerleri.svg",
        width: 560,
        height: 740,
        alt: "Şematik çizim: Karşıdan bakışla karın altı, kasıklar ve skrotum. Sol testis toplardamarı skrotumdan kasık kanalı boyunca yukarı, karın arka duvarına uzanır. Numaralı kesi yerleri: 1 kasığın hemen altı (mikrocerrahi), 2 kasık (açık ameliyat ya da mikrocerrahi), 3 kasığın üstü (yüksek bağlama), 4 göbeğin altında ve karın altında küçük delikler (laparoskopi).",
        caption:
          "Şematik çizim, ölçekli değildir; kişinin sol tarafı görselin sağındadır. Sol taraftaki bir varikosel için yaklaşık kesi yerleri gösterilmiştir; kesinin yeri ve boyu cerraha göre değişir. Cambridge Üniversite Hastaneleri'ne göre laparoskopide kamera göbeğin altından sokulur; diğer deliklerin yeri çizimde örnek olarak gösterilmiştir.",
      },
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
        text: "Girişimsel radyolog, çoğunlukla kasıktaki (bazen boyun ya da koldaki) bir toplardamardan ince bir kateterle girer ve röntgen eşliğinde genişlemiş damarı küçük metal spirallerle (koil) tıkar. Lokal anestezi yeterlidir, kesi gerekmez. Damar yapısı nedeniyle her hastada kateter doğru yere ilerletilemeyebilir: Avrupa Üroloji Derneği'nin derlediği çalışmalarda işlemin teknik olarak tamamlanamadığı hasta oranı yüzde 7 ile 27 arasındadır. İşlemin adımları, sonrası ve ameliyatla karşılaştırması için [varikosel embolizasyonu](/varikosel-embolizasyonu) sayfasına bakın.",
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
    slug: "varikosel-embolizasyonu",
    navTitle: "Embolizasyon",
    title: "Varikosel Embolizasyonu: Ameliyatsız Tedavi Nasıl Yapılır?",
    description:
      "Varikosel embolizasyonu, damarın ameliyatsız olarak içeriden kapatılmasıdır. Nasıl yapılır, ağrılı mı, sonrası nasıl geçer, ameliyattan farkı ne?",
    published: "2026-12-17",
    updated: "2026-12-17",
    condition: {
      possibleTreatment: ["Perkütan embolizasyon", "Skleroterapi"],
    },
    h1: "Varikosel embolizasyonu",
    lead: "Embolizasyon, varikoselin ameliyat yapılmadan, damarın içinden kapatılmasıdır. Girişimsel radyolog kasıktaki ya da boyundaki bir toplardamardan ince bir kateterle girer ve röntgen eşliğinde genişlemiş testis toplardamarını küçük metal spirallerle (koil) tıkar. Genellikle lokal anestezi yeterlidir ve aynı gün eve dönülür.",
    summary:
      "Nasıl yapılır, ağrılı mı, işlemden sonra neler olur, riskleri ve ameliyattan farkı.",
    sources: [
      "cuhEmbo",
      "mwlEmbo",
      "rbhEmbo",
      "taysideEmbo",
      "medlineplus",
      "eauSrh",
      "eauPaed",
      "cochraneVx2021",
      "cirseVx2023",
      "nice",
      "bausOpen",
      "clevelandVx",
    ],
    related: ["varikosel-tedavisi", "varikosel-ameliyati", "varikosel-ameliyati-sonrasi"],
    blocks: [
      { type: "h2", text: "Embolizasyon nedir?" },
      {
        type: "p",
        text: "Embolizasyon, röntgen eşliğinde yapılan ve genişlemiş testis toplardamarını içeriden tıkayan bir tedavidir. Damar kapanınca kan, skrotumdaki diğer sağlıklı toplardamarlara yönelir ve genişlemiş damarlar zamanla küçülür. Damar çoğunlukla küçük metal spirallerle (koil) kapatılır; bazı merkezlerde damarı tıkayan bir ilaç da kullanılır. Bu ikinci yönteme skleroterapi denir.",
      },
      {
        type: "p",
        text: "Avrupa Kardiyovasküler ve Girişimsel Radyoloji Derneği (CIRSE), embolizasyonun 1970'lerin sonundan beri varikosel tedavisinde kullanıldığını ve tedavide yerleşik bir yeri olduğunu belirtir. Avrupa Üroloji Derneği (EAU) kılavuzu da embolizasyonu ve skleroterapiyi ameliyat yöntemleriyle birlikte tedavi seçenekleri arasında sayar.",
      },
      { type: "h2", text: "Kimlere uygulanır?" },
      {
        type: "p",
        text: "Embolizasyon ameliyatla aynı nedenlerle yapılır: geçmeyen ağrı ve rahatsızlık, gençlerde testis büyümesinde geri kalma ya da çocuk isteği olan ve sperm değerleri bozuk erkekler. İngiltere'nin ulusal kılavuzu NICE, çocuk sahibi olmaya çalışan ve sperm değerleri düşük erkeklerde muayeneyle saptanan varikosel için radyolojik ya da cerrahi tedavinin düşünülmesini önerir. Kimlere tedavi gerektiği için [varikosel tedavisi](/varikosel-tedavisi#kimlere-tedavi-gerekir) sayfasına bakın.",
      },
      {
        type: "p",
        text: "Karar genellikle hastayı izleyen hekim (çoğunlukla üroloji uzmanı) ile işlemi yapacak girişimsel radyolog tarafından birlikte verilir; hastanın görüşü de dikkate alınır ve hasta işlemi istemeyebilir. Ameliyattan sonra tekrarlayan varikoselde de embolizasyon bir seçenektir: EAU çocuk ürolojisi kılavuzu, tekrarlamada genellikle ilk tedaviden farklı bir yöntemin seçilmesini önerir.",
      },
      { type: "h2", text: "İşlemden önce" },
      {
        type: "ul",
        items: [
          "İşlem çoğunlukla hastanenin radyoloji bölümünde, günübirlik olarak yapılır. Önceden kan tahlilleri istenebilir.",
          "Yemek ve içmekle ilgili kurallar merkeze göre değişir: Bir hastane normal yiyip içilebileceğini söylerken, bir diğeri dört saat önceden yemeyi bırakmayı ve yalnızca su gibi berrak sıvılar içmeyi ister.",
          "Kan sulandırıcı ilaç kullanıyorsanız önceden söyleyin. Ne zaman bırakılacağını ekibiniz belirler; ilacı kendi kendinize kesmeyin.",
          "Daha önce röntgen ya da tomografide kullanılan ilaçlı boyaya (kontrast madde) tepki gösterdiyseniz mutlaka belirtin.",
        ],
      },
      { type: "h2", text: "Embolizasyon nasıl yapılır?" },
      {
        type: "p",
        text: "İşlemi girişimsel radyolog, radyoloji teknisyeni ve hemşireyle birlikte yapar. Hasta röntgen masasına sırtüstü yatar; nabız ve tansiyon izlenir. Adımlar çoğunlukla şöyledir:",
      },
      {
        type: "ul",
        items: [
          "Giriş yeri seçilir: Bir hastanede çoğunlukla kasıktaki, bir diğerinde çoğunlukla boyundaki toplardamar kullanılır; nadiren koldaki bir toplardamardan da girilebilir.",
          "Giriş yeri lokal anestezikle uyuşturulur. Bazı merkezlerde gerekirse koldaki damar yolundan sakinleştirici ya da ağrı kesici verilir.",
          "Toplardamara ince bir tüp yerleştirilir. İçinden geçirilen kılavuz tel ve kateter, röntgen eşliğinde testis toplardamarına ilerletilir.",
          "Damarları görmek için az miktarda iyotlu boya (kontrast madde) verilir. Bu sırada birkaç saniye süren sıcaklık hissi, ağızda metal tadı ya da idrara çıkma hissi olabilir.",
          "Genişlemiş damar, küçük yaylara benzeyen metal spirallerle (koil) tıkanır. Koiller damarın içinde kalır.",
          "Damarın kapandığı boyayla kontrol edilir, kateter çıkarılır ve kanamayı önlemek için giriş yerine birkaç dakika bastırılır.",
        ],
      },
      {
        type: "figure",
        src: "/gorseller/varikosel-embolizasyon-kateter-yolu.svg",
        width: 560,
        height: 588,
        alt: "Şematik çizim: Boyundaki toplardamardan giren kateter, alt ana toplardamardan (vena kava) sol böbrek toplardamarına, oradan sol testis toplardamarına ilerler. Genişlemiş sol testis toplardamarı küçük metal spirallerle (koil) kapatılmıştır; testisin üstünde genişlemiş damar ağı (varikosel) görülür.",
        caption:
          "Şematik çizim, ölçekli değildir; kişinin sol tarafı görselin sağındadır. Kateter kasıktaki ya da boyundaki bir toplardamardan girer; çizimde boyun yolu gösterilmiştir. Kateter röntgen eşliğinde sol böbrek toplardamarından sol testis toplardamarına ilerletilir ve genişlemiş damar koillerle kapatılır.",
      },
      { type: "h2", text: "Embolizasyon ağrılı mı?" },
      {
        type: "p",
        text: "Cambridge Üniversite Hastaneleri'nin hasta broşürüne göre çoğu hasta için ağrılı bir işlem değildir. Lokal anestezik yapılırken kısa süreli bir yanma hissedilir. İşlemden sonra varikosel ağrısına benzeyen bir testis ağrısı ya da karında hafif bir ağrı olabilir; bu ağrı genellikle hafiftir, basit ağrı kesicilerle geçer ve dört-beş gün sürebilir.",
      },
      { type: "h2", text: "Ne kadar sürer, hastanede kalınır mı?" },
      {
        type: "p",
        text: "İşlem genellikle yaklaşık bir saat sürer. Hazırlık ve gözlemle birlikte radyoloji bölümünde toplam üç-dört saat geçer. İşlemden sonra bir-iki saat yatakta dinlenilir ve aynı gün eve dönülür; MedlinePlus'a göre hastanede gece kalmak gerekmez.",
      },
      {
        type: "p",
        text: "Eve kendiniz araç kullanarak dönmeyin; yanınızda bir yetişkin olsun. Ne zaman araç kullanabileceğiniz merkeze göre değişir: İngiltere'deki hastane broşürlerinden biri, yalnızca lokal anestezi verildiyse dört saat sonra araç kullanılabileceğini söyler. Diğer ikisi işlem günü ya da 24 saat boyunca araç kullanılmamasını önerir.",
      },
      { type: "h2", text: "İşlemden sonra" },
      {
        type: "ul",
        items: [
          "Günün geri kalanında dinlenin. Günlük işlerin çoğuna genellikle ertesi gün, en geç 24 saat içinde dönülür.",
          "Ağır kaldırma ve yorucu spora, merkeze göre birkaç gün ile bir hafta ara verilir.",
          "Giriş yerini 24-48 saat kuru tutun; sonra normal şekilde yıkanabilirsiniz. Hafif sızıntı ve morarma normaldir.",
          "Kasıkta, karın altında ya da skrotumda, kapatılan damardaki hafif iltihaplanmaya bağlı bir ağrı olabilir. Bu ağrı çoğu zaman iki hafta içinde geçer.",
          "Varikoseldeki şişliğin belirgin şekilde azalması birkaç ay sürebilir; şişliğin hemen inmemesi beklenen bir durumdur.",
          "Bir hastane, işlemden 4-8 hafta sonra kontrol ultrasonu ve muayene yapıldığını belirtir. Kısırlık nedeniyle tedavi olduysanız kontrol sperm analizinin zamanını ekibinizle konuşun.",
        ],
      },
      {
        type: "warn",
        text: "Giriş yerinden taze kanama olursa hemen bastırın; 10 dakika bastırmaya rağmen durmazsa acil servise başvurun ya da 112'yi arayın. Göğüs ağrısı olursa da beklemeden acil servise gidin: Koilin yerinden oynayıp kalbe ya da akciğere gitmesi çok nadir de olsa görülebilir.",
      },
      {
        type: "p",
        text: "Ağrı üç günden uzun süre şiddetli kalırsa ya da ağrı kesicilerle geçmezse doktorunuzu arayın. Ayrıntılı iyileşme takvimi için [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi) sayfasına bakın.",
      },
      { type: "h2", text: "Riskleri nelerdir?" },
      {
        type: "p",
        text: "Hasta bilgilendirme metinleri embolizasyonu düşük riskli bir işlem olarak tanımlar. Bu metinlerde ve Avrupa Üroloji Derneği kılavuzunda sayılan riskler şunlardır:",
      },
      {
        type: "ul",
        items: [
          "Giriş yerinde morarma (hematom): Çoğu zaman bir-iki haftada geçer. Morarma büyürse enfeksiyon riski doğar.",
          "Kateterin damara yerleştirilememesi: Bu durumda embolizasyon yapılamaz ve ameliyat önerilebilir. EAU'nun derlediği çalışmalarda işlemin teknik olarak tamamlanamadığı hasta oranı yüzde 7 ile 27 arasındadır.",
          "Varikoselin tekrarlaması: Aylar, hatta yıllar sonra görülebilir. EAU'nun aktardığı tekrarlama ya da geçmeme oranı yüzde 3-11'dir. Tekrarlarsa işlem yinelenebilir ya da ameliyat önerilebilir.",
          "Kapatılan damarda iltihaplanmaya bağlı ağrı.",
          "Kontrast maddeye tepki: Çoğu zaman hafiftir (hafif döküntü, kızarıklık, bulantı); ciddi alerjik tepki çok nadirdir.",
          "Çok nadiren damar hasarı ya da koilin yerinden oynaması. Bir hastane broşürüne göre akciğere giden ve geri alınamayan bir koil, birkaç gün süren öksürük ve hafif göğüs ağrısı dışında genellikle sorun yapmaz.",
          "Röntgen ışını: Cambridge Üniversite Hastaneleri'ne göre alınan doz, birkaç aylık ya da birkaç yıllık doğal çevresel radyasyona eşdeğerdir ve kansere yol açma riski düşük kabul edilir.",
        ],
      },
      { type: "h2", text: "Embolizasyon mu, ameliyat mı?" },
      {
        type: "table",
        headers: ["", "Embolizasyon", "Mikrocerrahi ameliyat"],
        rows: [
          ["Kim yapar?", "Girişimsel radyolog", "Üroloji uzmanı"],
          [
            "Anestezi",
            "Lokal; bazı merkezlerde sakinleştirici",
            "Genellikle genel; spinal de olabilir",
          ],
          [
            "Kesi",
            "Boyunda ya da kasıkta 3-4 mm'lik giriş",
            "Kasıkta ya da kasığın hemen altında küçük bir kesi",
          ],
          ["Süre", "Yaklaşık 1 saat", "1-3 saat"],
          ["Hastanede kalış", "Aynı gün eve dönüş", "Genellikle günübirlik"],
          ["Tekrarlama (EAU)", "%3-11", "%0,4"],
          [
            "Öne çıkan riskler",
            "İşlemin tamamlanamaması, koilin yer değiştirmesi, röntgen ışını",
            "Hidrosel, skrotumda kan toplanması",
          ],
        ],
      },
      {
        type: "p",
        text: "Tablodaki süreler hasta broşürlerinden ve Cleveland Clinic'ten, oranlar Avrupa Üroloji Derneği kılavuzundan alınmıştır; ekipten ekibe değişir.",
      },
      {
        type: "p",
        text: "Hangi yöntemin daha iyi olduğu kesin değildir. 2021 tarihli Cochrane derlemesine göre ameliyatın embolizasyondan daha iyi ya da daha kötü olup olmadığı, gebelik ve tekrarlama açısından belirsizdir (düşük kesinlikte kanıt). EAU'nun aktardığı bir meta-analizde tekrarlama ve toplam yan etki oranları ameliyat ile damar içinden kapatma yöntemlerinde benzer bulunmuştur; hidrosel ameliyattan sonra, testis ve epididim iltihabı ise damar içinden kapatmadan sonra daha sık görülmüştür. Mikrocerrahiyle karşılaştırıldığında embolizasyonda daha yüksek tekrarlama oranları da bildirilmiştir.",
      },
      {
        type: "p",
        text: "Embolizasyonun öne çıkan yanı, büyük bir kesi gerektirmemesi ve iyileşmenin hızlı olmasıdır. EAU çocuk ürolojisi kılavuzu da yöntemin daha az girişimsel olduğunu ve genel anestezi gerektirmeyebileceğini, ancak röntgen ışını yükü getirdiğini belirtir. Size hangi yöntemin uygun olduğunu üroloji uzmanınızla konuşun; ameliyat yöntemleri için [varikosel ameliyatı](/varikosel-ameliyati) sayfasına bakın.",
      },
      { type: "h2", text: "Embolizasyon sperm değerlerini ve gebeliği etkiler mi?" },
      {
        type: "p",
        text: "Cochrane derlemesine göre varikoselin cerrahi ya da radyolojik tedavisi, tedavi görmeyen çiftlere göre gebelik olasılığını artırabilir; canlı doğum üzerindeki etkisi ise belirsizdir. NICE, çocuk sahibi olmaya çalışan ve sperm değerleri düşük erkeklerde iki tedavinin de düşünülebileceğini belirtir.",
      },
      {
        type: "p",
        text: "Kanıtlar tek yönlü değildir: EAU'nun aktardığı bir alt grup analizinde ameliyat, tedavi edilmeyen gruba göre gebelik oranını ve sperm yoğunluğunu anlamlı şekilde artırmış, aynı etki radyolojik tedavi için gösterilememiştir. Sperm değerlerindeki düzelme aylar sürer; ayrıntılar için [varikosel ve kısırlık](/varikosel-ve-kisirlik) sayfasına bakın.",
      },
      { type: "h2", text: "Embolizasyondan önce sorulabilecek sorular" },
      {
        type: "ul",
        items: [
          "Benim için embolizasyon mu, ameliyat mı daha uygun, neden?",
          "Hangi damardan (boyun ya da kasık) girilecek, sakinleştirici verilecek mi?",
          "Bu merkezde işlemin tamamlanamama ve tekrarlama oranı nedir?",
          "Kan sulandırıcı ilacımı ne zaman bırakmalı, ne zaman yeniden başlamalıyım?",
          "Ne zaman araç kullanabilir, işe ve spora dönebilirim?",
          "Kontrol ultrasonu ve sperm analizi ne zaman yapılacak?",
        ],
      },
    ],
  },
  {
    slug: "varikosel-ameliyati-sonrasi",
    navTitle: "Ameliyat sonrası",
    title: "Varikosel Ameliyatı Sonrası: İyileşme, Spor ve Kontroller",
    description:
      "Varikosel ameliyatı sonrası ağrı ve şişlik ne kadar sürer, ne zaman işe, spora ve cinsel ilişkiye dönülür, hangi belirtide doktor aranır?",
    published: "2026-11-07",
    updated: "2026-12-17",
    h1: "Varikosel ameliyatı sonrası iyileşme",
    lead: "Varikosel ameliyatı ve embolizasyon çoğunlukla günübirlik yapılır ve iyileşme genellikle hızlıdır: Çoğu kişi birkaç gün içinde işine döner, ağır kaldırmaya ve yoğun spora ise iki-üç hafta ara verir. Aşağıdakiler İngiliz ve Amerikan hasta bilgilendirme metinlerinden derlenmiş genel bilgilerdir. Ameliyatı yapan ekibin size özel önerileri her zaman önceliklidir.",
    summary:
      "İyileşme takvimi, ağrı ve şişlik, duş, işe, spora ve cinsel ilişkiye dönüş, hidrosel, kontrol sperm analizi.",
    sources: [
      "bausOpen",
      "clevelandVx",
      "cuhLap",
      "rbhEmbo",
      "taysideEmbo",
      "mwlEmbo",
      "eauSrh",
      "eauPaed",
      "medlineplusTesticlePain",
    ],
    related: ["varikosel-ameliyati", "varikosel-embolizasyonu", "varikosel-ve-kisirlik"],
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
            "Morarma 3-4 haftada geçer; şişlik 6-8 haftaya, kasıktaki hassasiyet 6 haftaya kadar sürebilir.",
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
      { type: "h2", text: "Ameliyat günü ve eve dönüş" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre ameliyattan sonra uyanma odasında izlenirsiniz; anesteziye bağlı bulantı olursa ilaç verilir. Çoğu kişi birkaç saat sonra eve döner; laparoskopiden sonra Cambridge Üniversite Hastaneleri'nde ortalama kalış bir gündür. Eve sizi bir yakınınızın götürmesi gerekir; ilk bir-iki gün yanınızda birinin olması da önerilir.",
      },
      {
        type: "p",
        text: "BAUS, taburcu olmadan önce ameliyatın planlandığı gibi geçip geçmediğini, evde neleri yapıp neleri yapamayacağınızı, sonraki adımı ve günlük işlere ne zaman dönebileceğinizi sormanızı önerir. Sigara içiyorsanız bilmeniz gereken bir konu: BAUS'a göre sigara, ameliyattan sonra sorun çıkma olasılığını artırır.",
      },
      { type: "h2", text: "İlk günler" },
      {
        type: "ul",
        items: [
          "Kasıkta ve skrotumda birkaç gün süren şişlik ve morarma beklenen bir durumdur.",
          "Buzu bir beze sarıp seferde 10 dakikaya kadar uygulayabilir, gün içinde tekrarlayabilirsiniz. Buzu doğrudan cilde koymayın.",
          "Destekleyici iç çamaşırı, suspansuar ya da dar bir bisiklet taytı rahatlık sağlar.",
          "Ağrı için parasetamol ya da ibuprofen gibi basit ağrı kesiciler çoğu zaman yeterlidir; doktorunuzun önerisine uyun.",
          "Kabızlık ıkınmanıza yol açabilir. Cleveland Clinic bol su içmeyi ve meyve, sebze gibi lifli besinler yemeyi önerir; gerekirse doktorunuz dışkı yumuşatıcı verebilir.",
        ],
      },
      { type: "h2", text: "Ağrı ne kadar sürer?" },
      {
        type: "p",
        text: "İlk günlerdeki ağrı genellikle basit ağrı kesicilerle geçer. Cleveland Clinic'e göre kasıktaki hassasiyet altı haftaya kadar sürebilir. BAUS'a göre yaklaşık 10 hastadan birinde, bağlanan damarlardaki pıhtı ve hafif iltihaplanmaya bağlı olarak ameliyattan birkaç gün sonra başlayan ve birkaç hafta süren bir ağrı görülür. Laparoskopiden sonra omuz ucunda geçici ağrı ve karında şişkinlik sık görülür. Embolizasyondan sonraki kasık ya da skrotum ağrısı çoğunlukla iki hafta içinde geçer.",
      },
      {
        type: "p",
        text: "Ağrı gün geçtikçe artıyorsa ameliyatı yapan ekibi arayın. Ameliyatın varikosel ağrısını ne kadar geçirdiği için [ameliyat ağrıyı geçirir mi?](/varikosel-agrisi#ameliyat-agriyi-gecirir-mi) bölümüne bakın.",
      },
      { type: "h2", text: "Şişlik ve morarma ne zaman geçer?" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre kasık ve skrotumdaki morarma genellikle üç-dört haftada geçer; şişlik altı-sekiz haftaya kadar sürebilir. BAUS'a göre 2 ile 10 hastadan birinde skrotumda birkaç gün süren bir şişlik ve ameliyattan birkaç gün sonra yaradan berrak, sarı bir sıvı sızması görülür. Şişlik, morarma ya da ağrı gün geçtikçe artıyorsa ekibinizi arayın: Testis çevresinde kan toplanması (hematom) 10 ile 50 hastadan birinde görülür ve ameliyatla boşaltılması gerekebilir.",
      },
      { type: "h2", text: "Duş ve yara bakımı" },
      {
        type: "ul",
        items: [
          "Cleveland Clinic yara çevresini temiz tutmayı ve pansumanı değiştirmeden önce ellerinizi su ve sabunla yıkamayı önerir.",
          "Küvet banyosu ve yüzmeden kaçının; yara çevresini duşta nazikçe temizleyin. Duşa ne zaman girebileceğinizi ameliyatı yapan ekip söyler.",
          "Kendiliğinden eriyen dikişler genellikle 2-3 haftada kaybolur, alınmaları gerekmez.",
          "Embolizasyondan sonra giriş yerini 24-48 saat kuru tutun; sonrasında normal şekilde yıkanabilirsiniz.",
        ],
      },
      { type: "h2", text: "İşe dönüş" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre çoğu kişi birkaç gün içinde işine ya da okuluna döner. BAUS'a göre kendinizi rahat hissettiğinizde ve hekiminiz iyileşmenizden memnun olduğunda işe dönebilirsiniz. İşiniz ağır kaldırma ya da yoğun fiziksel çaba gerektiriyorsa daha uzun beklemeniz gerekebilir; dönüş zamanını ekibinizle konuşun. Embolizasyondan sonra günlük işlerin çoğuna 24 saat içinde dönülebilir.",
      },
      { type: "h2", text: "Ne zaman araç kullanılır?" },
      {
        type: "p",
        text: "Ameliyat günü eve kendiniz araç kullanarak dönmeyin; Cleveland Clinic'e göre sizi bir yakınınızın götürmesi gerekir. BAUS'a göre daha sonra araç kullanmaya hazır olup olmadığınızdan siz sorumlusunuz. Embolizasyondan sonra hastanelerin önerileri farklıdır: Royal Berkshire, yalnızca lokal anestezi verildiyse, ağrınız kontrol altındaysa ve acil fren yapabiliyorsanız dört saat sonra araç kullanılabileceğini söyler; NHS Tayside 24 saat beklemeyi, Mersey and West Lancashire ise işlem günü araç kullanmamayı önerir.",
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
        text: "Embolizasyondan sonra da varikoselde belirgin bir farkın görülmesi birkaç ay sürebilir; şişliğin hemen inmemesi beklenen bir durumdur. Embolizasyondan sonraki günler için [işlemden sonra](/varikosel-embolizasyonu#islemden-sonra) bölümüne bakın.",
      },
      { type: "h2", text: "Ameliyattan sonra hidrosel olur mu?" },
      {
        type: "p",
        text: "Olabilir, ama mikrocerrahide seyrektir. Hidrosel, testis çevresinde sıvı birikmesidir ve ameliyattan aylar sonra ortaya çıkabilir. BAUS'a göre kasıktan yapılan ameliyattan sonra 50 ile 250 hastadan birinde görülür. Avrupa Üroloji Derneği'nin derlediği oranlar yönteme göre çok farklıdır: mikrocerrahide yüzde 0,44, kasıktan açık ameliyatta yüzde 7,3, laparoskopide yüzde 7 ile 43. EAU çocuk ürolojisi kılavuzuna göre lenf damarlarını koruyan teknikler hidrosel riskini belirgin şekilde azaltır.",
      },
      {
        type: "p",
        text: "MedlinePlus'a göre skrotumda yeni bir şişlik ya da yumru fark ederseniz gecikmeden doktorunuza başvurmalısınız. Hidroselin belirtileri için [varikosel, fıtık ve hidrosel farkı](/varikosel-fitik-hidrosel-farki) sayfasına bakın.",
      },
      { type: "h2", text: "Ameliyattan sonra testis küçülür mü?" },
      {
        type: "p",
        text: "Seyrek de olsa olabilir. BAUS'a göre ameliyat testisin kan akımını etkilerse 50 ile 250 hastadan birinde testiste hasar ya da küçülme görülür; bu risk, ameliyat sırasında Doppler ultrasonla testis atardamarının bulunup korunmasıyla en aza indirilebilir. Gençlerde ise tersine, tedaviden sonra küçük kalan testisin çoğu zaman büyüme açığını kapattığı bildirilmiştir; ayrıntılar için [tedaviden sonra testis büyür mü?](/ergenlerde-varikosel#tedaviden-sonra-testis-buyur-mu) bölümüne bakın.",
      },
      { type: "h2", text: "Hangi durumlarda doktorunuzu aramalısınız?" },
      {
        type: "ul",
        items: [
          "38 derece ve üzerinde ateş, titreme ya da ateşle birlikte baş ağrısı",
          "Yarada artan kızarıklık, sıcaklık, zonklama ya da renkli akıntı",
          "Yaradan kötü koku gelmesi ya da dikiş yerinin açılması",
          "Gün geçtikçe artan şişlik, morarma ya da ağrı",
          "Bastırmaya rağmen durmayan ya da yoğun kanama",
        ],
      },
      {
        type: "warn",
        text: "Embolizasyondan sonra göğüs ağrısı olursa beklemeden 112'yi arayın ya da acil servise başvurun. Çok nadir de olsa koil yerinden oynayabilir.",
      },
      { type: "h2", text: "Kontroller ve sperm analizi" },
      {
        type: "p",
        text: "Kısırlık nedeniyle tedavi olduysanız ilk kontrol sperm analizi genellikle üç ay sonra yapılır; sperm değerlerinde düzelmenin görülmesi en az bu kadar sürer. Avrupa Üroloji Derneği'ne göre düzelme ortalama iki sperm üretim döngüsü içinde ortaya çıkar, doğal gebelik çoğunlukla ameliyattan 6-12 ay sonra gerçekleşir. Gebelik planı için [ameliyattan sonra ne zaman hamile kalınır?](/varikosel-ve-kisirlik#ameliyattan-sonra-ne-zaman-hamile-kalinir) bölümüne bakın.",
      },
      {
        type: "p",
        text: "Kontrol zamanı hastaneye göre değişir. Örneğin Cambridge Üniversite Hastaneleri laparoskopiden sonraki kontrolü 6-12 hafta içinde, Royal Berkshire embolizasyondan sonraki kontrol ultrasonunu 4-8 hafta içinde planlar.",
      },
      { type: "h2", text: "Varikosel tekrarlar mı?" },
      {
        type: "p",
        text: "Bazı hastalarda tekrarlayabilir. Oran yönteme göre değişir ve en düşük oranlar mikrocerrahide bildirilmiştir; rakamlar için [yöntemlerin karşılaştırması](/varikosel-ameliyati#yontemlerin-karsilastirmasi) bölümüne bakın. BAUS'a göre mikrocerrahiden sonra varikoselin geçmemesi 10 ile 50 hastadan birinde görülür; cerrahınıza kendi sonuçlarını sorabilirsiniz. Cleveland Clinic'e göre ameliyatın sonuçları genellikle kalıcıdır.",
      },
      {
        type: "p",
        text: "Ameliyattan sonra sperm değerleri düzelmezse kalan ya da tekrarlayan varikoseli görmek için Doppler ultrason yapılabilir. Tekrarlama durumunda embolizasyon ya da yeniden ameliyat seçenek olabilir.",
      },
      { type: "h2", text: "Taburcu olmadan önce sorulabilecek sorular" },
      {
        type: "ul",
        items: [
          "Ameliyat planlandığı gibi geçti mi, tam olarak ne yapıldı?",
          "Evde neleri yapabilirim, nelerden kaçınmalıyım?",
          "Hangi ağrı kesiciyi, ne kadar süre kullanmalıyım?",
          "Ne zaman duş alabilir, işe, spora ve cinsel ilişkiye dönebilirim?",
          "Kontrol randevum ve kontrol sperm analizim ne zaman?",
          "Bir sorun olursa kimi, hangi numaradan arayacağım?",
        ],
      },
      {
        type: "p",
        text: "Bu sorular, BAUS'un taburcu olmadan önce konuşulmasını önerdiği konulardan uyarlanmıştır.",
      },
    ],
  },
  {
    slug: "varikosel-ve-kisirlik",
    navTitle: "Varikosel ve kısırlık",
    title: "Varikosel Kısırlık Yapar mı? Sperm ve Gebeliğe Etkisi",
    description:
      "Varikosel her erkekte kısırlık yapmaz. Kimlere tedavi önerilir, ameliyattan sonra gebelik ne zaman olur, sperm değerleri ve tüp bebek.",
    published: "2026-11-07",
    updated: "2026-12-17",
    condition: {
      typicalTest: ["Sperm analizi"],
      possibleComplication: "Sperm değerlerinde bozulma ve erkek kısırlığı",
    },
    h1: "Varikosel ve kısırlık",
    lead: "Varikosel, erkek kaynaklı kısırlığın tedavi edilebilir nedenlerinden biridir. Ancak varikoseli olan erkeklerin çoğu çocuk sahibi olabilir. Tedavi kararını varikoselin muayeneyle hissedilip hissedilmediği, sperm değerleri ve kadın partnerin durumu birlikte belirler.",
    summary:
      "Sperm değerlerine etkisi, kimlere tedavi önerilir, ameliyattan sonra gebelik ne zaman, tüp bebek ve DNA hasarı.",
    sources: ["eauSrh", "aua", "asrmPart2", "nice", "cochraneVx2021"],
    related: ["varikosel-ameliyati", "varikosel-ameliyati-sonrasi", "varikosel-tanisi"],
    blocks: [
      { type: "h2", text: "Her varikosel kısırlık yapar mı?" },
      {
        type: "p",
        text: "Hayır. Varikoseli olan erkeklerin çoğu çocuk sahibi olabilir. Buna karşılık kısırlık nedeniyle başvuran erkeklerde varikosel belirgin şekilde daha sık görülür. Avrupa Üroloji Derneği'ne (EAU) göre varikosel:",
      },
      {
        type: "ul",
        items: [
          "erkeklerin yaklaşık yüzde 15'inde,",
          "sperm analizi bozuk çıkan erkeklerin yüzde 25'inde,",
          "kısırlık nedeniyle başvuran erkeklerin yüzde 35-40'ında görülür.",
        ],
      },
      {
        type: "p",
        text: "Hiç çocuğu olmayan erkeklerde (birincil kısırlık) bu oran yüzde 35-44, daha önce çocuğu olup sonra çocuk sahibi olamayan erkeklerde (ikincil kısırlık) yüzde 45-81 olarak bildirilmiştir. Varikoselin derecesi ve yaş arttıkça sperm değerleri kötüleşme eğilimindedir.",
      },
      { type: "h2", text: "Varikosel sperm üretimini nasıl etkiler?" },
      {
        type: "p",
        text: "Varikoselin doğurganlığı tam olarak nasıl azalttığı bilinmiyor. EAU'ya göre testis ısısının artması, dokunun yeterince oksijen alamaması ve geri akan kandaki zararlı maddeler testis işlevini bozabilir. Bu etkiler oksidatif stresi ve sperm DNA'sındaki hasarı artırır. Sonuçta sperm sayısı, hareketi ve şekli olumsuz etkilenebilir.",
      },
      { type: "h2", text: "Sperm analizinde hangi değerlere bakılır?" },
      {
        type: "p",
        text: "Sperm analizinde menideki sperm sayısı, hareketi ve şekli değerlendirilir. EAU kılavuzunda yer alan Dünya Sağlık Örgütü (DSÖ) 2021 alt referans değerleri şöyledir:",
      },
      {
        type: "table",
        headers: ["Ölçüm", "Alt referans değeri"],
        rows: [
          ["Meni hacmi", "1,4 mL"],
          ["Toplam sperm sayısı", "39 milyon"],
          ["Sperm yoğunluğu", "mL'de 16 milyon"],
          ["Toplam hareketli sperm", "Yüzde 42"],
          ["İleri doğru hareketli sperm", "Yüzde 30"],
          ["Canlı sperm", "Yüzde 54"],
          ["Normal şekilli sperm", "Yüzde 4"],
        ],
      },
      {
        type: "p",
        text: "Bu değerler 12 ülkeden yaklaşık 3.500 erkeğin sonuçlarına dayanır; bu erkeklerin eşleri, denemeye başladıktan sonraki 12 ay içinde doğal yolla gebe kalmıştır. Tablodaki sayılar bu erkeklerin en düşük yüzde 5'lik dilimidir. EAU'ya göre bu sınırlar doğurgan ile kısır erkeği birbirinden ayırmaz; tek bir değer de kısırlık tanısı koydurmaz. Sonuç normalse tek analiz yeterlidir, en az iki analizde bozuk çıkarsa ileri değerlendirme yapılır. Muayene, ultrason ve hormon testleri için [varikosel tanısı](/varikosel-tanisi) sayfasına bakın.",
      },
      { type: "h2", text: "Kılavuzlara göre kimlere tedavi önerilir?" },
      {
        type: "p",
        text: "Avrupa, Amerikan ve İngiliz kılavuzları aynı noktada buluşur: Tedavi, muayeneyle hissedilen (klinik) varikoseli olan, sperm değerleri bozuk olan ve çocuk sahibi olmaya çalışan erkeklerde düşünülür.",
      },
      {
        type: "table",
        headers: ["Kılavuz", "Ne öneriyor?"],
        rows: [
          [
            "Avrupa Üroloji Derneği (EAU)",
            "Muayeneyle hissedilen varikoseli, bozuk sperm değerleri ve başka açıklaması olmayan kısırlığı olan erkeklerde, kadın partnerin yumurtalık rezervi iyiyse tedavi (güçlü öneri). Sperm analizi normal olan erkeklerde ve yalnızca ultrasonla görülen (subklinik) varikoselde tedavi yok (güçlü öneri).",
          ],
          [
            "Amerikan Üroloji Derneği ve Amerikan Üreme Tıbbı Derneği (AUA/ASRM)",
            "Çocuk sahibi olmaya çalışan, elle hissedilen varikoseli, kısırlığı ve bozuk sperm değerleri olan erkeklerde ameliyat düşünülmeli; menisinde hiç sperm olmayan (azospermik) erkekler bu öneriye dahil değil. Yalnızca görüntülemeyle saptanan, elle hissedilmeyen varikoselde ameliyat önerilmez (güçlü öneri).",
          ],
          [
            "NICE (İngiltere, 2026)",
            "Muayeneyle saptanan varikoseli olan, doğal yolla çocuk sahibi olmaya çalışan ve sperm değerleri düşük erkeklerde, kadın partnerin doğurganlık durumu da göz önüne alınarak radyolojik ya da cerrahi tedavi düşünülebilir.",
          ],
        ],
      },
      {
        type: "p",
        text: "Kadın partnerin yaşı ve yumurtalık rezervi kararı etkiler. AUA/ASRM'ye göre varikosel tedavisi tüp bebek gibi yöntemleri en az altı ay geciktirir; zaman kısıtlıysa yardımcı üreme yöntemleri doğrudan tercih edilebilir. Bu yüzden değerlendirme çift olarak yapılmalıdır.",
      },
      { type: "h2", text: "Tedavi gebelik şansını ne kadar artırır?" },
      {
        type: "p",
        text: "Sonuç garanti değildir. 2021 tarihli Cochrane derlemesi (48 çalışma, 5.384 katılımcı) tedavi edilmeyen ya da tedavisi geciktirilen çiftlerde gebelik olasılığını yaklaşık yüzde 21, tedaviden sonra yüzde 22 ile 48 arasında hesaplamıştır; bu kanıtın kesinliği düşüktür. Tedavinin canlı doğum oranını artırıp artırmadığı ise belirsizdir: Bu soruyu yalnızca iki çalışma (204 kişi) incelemiş ve sonuçları farklı yönde çıkmıştır.",
      },
      {
        type: "p",
        text: "EAU'ya göre tedavi, sperm değerleri bozuk erkeklerde gebelik oranını ve sperm yoğunluğunu artırabilir; sperm hareketi ve şekli üzerindeki yararı daha az nettir. Yüksek dereceli varikosellerde düzelme daha belirgindir. Ameliyat yöntemlerine göre gebelik oranları için [ameliyattan sonra çocuk olur mu?](/varikosel-ameliyati#ameliyattan-sonra-cocuk-olur-mu) bölümüne bakın.",
      },
      { type: "h2", text: "Ameliyattan sonra ne zaman hamile kalınır?" },
      {
        type: "p",
        text: "Hemen değil. EAU'ya göre sperm değerlerindeki düzelme ortalama iki sperm üretim döngüsü içinde ortaya çıkar; doğal yolla gebelik çoğunlukla ameliyattan 6 ile 12 ay sonra gerçekleşir. Bu yüzden ilk kontrol sperm analizi genellikle üç ay sonra yapılır. Ayrıntılar: [kontroller ve sperm analizi](/varikosel-ameliyati-sonrasi#kontroller-ve-sperm-analizi).",
      },
      { type: "h2", text: "Tüp bebekten önce varikosel tedavisi" },
      {
        type: "p",
        text: "Tüp bebek ya da mikroenjeksiyon (ICSI) planlanan çiftlerde varikosel tedavisinin yeri tartışmalıdır. EAU'nun aktardığı, dört geriye dönük çalışmayı ve 870 mikroenjeksiyon denemesini birleştiren bir meta-analizde, mikroenjeksiyondan önce varikosel ameliyatı olan erkeklerin eşlerinde gebelik ve canlı doğum oranları daha yüksek bulunmuştur. EAU kanıtları, tedavinin yardımcı üreme yöntemlerinin sonuçlarını iyileştirebileceği düzeyinde değerlendirir.",
      },
      {
        type: "p",
        text: "Karar verirken ameliyatın tüp bebeği en az altı ay geciktireceği ve kadın partnerin yaşı göz önüne alınır.",
      },
      { type: "h2", text: "Sperm DNA hasarı" },
      {
        type: "p",
        text: "Varikosel, sperm DNA'sındaki hasarın (DNA fragmantasyonu) artmasıyla ilişkilidir. EAU'nun aktardığı ve 1.070 erkeği kapsayan bir meta-analizde DNA hasarı ameliyattan sonra azalmış; azalma, başlangıçta hasarı yüksek olanlarda daha belirgin bulunmuştur.",
      },
      {
        type: "p",
        text: "EAU, DNA hasarı yüksek olan ve kısırlığının başka açıklaması bulunmayan ya da tüp bebek denemeleri başarısız olan erkeklerde ameliyatın düşünülebileceğini belirtir; tekrarlayan düşükler, embriyonun gelişmemesi ya da tutunmaması da buna dahildir. Bu zayıf bir öneridir. NICE ise sperm DNA bütünlüğünü düzeltmek için takviye, antioksidan ya da ilaç önermez.",
      },
      { type: "h2", text: "Spermsiz erkekte (azospermi) varikosel" },
      {
        type: "p",
        text: "Menide hiç sperm bulunmayan ve bunun nedeni bir tıkanıklık olmayan erkeklerde (tıkanıklığa bağlı olmayan azospermi) kılavuzlar farklı vurgular yapar. EAU'nun aktardığı meta-analizlerde varikosel ameliyatından sonra bu erkeklerin yaklaşık yüzde 44'ünün (çalışmalara göre yüzde 21-55) menisinde sperm görülmüştür. EAU'ya göre kanıtın kalitesi düşüktür ve risk ile yarar hastayla ayrıntılı konuşulmalıdır.",
      },
      {
        type: "p",
        text: "AUA/ASRM, bu konuda kontrol gruplu ve yüksek kaliteli çalışma olmadığını vurgular. Aktardığı bir çalışmada ameliyattan sonra cerrahi sperm aramaya gerek bırakmayacak kadar hareketli sperm yalnızca erkeklerin yüzde 9,6'sında görülmüştür. Kılavuza göre bu çiftlere, tüp bebekten önce varikosel tedavisini destekleyen kesin bir kanıt olmadığı anlatılmalıdır.",
      },
      { type: "h2", text: "Varikosel testosteronu düşürür mü?" },
      {
        type: "p",
        text: "EAU'ya göre varikoseli ve düşük testosteronu (hipogonadizm) olan erkekler tedaviden yararlanabilir. 712 erkeği kapsayan bir meta-analizde testosteron düzeyi ameliyattan sonra ortalama 34 ng/dL yükselmiş; testosteronu düşük olanlarda tedavi edilmeyenlere göre fark ortalama 106 ng/dL bulunmuştur. EAU bu sonuçların dikkatle yorumlanması gerektiğini ve tam yararın ileriye dönük randomize çalışmalarla doğrulanması gerektiğini belirtir.",
      },
      { type: "h2", text: "Vitamin ve takviyeler işe yarar mı?" },
      {
        type: "p",
        text: "Antioksidan ve vitamin takviyelerinin varikosele bağlı kısırlıktaki yararı belirsizdir ve hiçbiri varikoseli düzeltmez. Çalışmalar ve kılavuzların görüşü için [vitaminler, çinko ve antioksidanlar](/varikosel-bitkisel-tedavi#vitaminler-cinko-ve-antioksidanlar) bölümüne bakın.",
      },
      { type: "h2", text: "Ne zaman doktora başvurmalı?" },
      {
        type: "p",
        text: "EAU'ya göre kısırlık, düzenli ve korunmasız ilişkiye rağmen 12 ay içinde gebelik olmamasıdır. Bu süre dolduysa çift birlikte değerlendirilmelidir; erkekte muayene ve sperm analizi yapılır. Çocuk isteğinden bağımsız olarak varikosele bağlı ağrı ya da testiste küçülme varsa da bir üroloji uzmanına başvurun.",
      },
    ],
  },
  {
    slug: "ergenlerde-varikosel",
    navTitle: "Ergenlerde varikosel",
    title: "Ergenlerde Varikosel: Takip ve Ne Zaman Tedavi Gerekir?",
    description:
      "Varikosel ergenlerin yüzde 14-20'sinde görülür. Gençlerde nasıl takip edilir, hangi durumda tedavi önerilir, tedaviden sonra testis büyür mü?",
    published: "2026-11-07",
    updated: "2026-12-17",
    condition: {
      typicalTest: ["Ayakta fizik muayene", "Testis hacmi ölçümü", "Renkli Doppler ultrason"],
      possibleComplication: "Varikosel tarafındaki testisin büyümesinde geri kalma",
    },
    h1: "Ergenlerde ve gençlerde varikosel",
    lead: "Varikosel çoğunlukla ergenlikte ortaya çıkar ve gençlerin yüzde 14-20'sinde görülür. Çoğu tedavi gerektirmez. En önemli konu, varikosel tarafındaki testisin normal büyüyüp büyümediğinin düzenli olarak izlenmesidir.",
    summary:
      "Ne kadar sık, nasıl takip edilir, hangi durumda tedavi önerilir, tedaviden sonra testis büyür mü?",
    sources: ["eauPaed", "eauSrh", "medlineplus"],
    related: ["varikosel-tanisi", "varikosel-tedavisi", "varikosel-ve-spor"],
    blocks: [
      { type: "h2", text: "Ergenlerde ne kadar sık görülür?" },
      {
        type: "p",
        text: "Avrupa Üroloji Derneği (EAU) çocuk ürolojisi kılavuzuna göre varikosel 10 yaşından küçük çocuklarda seyrektir, ergenliğin başlamasıyla sıklaşır ve ergenlerin yüzde 14-20'sinde görülür; yetişkinlerdeki sıklık da benzerdir. Varikosellerin yüzde 78-93'ü sol taraftadır. Sağ taraftaki varikosel genellikle iki taraflı varikoselin parçasıdır, tek başına nadiren görülür.",
      },
      { type: "h2", text: "Neden ergenlikte ortaya çıkar?" },
      {
        type: "p",
        text: "Ergenlikte vücut hızla büyür ve testislere giden kan miktarı artar. Kılavuza göre varikosel bu dönemde gelişir, ama mekanizma tam olarak anlaşılmamıştır; genetik etkenler de rol oynayabilir. Sol testis toplardamarının sol böbrek toplardamarına açılması, varikoselin neden çoğunlukla solda görüldüğünü açıklar. Nedenler için [varikosel neden olur?](/varikosel-nedenleri) sayfasına bakın.",
      },
      { type: "h2", text: "Nasıl fark edilir?" },
      {
        type: "p",
        text: "Ergenlerdeki varikosel çoğunlukla belirti vermez. Kılavuza göre genellikle gencin ya da ailesinin fark etmesiyle ya da çocuk doktorunun rutin muayenesinde ortaya çıkar. Skrotumda yumuşak, kıvrımlı bir şişlik, ayakta kalınca artan bir ağırlık hissi ya da iki testis arasında boyut farkı fark edilebilir. Belirtiler için [varikosel belirtileri](/varikosel-belirtileri) sayfasına bakın.",
      },
      { type: "h2", text: "Muayene ve ultrason" },
      {
        type: "p",
        text: "Doktor genci ayakta muayene eder, ıkınmasını ister ve varikoseli üç dereceye ayırır; iki testisin büyüklüğünü de karşılaştırır. Kılavuz, testis hacminin ve toplardamarlardaki geri akışın yatarken, ayakta ve ıkınırken skrotum ultrasonuyla değerlendirilmesini önerir (güçlü öneri). Testis hacmi, orşidometre adı verilen bir ölçüm aletiyle de ölçülebilir.",
      },
      {
        type: "p",
        text: "Ergenlik öncesi çocuklarda ve yalnızca sağ tarafta görülen varikoselde, karın arka duvarındaki bir kitleyi dışlamak için karın ultrasonu da yapılır (güçlü öneri). Tetkikler için [varikosel tanısı](/varikosel-tanisi) sayfasına bakın.",
      },
      { type: "h2", text: "Testis büyümesi nasıl izlenir?" },
      {
        type: "p",
        text: "Kılavuza göre ergenlerde bir testisin diğerinden 2 mL'den ya da yüzde 20'den fazla küçük olması, testisin küçük kaldığını (hipotrofi) gösterir. Ancak ergenlikte iki testis her zaman aynı hızda büyümez; sağlıklı gençlerin önemli bir kısmında da geçici bir fark görülebilir. Bu yüzden farkın, altı ay arayla yapılan iki kontrolde de sürdüğünün doğrulanması gerekir.",
      },
      { type: "h2", text: "Sperm analizi gençlerde neden her zaman yapılmaz?" },
      {
        type: "p",
        text: "Sperm analizi testis işlevini değerlendirmeye yardımcı olur, ama Dünya Sağlık Örgütü'nün referans değerleri ergenlik öncesi gençler için hazırlanmamıştır. Kılavuza göre bu yaşta bozuk çıkan sonuçların kendiliğinden düzeldiği de görülmüştür; ayrıca sperm örneği vermek gençler için kültürel ve etik açıdan zor olabilir. Bu nedenle sperm analizi genellikle ergenliğin son dönemindeki gençlere önerilir.",
      },
      { type: "h2", text: "Varikosel gençlerde testise zarar verir mi?" },
      {
        type: "p",
        text: "Bazı gençlerde verebilir. EAU çocuk ürolojisi kılavuzunun aktardığı çalışmalarda 2. ve 3. derece varikoseli olan hastaların yüzde 70'inde sol testis hacminde azalma bulunmuştur. Varikoselin şiddeti arttıkça hormon düzeyleri ve sperm kalitesi daha çok etkilenir. Kılavuza göre varikoseli olan gençlerin yaklaşık yüzde 20'sinde ileride doğurganlık sorunu ortaya çıkar ve varikoselin olumsuz etkisi zamanla artar.",
      },
      {
        type: "p",
        text: "Yine de çoğu genç ileride çocuk sahibi olabilir. EAU'nun yetişkin kılavuzu, varikoseli olan ergenlerin çoğunun ileride gebelik sağlamakta sorun yaşamadığını ve bu yüzden gereğinden fazla tedavi riskinin yüksek olduğunu vurgular.",
      },
      { type: "h2", text: "Erken tedavi daha mı iyi?" },
      {
        type: "p",
        text: "Kılavuza göre çocukluk ya da ergenlik döneminde yapılan tedavinin, daha sonra yapılan ameliyattan daha iyi bir sonuç verdiğine dair kanıt yoktur; erken tanı, hemen tedavi gerektiği anlamına gelmez. Ergenlikte tarama yapıp varikoseli tedavi etmenin doğurganlığı ve baba olma şansını korumadaki yararı da tartışmalıdır.",
      },
      { type: "h2", text: "Hangi durumlarda tedavi önerilir?" },
      {
        type: "p",
        text: "EAU çocuk ürolojisi kılavuzunun güçlü önerisi tek bir durum içindir: altı ay arayla yapılan iki kontrolde de doğrulanan, kalıcı olarak küçük kalmış bir testis (iki testis arasında 2 mL'den ya da yüzde 20'den fazla fark). Bu durumda gence ve ailesine bilgi verilmesi ve ameliyat önerilmesi gerekir.",
      },
      {
        type: "p",
        text: "Kılavuz, şu durumlarda tedavinin kişiye göre düşünülebileceğini belirtir (zayıf öneri):",
      },
      {
        type: "ul",
        items: [
          "Ağrı gibi şikayet yapan varikosel. Ağrı varikosellerin yüzde 2-10'unda görülür; gence ve ailesine, ameliyattan sonra ağrının yaklaşık beş hastadan birinde sürebileceği anlatılmalıdır.",
          "Doğurganlığı etkileyebilecek ek bir testis sorunu, örneğin diğer testiste bir sorun bulunması",
          "İki taraflı ve muayeneyle hissedilen varikosel",
          "Ergenliğin son dönemindeki gençlerde sperm analizinin bozuk çıkması",
          "Skrotumdaki şişliğe bağlı görünüm kaygısı",
        ],
      },
      {
        type: "p",
        text: "Fiziksel ya da psikolojik rahatsızlık yaratan büyük bir varikoselin onarımı da düşünülebilir. Bunların dışındaki varikoseller, güvenilir bir sperm analizi yapılabilecek yaşa kadar izlenir.",
      },
      { type: "h2", text: "Gençlerde tedavi nasıl yapılır?" },
      {
        type: "p",
        text: "Tedavi, genişlemiş testis toplardamarlarının bağlanması ya da damarın içinden kapatılmasıdır. Kılavuz, ameliyatta mikroskop ya da laparoskopi kamerası gibi bir büyütme kullanılmasını önerir (güçlü öneri), çünkü testis atardamarı kasık kanalının iç ağzı düzeyinde yalnızca yarım milimetre çapındadır. Lenf damarlarını koruyan teknikler de güçlü bir öneridir: Lenf damarları kesildiğinde hastaların yüzde 40'ına varan kısmında testis çevresinde sıvı birikmesi (hidrosel) gelişebilir.",
      },
      {
        type: "p",
        text: "Damarın içinden kapatma (embolizasyon ya da skleroterapi) da lenf damarlarını korur. Daha az girişimseldir ve genel anestezi gerektirmeyebilir, ancak röntgen ışını yükü getirir. Ayrıntılar: [varikosel embolizasyonu](/varikosel-embolizasyonu) ve [varikosel ameliyatı](/varikosel-ameliyati).",
      },
      { type: "h2", text: "Tedaviden sonra testis büyür mü?" },
      {
        type: "p",
        text: "Çoğu zaman büyür. Kılavuzun aktardığı bir meta-analizde, tedaviden sonra küçük kalan testisin büyüme açığını kapatma (yakalama büyümesi) oranı ortalama yüzde 76,4 bulunmuştur; bu artışın bir kısmı, lenf damarlarının kesilmesine bağlı ödemden de kaynaklanabilir. Kılavuz panelinin 98 çalışmayı ve 16.130 hastayı kapsayan meta-analizinde, 12 randomize çalışmanın birleşik sonucuna göre tedavi, izlemle karşılaştırıldığında testis hacmini ortalama 1,5 mL artırmış ve sperm yoğunluğunu da anlamlı şekilde yükseltmiştir.",
      },
      {
        type: "p",
        text: "Derlenen çalışmalarda tedavinin başarı oranı (varikoselin kaybolması) yüzde 85 ile 100, komplikasyon oranı yüzde 0 ile 29 arasındadır; en sık komplikasyon hidroseldir. Ağrı, tedaviden sonra hastaların yüzde 90'ından fazlasında geçmiştir. Ancak tedavinin ileride baba olma ve doğurganlık üzerindeki uzun vadeli etkisi bilinmemektedir.",
      },
      { type: "h2", text: "Varikosel tekrarlarsa" },
      {
        type: "p",
        text: "Tekrarlamanın başlıca nedeni, ilk tedavide bağlanmamış kalan toplardamar dallarıdır. Kılavuza göre tekrarlayan varikosel, yalnızca testisler arasındaki fark düzelmiyorsa ya da şikayet sürüyorsa tedavi edilir. Tedavi ameliyatla ya da embolizasyonla yapılabilir; genellikle ilk tedaviden farklı bir yöntemin seçilmesi önerilir.",
      },
      { type: "h2", text: "Aileler için öneriler" },
      {
        type: "ul",
        items: [
          "Kontrol randevularını aksatmayın. Takibin amacı testis büyümesini zamanında değerlendirmektir.",
          "Gençler bu konuyu konuşmaktan çekinebilir. Sakin ve açık bir dil, şikayetlerin zamanında anlatılmasını kolaylaştırır.",
          "Varikosel çoğu zaman spora engel değildir. Ağrı varsa doktorunuza danışın. Sporla ilgili çalışmalar için [varikosel ve spor](/varikosel-ve-spor) sayfasına bakın.",
        ],
      },
    ],
  },
  {
    slug: "kadinlarda-varikosel",
    navTitle: "Kadınlarda varikosel",
    title: "Kadınlarda Varikosel Olur mu? Pelvik Konjesyon Sendromu",
    description:
      "Varikosel erkeklere özgüdür; kadınlarda benzeri yumurtalık toplardamarlarının genişlemesidir. Pelvik konjesyon sendromunun belirtileri, tanısı ve tedavisi.",
    published: "2026-12-17",
    updated: "2026-12-17",
    // Sayfa varikoseli değil, kadınlardaki karşılığını anlatır (seo.js: aboutCondition).
    aboutCondition: {
      name: "Pelvik konjesyon sendromu",
      alternateName: ["Pelvik venöz bozukluk", "Pelvic congestion syndrome", "Pelvic venous disorders"],
    },
    condition: {
      associatedAnatomy: "Yumurtalık (over) ve leğen toplardamarları",
      signOrSymptom: [
        "Altı aydan uzun süren leğen (karın altı) ağrısı",
        "Cinsel ilişki sırasında ve sonrasında artan ağrı",
        "Vulvada ya da uyluklarda varisler",
        "Leğende ağırlık ya da basınç hissi",
      ],
      riskFactor: ["Çok sayıda gebelik ve doğum", "Ailede pelvik ağrı öyküsü", "Bacaklarda varis"],
      typicalTest: ["Ultrason", "MR ya da bilgisayarlı tomografi", "Pelvik venografi"],
      possibleTreatment: ["Over toplardamarı embolizasyonu", "Hormon tedavisi", "Ağrı kesiciler"],
    },
    h1: "Kadınlarda varikosel olur mu?",
    lead: "Varikosel erkeklere özgü bir tanıdır: Testisleri saran toplardamarların genişlemesidir. Kadınlarda buna en çok benzeyen durum, yumurtalık (over) ve leğen kemiği içindeki toplardamarların genişlemesidir. Bu genişleme uzun süren karın altı ağrısına yol açtığında pelvik konjesyon sendromu ya da güncel adıyla pelvik venöz bozukluk denir.",
    summary:
      "Kadınlardaki karşılığı yumurtalık toplardamarlarının genişlemesidir. Belirtileri, tanısı ve tedavisi.",
    sources: [
      "clevelandPcs",
      "merckPevd",
      "champaneria2016",
      "cirsePevd2026",
      "radiopaediaGonadal",
      "whoIcd10I86",
    ],
    related: ["varikosel-nedir", "varikosel-embolizasyonu", "varikosel-belirtileri"],
    blocks: [
      { type: "h2", text: "Kadınlarda varikosel denen durum nedir?" },
      {
        type: "p",
        text: "Varikosel, testislerden kan taşıyan toplardamarların genişlemesidir; bu yüzden yalnızca erkeklerde görülür. Kadınlardaki benzeri, yumurtalıklardan ve leğen kemiği içindeki organlardan kan taşıyan toplardamarlarda ortaya çıkar. Cleveland Clinic'e göre bu damarlardaki kapakçıklar yetersiz kalınca kan geriye akar (reflü); damarlar genişler, kıvrılır ve kanla dolar. Leğende biriken kan ağrıya yol açabilir.",
      },
      {
        type: "p",
        text: "Bu tabloya uzun yıllar pelvik konjesyon sendromu dendi. Merck Manual'a göre güncel tıbbi terim pelvik venöz bozukluktur; bu terim pelvik konjesyon sendromu, May-Thurner sendromu ve fındıkkıran sendromu gibi eski adların yerini almıştır. Dünya Sağlık Örgütü'nün ICD-10 sınıflamasında varikosel I86.1, leğen içi (pelvik) varisler I86.2, vulva varisleri I86.3 koduyla aynı başlık altında yer alır.",
      },
      { type: "h2", text: "Erkeklerdeki varikoselle benzerliği" },
      {
        type: "p",
        text: "İki durumun damar yapısı birbirine benzer. Radiopaedia'ya göre yumurtalıklardan çıkan toplardamarlar da testislerdeki gibi pampiniform pleksus adı verilen bir damar ağı oluşturur. Sol yumurtalık toplardamarı, sol testis toplardamarı gibi sol böbrek toplardamarına açılır; sağdaki ise doğrudan alt ana toplardamara (vena kava) bağlanır. Erkeklerde varikoselin neden çoğunlukla solda görüldüğü için [varikosel nedir?](/varikosel-nedir#neden-cogunlukla-sol-tarafta-gorulur) sayfasına bakın.",
      },
      {
        type: "figure",
        src: "/gorseller/kadinlarda-pelvik-toplardamarlar.svg",
        width: 560,
        height: 540,
        alt: "Şematik çizim: Sol yumurtalık toplardamarı yukarı uzanıp sol böbrek toplardamarına, sağ yumurtalık toplardamarı alt ana toplardamara (vena kava) açılır. Sol yumurtalığın yakınında genişlemiş ve kıvrılmış leğen toplardamarları görülür; altta rahim ve iki yanında yumurtalıklar vardır.",
        caption:
          "Şematik çizim, ölçekli değildir; kişinin sol tarafı görselin sağındadır. Radiopaedia'ya göre sol yumurtalık toplardamarı sol böbrek toplardamarına, sağdaki alt ana toplardamara (vena kava) açılır; testis toplardamarları da aynı şekilde bağlanır. Cleveland Clinic'e göre pelvik konjesyon sendromunda yumurtalık ve leğen toplardamarları genişler ve kıvrılır. Çizimde genişleme örnek olarak yalnızca sol tarafta gösterilmiştir.",
      },
      {
        type: "p",
        text: "Cleveland Clinic'e göre pelvik konjesyon sendromu erkeklerde de görülebilir, ama çok daha nadirdir; erkeklerde sık görülen durum skrotumdaki toplardamarların genişlemesi, yani varikoseldir.",
      },
      { type: "h2", text: "Kimlerde görülür?" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre pelvik konjesyon sendromu en sık 20-45 yaş arasındaki ve birden fazla doğum yapmış kadınlarda görülür. Avrupa Kardiyovasküler ve Girişimsel Radyoloji Derneği'nin (CIRSE) 2026 tarihli belgesine göre pelvik venöz bozukluklar özellikle menopoz öncesi dönemde ve birden fazla doğum yapmış kadınlarda sıktır, ama belirtileri çok çeşitli olduğu için çoğu zaman tanı konmadan kalır. Merck Manual'a göre görülme sıklığı kesin olarak bilinmemektedir.",
      },
      {
        type: "p",
        text: "Cleveland Clinic'in saydığı risk faktörleri şunlardır:",
      },
      {
        type: "ul",
        items: [
          "Çok sayıda gebelik ve doğum",
          "Ailede pelvik ağrı öyküsü",
          "Polikistik over sendromu",
          "Östrojen tedavisi",
          "Bacaklarda varis",
          "Toplardamar iltihabı (flebit)",
          "Rahim sarkması",
          "Daha önce geçirilmiş pelvik ameliyat",
          "Damarların anatomik olarak sıkışması",
        ],
      },
      { type: "h2", text: "Belirtileri nelerdir?" },
      {
        type: "p",
        text: "En sık belirti altı aydan uzun süren leğen (karın altı) ağrısıdır. Cleveland Clinic'e göre ağrı genellikle künt, sızlayıcı ya da ağırlık şeklindedir; yalnızca adet döneminde değil, ayın her döneminde hissedilir ve bir ya da iki tarafta olabilir. Ağrı şu durumlarda artabilir:",
      },
      {
        type: "ul",
        items: [
          "Günün sonunda",
          "Adetten önce ve adet sırasında",
          "Cinsel ilişki sırasında ve sonrasında",
          "Uzun süre ayakta durunca, yürüyünce ya da oturunca (uzanınca hafifler)",
          "Ağır kaldırınca",
          "Her yeni gebelikte",
        ],
      },
      {
        type: "p",
        text: "Cleveland Clinic'in saydığı diğer belirtiler arasında vulvada ya da uyluklarda varisler, bacaklarda ağrı, şişlik ya da ağırlık, ağrılı adet, vulvada şişlik, vajinal akıntı, sık idrara çıkma ya da idrar yaparken ağrı, şişkinlik ve bulantı vardır. Merck Manual leğende ağırlık ya da basınç hissini de belirtiler arasında sayar. Uzun süren ağrı, kaygı, depresyon ve yorgunluk riskini de artırabilir.",
      },
      { type: "h2", text: "Neden olur?" },
      {
        type: "p",
        text: "Kesin nedeni bilinmemektedir. Cleveland Clinic'e göre yumurtalık ve leğen toplardamarlarındaki kapakçıkların kanın geri akmasını önleyememesi (pelvik venöz yetmezlik) temel rol oynar. Öne sürülen iki ana açıklama vardır:",
      },
      {
        type: "ul",
        items: [
          "Gebelik: Gebelikte toplardamarlar normal boyutlarının yüzde 50'si kadar genişler. Bu değişiklik damar duvarında kalıcı hasar bırakabilir.",
          "Östrojen: Sendrom, östrojen düzeyinin belirgin şekilde düştüğü menopozdan sonra seyrektir. Bu da östrojenin damar duvarı üzerindeki etkisinin rol oynadığını düşündürür.",
        ],
      },
      { type: "h2", text: "Nasıl teşhis edilir?" },
      {
        type: "p",
        text: "Tanı koymak zor olabilir. Cleveland Clinic'e göre damarlarda genişlik görülmesi, ağrının nedeninin bu olduğunu kanıtlamaz; bazı kadınlarda damar genişliği hiçbir şikayete yol açmaz. Bu yüzden önce ağrıya yol açabilecek diğer nedenler araştırılır ve birden fazla uzmana görünmek gerekebilir. Merck Manual da görüntülemede genişlemiş damar görülmesinin tek başına tanı koydurmadığını ve şikayet yapmayan bir damar genişliğinin tedavi edilmemesi gerektiğini vurgular.",
      },
      {
        type: "ul",
        items: [
          "Muayene: Hekim şikayetlerinizi ve geçmişinizi sorar; jinekolojik muayenede yumurtalıklarda, rahim ağzında ve rahimde hassasiyet olup olmadığına bakar.",
          "Ultrason: Genellikle ilk tetkiktir. Ağrının diğer nedenlerini araştırır; damar genişliğini ve kanın geriye akıp akmadığını gösterebilir. Merck Manual'a göre yatarken yapılan ultrasonda genişlemiş damarlar görülmeyebilir.",
          "MR ya da bilgisayarlı tomografi: Ultrasonun gözden kaçırabileceği damar ayrıntılarını gösterir.",
          "Pelvik venografi: Kateterle damara ilaçlı boya verilerek yapılan röntgen incelemesidir. Cleveland Clinic bunu tanıda altın standart olarak tanımlar.",
          "Laparoskopi: Karın duvarındaki küçük deliklerden kamerayla bakılır; ancak damar genişliğini göstermede diğer yöntemler kadar yararlı olmayabilir.",
        ],
      },
      {
        type: "p",
        text: "İngiltere Ulusal Sağlık Araştırmaları Enstitüsü'nün (NIHR) desteklediği 2016 tarihli sistematik derlemeye göre pelvik konjesyon sendromu için ortak kabul görmüş tanı ölçütleri yoktur. Transvajinal Doppler ultrason ve MR venografi yararlı tarama yöntemleridir, ama doğruluklarına ilişkin veriler sınırlıdır. Derleme, başka bir hastalığı olmayan kadınlarda leğen toplardamarlarındaki yetmezliğin ağrının nedeni olduğunun kesin olarak söylenemeyeceği sonucuna varır.",
      },
      { type: "h2", text: "Tedavisi nasıl yapılır?" },
      {
        type: "p",
        text: "Cleveland Clinic'e göre herkese uyan tek bir tedavi yoktur; Merck Manual'a göre tedavi seçenekleriyle ilgili yüksek kaliteli kanıt da yetersizdir. İlk aşamada genellikle şunlar denenir:",
      },
      {
        type: "ul",
        items: [
          "Ağrı kesiciler: Merck Manual, ilk seçenekler arasında steroid olmayan iltihap giderici ağrı kesicileri sayar.",
          "Hormon tedavisi: Östrojen üretimini baskılayan ilaçlar (GnRH agonistleri, kombine doğum kontrol hapları, medroksiprogesteron asetat ve etonogestrel implant) ağrıyı azaltabilir. Cleveland Clinic, damarların büzülmesine yardım eden mikronize saflaştırılmış flavonoid fraksiyonunu (MPFF) da seçenekler arasında sayar.",
          "Kompresyon: Cleveland Clinic kompresyon çorabından söz eder; Merck Manual ise bazı uzmanların çorap yerine kompresyon şortu önerdiğini belirtir.",
          "Pelvik taban fizyoterapisi ve ağrıyla başa çıkmak için konuşma terapisi.",
        ],
      },
      {
        type: "p",
        text: "Bu yöntemler uzun süreli rahatlama sağlamayabilir. Ağrı sürer ve şiddetliyse damarlara yönelik işlemler düşünülür:",
      },
      {
        type: "ul",
        items: [
          "Over toplardamarı embolizasyonu ya da skleroterapi: Erkeklerdeki [varikosel embolizasyonuna](/varikosel-embolizasyonu) benzer şekilde kateterle girilir; genişlemiş damar küçük metal spirallerle, yapıştırıcıyla ya da köpük şeklindeki bir ilaçla kapatılır. Merck Manual'a göre işlem lokal anestezi ve damardan verilen sakinleştirici altında yapılır.",
          "Laparoskopik ameliyat: Genişlemiş damarlar bağlanır.",
          "Rahim, tüpler ve yumurtalıkların alınması: Cleveland Clinic'e göre ileride gebelik planı olmayan kadınlarda düşünülebilir, ama nadiren uygulanır.",
        ],
      },
      {
        type: "p",
        text: "NIHR derlemesine göre embolizasyon yapılan kadınların yaklaşık yüzde 75'inde ağrı erken dönemde belirgin şekilde azalmış ve bu etki çoğu zaman sürmüştür. Ancak çalışmaların çoğu küçük vaka serileridir ve tek randomize çalışma düşük kalitededir; koilin yer değiştirme riski yüzde 2'nin altındadır. Merck Manual, belirtilerin başka damar dallarından kaynaklanarak geri dönebileceğini ve işlemden sonra geçici bir ağrı tablosu (embolizasyon sonrası sendrom) görülebileceğini belirtir. CIRSE'nin 2026 tarihli belgesi ise damar içi tedavileri güvenli ve etkili olarak değerlendirir.",
      },
      {
        type: "p",
        text: "Cleveland Clinic'e göre tedavi gören kadınların çoğunda ağrı azalır, ama etkinin ne kadar sürdüğüne dair araştırma azdır ve belirtiler geri dönebilir. Menopozdan sonra belirtiler belirgin şekilde azalabilir.",
      },
      { type: "h2", text: "Ne zaman doktora gitmeli?" },
      {
        type: "p",
        text: "Altı aydan uzun süren ya da günlük yaşamınızı etkileyen leğen ağrısı varsa bir kadın hastalıkları ve doğum uzmanına başvurun. Cleveland Clinic'e göre ağrının nedenini bulmak zaman alabilir ve birden fazla uzmana görünmek gerekebilir.",
      },
    ],
  },
  {
    // Mevzuat özeti: metinler 2026-12-17'de mevzuat.gov.tr'deki güncel
    // hâllerinden (ekler dahil) okunarak yazıldı. Yönetmelik değişirse bu sayfa
    // yeniden kontrol edilir ve "updated" ilerletilir.
    slug: "varikosel-askerlik-polis-pilot",
    navTitle: "Askerlik, polislik ve pilotluk",
    title: "Varikosel Askerliğe, Polisliğe ve Pilotluğa Engel mi?",
    description:
      "Askerlik, askeri okul, jandarma, polislik ve pilotluk sağlık şartlarında varikosel nasıl geçiyor? Yönetmelik metinlerinin özeti ve dikkat edilecekler.",
    published: "2026-12-17",
    updated: "2026-12-17",
    h1: "Varikosel askerliğe, polisliğe ve pilotluğa engel mi?",
    lead: "Askerlik, askeri okullar ve polislik için aranan sağlık şartları Resmî Gazete'de yayımlanan yönetmeliklerle belirlenir. Bu yönetmeliklere göre varikosel çoğu durumda tek başına engel sayılmaz; testiste küçülme gibi bazı durumlarda ise sonuç değişebilir. Kesin kararı her zaman muayene ve raporlara bakan yetkili kurul verir.",
    summary:
      "Askerlik, askeri okul, jandarma, polislik ve pilotluk sağlık şartlarında varikosel nasıl değerlendirilir?",
    sources: ["tskSaglik", "tskSaglikTam", "egmSaglik", "egmSaglikEk", "shgmSaglik", "eauSrh"],
    related: ["varikosel-dereceleri", "varikosel-ameliyati", "varikosel-ameliyati-sonrasi"],
    blocks: [
      { type: "h2", text: "Kısa yanıt" },
      {
        type: "ul",
        items: [
          "Askerlik: 3. derece ve altındaki varikosel, testislerin hormon üretimini bozmamışsa askerliğe elverişli sayılır. Varikosel ya da ameliyatı tek başına askerlikten muafiyet nedeni değildir.",
          "Askeri okullar ve askeri personel alımı: Testiste küçülmeye yol açmamış varikosel ve varikosel ameliyatı; askeri öğrenci, subay, astsubay, uzman erbaş, sözleşmeli erbaş ve er alımına engel değildir. Jandarma ve sahil güvenlik alımlarında da aynı yönetmelik uygulanır.",
          "Polislik: Polis okullarına öğrenci alımında varikoselin varlığı da başarılı ameliyatı da sağlam kabul edilir.",
          "Pilotluk: Askeri pilotlukta yönetmeliğin uçuculara ait hükümlerinde varikosel için ayrı bir kısıtlama yoktur. Sivil pilotlukta Sivil Havacılık Genel Müdürlüğü'nün sağlık talimatı uygulanır.",
        ],
      },
      {
        type: "warn",
        text: "Bu sayfa yönetmelik metinlerinin sade bir özetidir, hukuki danışmanlık değildir. Bilgiler 17 Aralık 2026'da yönetmeliklerin mevzuat.gov.tr'deki güncel metinlerinden kontrol edilmiştir. Yönetmelikler değişebilir ve başvuru kılavuzları ek şartlar içerebilir. Kesin karar, muayene ve sağlık raporlarına göre yetkili kurullarca verilir.",
      },
      { type: "h2", text: "Varikosel askerliğe engel mi?" },
      {
        type: "p",
        text: "Askerlik muayenesinde Türk Silahlı Kuvvetleri, Jandarma Genel Komutanlığı ve Sahil Güvenlik Komutanlığı Sağlık Yeteneği Yönetmeliği (kısaca Sağlık Yeteneği Yönetmeliği) uygulanır. Yönetmeliğin hastalıklar listesi hastalıkları dilimlere ayırır: (A) dilimine girenler askerliğe elverişli, (B) ve (D) dilimlerine girenler askerliğe elverişli olmayan sayılır. (C) dilimi ise tedavi ve iyileşme dönemindeki geçici durumları kapsar.",
      },
      {
        type: "p",
        text: "Varikosel, listenin ürogenital hastalıklar bölümünde, 55. maddenin (A) diliminde geçer:",
      },
      {
        type: "quote",
        text: "Bir ya da iki testisin iç salgı bozukluğu yapmamış ve kişinin erkeklik niteliklerini bozmamış inmemiş testis, hidrosel, grade III ve alt derecedeki varikosel hastalıkları ile bunların sekel ve ameliyatları (Testiste atrofiye neden olmamış hidrosel, varikosel ve ameliyatları ile inmemiş testis ameliyatları, dış kaynaktan alınan subay, astsubay, uzman erbaş, sözleşmeli erbaş ve erler ile öğrenci alımına engel teşkil etmez).",
        source:
          "Sağlık Yeteneği Yönetmeliği, Hastalıklar Listesi, 55. madde, (A) dilimi, 1. fıkra (15 Nisan 2020'de değiştirilmiş hâli)",
        url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20169431&MevzuatTur=21&MevzuatTertip=5",
      },
      {
        type: "p",
        text: "Sade bir dille: 3. derece ve altındaki varikosel, bir ya da iki testisin hormon üretimini (iç salgısını) ve erkeklik özelliklerini bozmamışsa (A) dilimindedir. Yönetmeliğe göre (A) diliminden kod verilen yükümlüler hakkında \"Askerliğe Elverişlidir\" kararı verilir. Bu yüzden varikosel ya da varikosel ameliyatı tek başına askerlikten muafiyet (halk arasındaki adıyla çürük raporu) nedeni değildir.",
      },
      {
        type: "p",
        text: "Testislerin hormon üretiminin bozulduğu durumlar ayrı değerlendirilir: Aynı maddenin (B) dilimi, testis ve eklerinin hormon işlevini bozmuş doğuştan ya da sonradan gelişen bozukluklarını ve bunların ameliyatlarını sayar. (B) dilimine girenler askerliğe elverişli sayılmaz. \"Askerliğe Elverişli Değildir\", ertesi yıla bırakma ve sevk geciktirmesi kararlı raporları yalnızca yetkili hastanelerin sağlık kurulları düzenler.",
      },
      { type: "h3", text: "Yeni ameliyat olduysanız" },
      {
        type: "p",
        text: "Yönetmeliğe göre (C) dilimi, (A), (B) ve (D) dilimlerindeki hastalıkların tedavi ve iyileşme (nekahet) dönemlerini kapsar. Geçici bir hastalığı saptanan yükümlü hakkında ertesi yıla bırakma ya da sevk geciktirmesi, askerdeki erbaş ve erler hakkında ise hava değişimi ya da istirahat işlemlerinden biri yapılır. Ameliyattan sonraki iyileşme süreleri için [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi#iyilesme-takvimi) sayfasına bakın.",
      },
      { type: "h2", text: "Askeri okullara ve askeri personel alımına engel mi?" },
      {
        type: "p",
        text: "Sağlık Yeteneği Yönetmeliği; Türk Silahlı Kuvvetleri, Jandarma Genel Komutanlığı ve Sahil Güvenlik Komutanlığı personelini, öğrencilerini ve bunların adaylarını kapsar. Askeri öğrenci adaylarında ve dışarıdan alınan subay, astsubay, uzman erbaş, sözleşmeli erbaş ve er adaylarında şartlar yükümlülerden daha sıkıdır; örneğin yönetmeliğin 35. maddesine göre öğrenci adaylarının tam sağlam olması gerekir.",
      },
      {
        type: "p",
        text: "Varikosel için 55. maddedeki parantez içi istisna belirleyicidir: Testiste küçülmeye (atrofi) neden olmamış varikosel ve varikosel ameliyatı bu alımlara engel değildir. Yönetmeliğin ekindeki personel adayları değerlendirme çizelgesinde ise bu fıkranın karşılığı subay, astsubay, uzman erbaş, sözleşmeli erbaş ve er adayları için eksi (-) işaretlidir. Yani istisnanın dışında kalan durumlar, örneğin testiste küçülmeye yol açmış bir varikosel, bu çizelgeye göre adaylık için uygun sayılmaz.",
      },
      {
        type: "p",
        text: "Testiste küçülme olup olmadığı muayene ve ultrasonla değerlendirilir. Testis hacminin ultrasonda nasıl ölçüldüğü için [Doppler ultrason nasıl yapılır?](/varikosel-dereceleri#doppler-ultrason-nasil-yapilir) bölümüne bakın.",
      },
      {
        type: "p",
        text: "Yönetmeliğin ekindeki açıklamaya göre tedavi ve iyileşme dönemlerini kapsayan (C) dilimi adaylar için kullanılmaz. Başvuru takvimine yakın bir ameliyat düşünüyorsanız, sağlık kurulu muayenesine kadar iyileşmenin tamamlanıp tamamlanmayacağını doktorunuzla konuşun.",
      },
      { type: "h2", text: "Varikosel pilotluğa engel mi?" },
      { type: "h3", text: "Askeri pilotluk" },
      {
        type: "p",
        text: "Askeri pilot adaylarına aynı yönetmeliğin uçuculara ait hükümleri uygulanır. Örneğin Hava Harp Okulu öğrencilerine uçuş eğitiminden önce ve eğitim süresince, F-16 gibi yüksek performanslı uçakların (kategori-1 hava aracı) uçucularına ait sağlık şartları aranır. Öğrenci ve adayların uçucu muayenelerini, uçucu raporu vermeye yetkili hastanelerin sağlık kurulları yapar.",
      },
      {
        type: "p",
        text: "Yönetmelikte, ekindeki çizelgeler de dahil, varikosel yalnızca yukarıdaki 55. maddede geçer. Uçuculara ait hükümlerde ve Hava Kuvvetleri Komutanlığı'nın uçucu sınıflarını da gösteren sınıflandırma çizelgesinde varikosel için ayrı bir kısıtlama yer almaz. Öğrenci adaylarında tam sağlam olma şartı ve 55. maddedeki istisna burada da geçerlidir; kararı uçucu muayenesini yapan sağlık kurulu verir.",
      },
      { type: "h3", text: "Sivil pilotluk" },
      {
        type: "p",
        text: "Sivil pilotların sağlık şartlarını Sivil Havacılık Genel Müdürlüğü (SHGM) belirler. SHGM'ye göre pilotların, hava trafik kontrolörlerinin ve kabin ekibinin sağlık şartlarını düzenleyen Havacılık Sağlık Talimatı (SHT-MED) Avrupa Birliği mevzuatıyla uyumludur ve 31 Temmuz 2017'de yürürlüğe girmiştir. Muayeneleri SHGM'nin yetkilendirdiği havacılık hekimleri ve havacılık tıp merkezleri yapar. Tartışmalı durumlarda son kararı, talimat kapsamında kurulan ve 1 Eylül 2017'den beri çalışan bir sağlık kurulu verir.",
      },
      {
        type: "p",
        text: "Bu talimatın tam metnine ulaşamadığımız için varikosel hakkında özel bir hüküm bulunup bulunmadığını doğrulayamadık. Pilotluk eğitimine başlamadan önce SHGM'nin yetkilendirdiği bir havacılık tıp merkezinden bilgi alın.",
      },
      { type: "h2", text: "Varikosel polisliğe engel mi?" },
      {
        type: "p",
        text: "Polis okullarına öğrenci alımında ve Emniyet Teşkilatı kadrolarına ilk atamalarda Emniyet Teşkilatı Sağlık Şartları Yönetmeliği uygulanır. Yönetmeliğe göre öğrenci adayları, hastalıkların sınıflandırıldığı Ek-3'ün (A) dilimindeki sağlık şartlarına uygun olmak zorundadır; öteki dilimlerde tanımlanan hastalıklar öğrenciliğe engeldir. Ek-3'ün üroloji bölümünün (A) diliminde şu madde yer alır:",
      },
      {
        type: "quote",
        text: "Testis ve eklerinin basit kistleri, distal hipospodias, hidrosel ve varikosel mevcudiyeti veya başarılı cerrahi tedavileri sağlam kabul edilir.",
        source:
          "Emniyet Teşkilatı Sağlık Şartları Yönetmeliği, Ek-3, Üroloji ve Kadın Hastalıkları ve Doğum, (A) dilimi, 7. madde (29 Eylül 2019'da değiştirilmiş hâli)",
        url: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.24288-Ek.docx",
      },
      {
        type: "p",
        text: "Yani yönetmeliğe göre varikoselin varlığı da başarıyla ameliyat edilmiş olması da sağlam kabul edilir; varikosel tek başına polis okullarına başvuruya engel değildir. Yönetmelik okulu, Emniyet Teşkilatının amir ve memur ihtiyacını karşılamak için kurulmuş polis eğitim-öğretim kurumları olarak tanımlar. Başvuru ilanlarında geçen POMEM ya da PMYO gibi kurum adları yönetmelik metninde ayrıca sayılmaz; başvurduğunuz kurumun ilanında hangi sağlık şartlarının arandığını kontrol edin.",
      },
      {
        type: "p",
        text: "Öğrenci adayı hakkındaki \"Öğrenci Olur\" ya da \"Öğrenci Olamaz\" kararını, hastanelerin düzenlediği giriş raporlarını inceleyen sağlık komisyonu verir.",
      },
      { type: "h3", text: "Ameliyat zamanlaması ve sağlık bilgi formu" },
      {
        type: "p",
        text: "Emniyet yönetmeliğine göre aday mevcut sağlık durumuyla değerlendirilir. Tedavi ya da ameliyatla düzelebilen sorunların adaylıktan önce düzeltilmiş olması gerekir ve bu tür tedavi ya da ameliyatlar için muayene tarihinden sonra süre verilmez. Yönetmelik ameliyatın başarılı olmasını aradığı için, tıbbi bir nedenle ameliyat olacaksanız iyileşme süresini başvuru takvimiyle birlikte doktorunuzla planlayın.",
      },
      {
        type: "p",
        text: "Öğrenci adayı sağlık bilgi formunu doğru doldurmak ve sağlık geçmişine ait bütün raporları okula bildirmek zorundadır. Formda ameliyat öyküsü ile varis ve diğer damar hastalıkları ayrıca sorulur. Formdaki beyana göre öğrenciliğe engel sağlık sorunlarını gizlediği sonradan anlaşılan kişinin öğrencilikten ya da devlet memurluğundan ilişiği kesilir.",
      },
      { type: "h2", text: "Başvuru için ameliyat olmak gerekir mi?" },
      {
        type: "p",
        text: "Yukarıdaki yönetmeliklere göre varikoselin kendisi bu başvuruların çoğunda engel sayılmaz. Bu yüzden ameliyat kararını başvurudan çok tıbbi gerekçeler belirler: günlük yaşamı etkileyen ağrı, gençlerde testis büyümesinde geri kalma ya da çocuk isteğiyle birlikte bozuk sperm değerleri. Kimlere tedavi önerildiği için [varikosel tedavisi](/varikosel-tedavisi), yöntemler ve riskler için [varikosel ameliyatı](/varikosel-ameliyati) sayfasına bakın.",
      },
      { type: "h2", text: "Ultrason raporunda 4. veya 5. derece yazıyorsa" },
      {
        type: "p",
        text: "Sağlık Yeteneği Yönetmeliği \"grade III ve alt derecedeki varikosel\" der, ama derecenin hangi sınıflamaya göre verileceğini belirtmez. Muayene sınıflamasında en yüksek derece 3'tür; ultrason raporlarında görülen 4. ve 5. derece genellikle beş dereceli Sarteschi ultrason sınıflamasına aittir. İki sınıflama farklı ölçütlere dayandığı için raporunuzdaki derecenin yönetmelik açısından nasıl değerlendirileceğine sağlık kurulu karar verir. Ayrıntılar: [ultrason raporunda 4. ve 5. derece](/varikosel-dereceleri#ultrason-raporunda-4-ve-5-derece-ne-demek).",
      },
      { type: "h2", text: "Başvurudan önce" },
      {
        type: "ul",
        items: [
          "Başvurduğunuz kurumun ilanını ve başvuru kılavuzunu okuyun. Bazı şartlar, örneğin askeri okullarda boy ve ağırlık sınırları, kılavuzda yayımlanır.",
          "Yönetmeliğin güncel metnini mevzuat.gov.tr'den kontrol edin. Bu sayfadaki bilgiler 17 Aralık 2026'daki metinlere dayanır.",
          "Varikoselle ilgili muayene, ultrason ve varsa ameliyat raporlarınızı saklayın. Sağlık Yeteneği Yönetmeliğine göre askerlik muayenesinde sunulan sağlık belgelerinin bir sureti muayene belgesine eklenir.",
          "Sağlık bilgi formlarını eksiksiz ve doğru doldurun; ameliyat öykünüzü yazmayı unutmayın.",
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
    updated: "2026-12-17",
    h1: "Varikosel hakkında sık sorulan sorular",
    lead: "Varikosel hakkında en sık sorulan soruların kısa yanıtları. Ayrıntılar için ilgili rehber sayfalarına göz atabilirsiniz.",
    summary:
      "Kendiliğinden geçer mi, ameliyat şart mı, spor yapılır mı? Kısa yanıtlar.",
    sources: [
      "medlineplus",
      "clevelandVaricocele",
      "eauSrh",
      "aua",
      "asrmPart1",
      "eauPaed",
      "cochraneVx2021",
      "raman2005",
      "bmiMeta2021",
      "li2021",
      "cuhEmbo",
      "mwlEmbo",
      "rbhEmbo",
      "taysideEmbo",
      "clevelandVx",
      "bausOpen",
      "clevelandPcs",
    ],
    related: ["varikosel-bitkisel-tedavi", "varikosel-ve-spor", "varikosel-tedavisi"],
    blocks: [
      {
        type: "faq",
        items: [
          {
            q: "Varikosel kendiliğinden geçer mi?",
            a: "Genellikle hayır. Genişlemiş damarlar kendiliğinden düzelmez. Ancak varikosellerin çoğu zararsızdır ve tedavi gerektirmez.",
          },
          {
            q: "Varikosel dışarıdan görülür mü?",
            a: "Yalnızca büyük olanlar. 1. derece varikosel yalnızca ıkınırken, 2. derece ıkınmadan da elle hissedilir ama görülmez; yalnızca 3. derece varikosel skrotum derisinin altından görülür. MedlinePlus'a göre yatarken fark edilmeyebilir; tanı ayakta yapılan muayeneyle konur. Ayrıntılar: [varikosel belirtileri](/varikosel-belirtileri#varikosel-disaridan-gorulur-mu).",
          },
          {
            q: "Varikosel zamanla ilerler mi?",
            a: "Bazı erkeklerde ilerleyebilir. EAU çocuk ürolojisi kılavuzuna göre varikoselin testis üzerindeki olumsuz etkisi zamanla artar. Cleveland Clinic'e göre tedavi edilmeyen yüksek dereceli bir varikosel testislere kalıcı zarar verebilir. Yine de varikosellerin çoğu zararsızdır. Ayrıntılar: [varikosel belirtileri](/varikosel-belirtileri#varikosel-zamanla-ilerler-mi).",
          },
          {
            q: "Varikosel kalıtsal mı?",
            a: "Ailede daha sık görülebilir. EAU çocuk ürolojisi kılavuzu genetik etkenlerin rol oynayabileceğini belirtir. 2005 tarihli küçük bir çalışmada, varikoseli olan hastaların muayene edilen birinci derece akrabalarının yüzde 56,5'inde varikosel bulunmuş, bu oran erkek kardeşlerde yüzde 74'e çıkmıştır. Karşılaştırma grubundaki erkeklerde oran yüzde 6,8'di. Ayrıntılar: [varikosel nedenleri](/varikosel-nedenleri#kalitim-ailede-varikosel).",
          },
          {
            q: "Zayıf ve uzun boylu erkeklerde varikosel daha mı sık?",
            a: "Araştırmalar böyle bir ilişki gösteriyor. 2021 tarihli ve yaklaşık 1,38 milyon kişiyi kapsayan bir meta-analizde, zayıf erkeklerde varikosel olasılığı normal kilolu erkeklere göre yüzde 30'dan fazla daha yüksek, obez erkeklerde ise daha düşük bulunmuştur. 18 çalışmayı kapsayan bir başka meta-analiz de varikoselin daha uzun boyla ilişkili olduğunu göstermiştir. Bu bir ilişkidir; boyun ya da kilonun varikosele yol açtığını kanıtlamaz. Ayrıntılar: [varikosel nedenleri](/varikosel-nedenleri#boy-ve-kilo).",
          },
          {
            q: "Sağ taraftaki varikosel tehlikeli mi?",
            a: "Yaşa göre farklı değerlendirilir. EAU çocuk ürolojisi kılavuzu, ergenlik öncesi çocuklarda ve yalnızca sağ tarafta görülen varikoselde, karın arka duvarındaki bir kitleyi dışlamak için karın ultrasonu yapılmasını önerir. Amerikan kılavuzu (AUA/ASRM) ise yetişkinlerde küçük ya da orta büyüklükte, yalnızca sağda olan bir varikosel için rutin karın görüntülemesi gerekmediğini belirtir. Kılavuzun aktardığı, 4.000'den fazla erkeği kapsayan bir çalışmada kanser tanısı, varikoselin hangi tarafta olduğuna göre farklı bulunmamıştır. Yeni başlayan ya da yatınca kaybolmayan, özellikle büyük bir varikoselde ise karın görüntülemesi düşünülür. Ayrıntılar: [varikosel tanısı](/varikosel-tanisi#karin-ve-bobrek-ultrasonu-ne-zaman-gerekir).",
          },
          {
            q: "Varikosel kısırlık yapar mı?",
            a: "Her zaman değil. Varikoseli olan erkeklerin çoğu çocuk sahibi olabilir. Bazı erkeklerde ise sperm sayısını, hareketini ve şeklini olumsuz etkileyebilir. Ayrıntılar: [varikosel ve kısırlık](/varikosel-ve-kisirlik).",
          },
          {
            q: "Varikosel ameliyatı şart mı?",
            a: "Hayır. Tedavi genellikle ağrı, testiste küçülme ya da sperm değerlerinde bozulma ile birlikte çocuk isteği olduğunda düşünülür. Şikayeti olmayan birçok kişide izlem yeterlidir.",
          },
          {
            q: "Gençlerde varikosel ameliyatı gerekir mi?",
            a: "Çoğu zaman hemen gerekmez. EAU çocuk ürolojisi kılavuzunun güçlü önerisi tek bir durum içindir: altı ay arayla yapılan iki kontrolde de doğrulanan, kalıcı olarak küçük kalmış bir testis (iki testis arasında 2 mL'den ya da yüzde 20'den fazla fark). Ağrı, iki taraflı ve elle hissedilen varikosel ya da ergenliğin sonunda bozuk çıkan sperm analizi gibi durumlarda tedavi kişiye göre düşünülür; diğer varikoseller izlenir. Ayrıntılar: [ergenlerde varikosel](/ergenlerde-varikosel#hangi-durumlarda-tedavi-onerilir).",
          },
          {
            q: "Varikosel ameliyatsız tedavi edilebilir mi?",
            a: "Evet, embolizasyonla. Girişimsel radyolog boyundaki ya da kasıktaki bir toplardamardan ince bir kateterle girer ve genişlemiş damarı içeriden, küçük metal spirallerle kapatır. Genellikle lokal anestezi yeterlidir ve aynı gün eve dönülür. Ayrıntılar: [varikosel embolizasyonu](/varikosel-embolizasyonu).",
          },
          {
            q: "Embolizasyon ağrılı mı?",
            a: "Cambridge Üniversite Hastaneleri'nin hasta broşürüne göre çoğu hasta için ağrılı bir işlem değildir. Lokal anestezik yapılırken kısa süreli bir yanma hissedilir. İşlemden sonra hafif bir testis ya da karın ağrısı olabilir; genellikle basit ağrı kesicilerle geçer ve dört-beş gün sürebilir. Ayrıntılar: [varikosel embolizasyonu](/varikosel-embolizasyonu#embolizasyon-agrili-mi).",
          },
          {
            q: "Embolizasyon mu, ameliyat mı daha iyi?",
            a: "Kesin bir yanıt yok. 2021 tarihli Cochrane derlemesine göre ameliyatın embolizasyondan daha iyi ya da daha kötü olup olmadığı, gebelik ve tekrarlama açısından belirsizdir (düşük kesinlikte kanıt). Avrupa Üroloji Derneği (EAU) kılavuzuna göre en düşük tekrarlama oranı mikrocerrahi ameliyattadır. Embolizasyon ise büyük bir kesi gerektirmez, çoğunlukla lokal anesteziyle yapılır ve aynı gün eve dönülür. Ayrıntılar: [varikosel embolizasyonu](/varikosel-embolizasyonu#embolizasyon-mu-ameliyat-mi).",
          },
          {
            q: "Ameliyattan sonra şişlik ve ağrı ne kadar sürer?",
            a: "Cleveland Clinic'e göre morarma genellikle üç-dört haftada geçer; şişlik altı-sekiz haftaya, kasıktaki hassasiyet altı haftaya kadar sürebilir. İlk günlerdeki ağrı çoğu zaman basit ağrı kesicilerle geçer. Ağrı, şişlik ya da morarma gün geçtikçe artıyorsa ameliyatı yapan ekibi arayın. Ayrıntılar: [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi#agri-ne-kadar-surer).",
          },
          {
            q: "Ameliyattan sonra ne zaman araç kullanılır?",
            a: "Ameliyat günü eve kendiniz araç kullanarak dönmeyin; Cleveland Clinic'e göre sizi bir yakınınızın götürmesi gerekir. İngiliz Üroloji Cerrahları Derneği'ne (BAUS) göre daha sonra araç kullanmaya hazır olup olmadığınızdan siz sorumlusunuz. Embolizasyondan sonra hastanelerin önerileri farklıdır: Bir hastane yalnızca lokal anestezi verildiyse dört saat sonra araç kullanılabileceğini söyler; diğerleri işlem günü ya da 24 saat boyunca araç kullanmamayı önerir. Ayrıntılar: [varikosel ameliyatı sonrası](/varikosel-ameliyati-sonrasi#ne-zaman-arac-kullanilir).",
          },
          {
            q: "Varikosel ilaçla ya da bitkisel yöntemlerle geçer mi?",
            a: "Varikoseli ortadan kaldırdığı kanıtlanmış bir ilaç, krem ya da bitkisel ürün yoktur. Ağrı kesiciler ve destekleyici iç çamaşırı şikayetleri hafifletebilir, ama damar genişlemesini düzeltmez. Ayrıntılar: [bitkisel tedavi ve ilaçlar](/varikosel-bitkisel-tedavi).",
          },
          {
            q: "Varikosel ile spor yapılır mı?",
            a: "Çoğu kişi spor yapabilir. Ağrı artıyorsa destekleyici iç çamaşırı kullanmak ve doktorunuza danışmak önerilir. Ayrıntılar: [varikosel ve spor](/varikosel-ve-spor).",
          },
          {
            q: "Varikosel askerliğe ya da polisliğe engel mi?",
            a: "Yönetmeliklere göre çoğu durumda hayır. Sağlık Yeteneği Yönetmeliği, testislerin hormon üretimini bozmamış 3. derece ve altındaki varikoseli askerliğe elverişli sayar; testiste küçülmeye yol açmamış varikosel ve ameliyatı askeri okul ve personel alımına da engel değildir. Emniyet Teşkilatı Sağlık Şartları Yönetmeliği de varikoseli ya da başarılı ameliyatını sağlam kabul eder. Kesin karar, muayene ve sağlık raporlarına göre yetkili kurullarca verilir. Ayrıntılar: [askerlik, polislik ve pilotluk](/varikosel-askerlik-polis-pilot).",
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
            q: "Kadınlarda varikosel olur mu?",
            a: "Hayır, varikosel testis toplardamarlarının genişlemesidir ve erkeklere özgüdür. Kadınlarda benzer durum yumurtalık ve leğen kemiği içindeki toplardamarlarda görülür; uzun süren karın altı ağrısıyla birlikteyse pelvik konjesyon sendromu denir. Ayrıntılar: [kadınlarda varikosel](/kadinlarda-varikosel).",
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

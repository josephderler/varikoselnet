const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

// "2026-11-07" -> "7 Kasım 2026". Intl yerine sabit tablo: sunucuda üretilen
// HTML ile tarayıcıdaki hydration çıktısı her ortamda aynı kalır.
export function formatTrDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${TR_MONTHS[m - 1]} ${y}`;
}

const SITE_UPDATED_ISO = "2026-12-17";

export const SITE = {
  domain: "varikosel.net",
  url: "https://varikosel.net",
  name: "varikosel.net",
  // Site geneli tarih (ana sayfa, footer). Rehber sayfalarının yayın ve
  // güncelleme tarihleri src/content/articles.js içinde sayfa başına tutulur.
  updatedISO: SITE_UPDATED_ISO,
  updatedText: formatTrDate(SITE_UPDATED_ISO),
  // IndexNow anahtarı (Bing, Yandex ve diğer IndexNow motorları). Gizli değildir:
  // build sırasında dist/<anahtar>.txt olarak yayınlanır; scripts/indexnow.mjs kullanır.
  indexNowKey: "52aee0fe1ca76d72f666e34ec23e8c5f",
  // Yandex Webmaster site doğrulaması (meta etiketi yöntemi). Gizli değildir;
  // yalnızca ana sayfanın <head> bölümüne yazılır (seo.js). Dosya yöntemi bu
  // sitede çalışmaz: cleanUrls, .html adreslerini yönlendirir.
  yandexVerification: "dfd17deab1090959",
  // Satılık alan adları (sitede birlikte gösterilir)
  domainsForSale: ["varikosel.net", "varikosel.tr"],
  // Bütün WhatsApp bağlantıları (satış teklifi ve hata bildirimi) aynı hesaba
  // gider; yalnızca hazır mesaj metni farklıdır.
  whatsappHandle: "@yuuussuuff",
  whatsappUrl:
    "https://wa.me/@yuuussuuff?text=" +
    encodeURIComponent(
      "Merhaba, varikosel.net / varikosel.tr alan adları için teklif vermek istiyorum.",
    ),
  // Hata bildirimi (Yayın ilkeleri sayfası)
  whatsappReportHandle: "@yuuussuuff",
  whatsappReportUrl:
    "https://wa.me/@yuuussuuff?text=" +
    encodeURIComponent("Merhaba, varikosel.net'te bir hata bildirmek istiyorum: "),
};

// type: guideline (kılavuz) | patient (hasta bilgilendirme metni) | study (bilimsel çalışma)
// | reference (tıbbi başvuru kaynağı) | regulation (mevzuat ve resmî kurum sayfası).
// Yayın ilkeleri sayfası kaynakları bu gruplara göre listeler.
export const SOURCES = {
  medlineplus: {
    type: "patient",
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Varicocele",
    url: "https://medlineplus.gov/ency/article/001284.htm",
  },
  medlineplusTesticlePain: {
    type: "patient",
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Testicle pain",
    url: "https://medlineplus.gov/ency/article/003160.htm",
  },
  clevelandVaricocele: {
    type: "patient",
    label: "Cleveland Clinic: Varicocele",
    url: "https://my.clevelandclinic.org/health/diseases/15239-varicocele",
  },
  medlineplusScrotalMasses: {
    type: "patient",
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Scrotal masses",
    url: "https://medlineplus.gov/ency/article/001283.htm",
  },
  medlineplusTesticleLump: {
    type: "patient",
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Testicle lump",
    url: "https://medlineplus.gov/ency/article/003162.htm",
  },
  medlineplusHydrocele: {
    type: "patient",
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Hydrocele",
    url: "https://medlineplus.gov/ency/article/000518.htm",
  },
  medlineplusHernia: {
    type: "patient",
    label: "MedlinePlus (ABD Ulusal Tıp Kütüphanesi): Hernia",
    url: "https://medlineplus.gov/ency/article/000960.htm",
  },
  nhsTesticleLumps: {
    type: "patient",
    label: "NHS (İngiltere Ulusal Sağlık Hizmeti): Testicle lumps and swellings",
    url: "https://www.nhs.uk/symptoms/testicle-lumps-and-swellings/",
  },
  nhsTesticularCancer: {
    type: "patient",
    label: "NHS (İngiltere Ulusal Sağlık Hizmeti): Symptoms of testicular cancer",
    url: "https://www.nhs.uk/conditions/testicular-cancer/symptoms/",
  },
  nhsHernia: {
    type: "patient",
    label: "NHS (İngiltere Ulusal Sağlık Hizmeti): Hernia",
    url: "https://www.nhs.uk/conditions/hernia/",
  },
  nhsHerniaRepair: {
    type: "patient",
    label: "NHS (İngiltere Ulusal Sağlık Hizmeti): Inguinal hernia repair",
    url: "https://www.nhs.uk/conditions/inguinal-hernia-repair/",
  },
  clevelandSpermatocele: {
    type: "patient",
    label: "Cleveland Clinic: Spermatocele",
    url: "https://my.clevelandclinic.org/health/diseases/17492-spermatocele",
  },
  nccihHorseChestnut: {
    type: "patient",
    label:
      "NCCIH (ABD Ulusal Tamamlayıcı ve Bütünleştirici Sağlık Merkezi): Horse chestnut (2025)",
    url: "https://www.nccih.nih.gov/health/horse-chestnut",
  },
  nccihCupping: {
    type: "patient",
    label: "NCCIH (ABD Ulusal Tamamlayıcı ve Bütünleştirici Sağlık Merkezi): Cupping",
    url: "https://www.nccih.nih.gov/health/cupping",
  },
  esurUs: {
    type: "guideline",
    label:
      "Avrupa Ürogenital Radyoloji Derneği (ESUR-SPIWG): Varikoselin ultrasonla değerlendirilmesi, sistematik derleme ve öneriler (Journal of Ultrasound, 2020)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7588576/",
  },
  eauSrh: {
    type: "guideline",
    label:
      "Avrupa Üroloji Derneği (EAU): Cinsel ve Üreme Sağlığı Kılavuzu",
    url: "https://uroweb.org/guidelines/sexual-and-reproductive-health",
  },
  eauPaed: {
    type: "guideline",
    label: "Avrupa Üroloji Derneği (EAU): Çocuk Ürolojisi Kılavuzu",
    url: "https://uroweb.org/guidelines/paediatric-urology",
  },
  aua: {
    type: "guideline",
    label:
      "Amerikan Üroloji Derneği (AUA/ASRM): Erkek İnfertilitesi Kılavuzu (2020, 2024 güncellemesi)",
    url: "https://www.auanet.org/guidelines-and-quality/guidelines/male-infertility",
  },
  nice: {
    type: "guideline",
    label:
      "NICE (İngiltere Ulusal Sağlık ve Bakım Mükemmeliyet Enstitüsü): Fertility problems, NG257 (2026)",
    url: "https://www.nice.org.uk/guidance/ng257",
  },
  bausOpen: {
    type: "patient",
    label:
      "İngiliz Üroloji Cerrahları Derneği (BAUS): Kasıktan varikosel ameliyatı hasta bilgilendirmesi (2024)",
    url: "https://www.baus.org.uk/_userfiles/pages/files/patients/leaflets/Varico%20open.pdf",
  },
  cuhLap: {
    type: "patient",
    label: "Cambridge Üniversite Hastaneleri (NHS): Laparoskopik varikosel ameliyatı",
    url: "https://www.cuh.nhs.uk/patient-information/laparoscopic-varicocele-ligation/",
  },
  cuhEmbo: {
    type: "patient",
    label: "Cambridge Üniversite Hastaneleri (NHS): Varikosel embolizasyonu",
    url: "https://www.cuh.nhs.uk/patient-information/having-a-varicocele-embolisation/",
  },
  rbhEmbo: {
    type: "patient",
    label: "Royal Berkshire NHS: Varikosel embolizasyonu sonrası bakım (2025)",
    url: "https://www.royalberkshire.nhs.uk/media/uqcmlrdf/varicocele-embolisation-aftercare_sep25.pdf",
  },
  taysideEmbo: {
    type: "patient",
    label: "NHS Tayside: Varikosel embolizasyonu, eve dönüş bilgileri (2025)",
    url: "https://www.nhstaysidecdn.scot.nhs.uk/NHSTaysideWeb/idcplg?IdcService=GET_SECURE_FILE&Rendition=web&RevisionSelectionMethod=LatestReleased&dDocName=PROD_385987&noSaveAs=1",
  },
  clevelandVx: {
    type: "patient",
    label: "Cleveland Clinic: Varicocelectomy (2026)",
    url: "https://my.clevelandclinic.org/health/treatments/24234-varicocelectomy",
  },
  alKandari2007: {
    type: "study",
    label:
      "Al-Kandari ve ark., Urology (2007): Açık, laparoskopik ve mikrocerrahi ameliyatı karşılaştıran randomize çalışma",
    url: "https://pubmed.ncbi.nlm.nih.gov/17382134/",
  },
  alKandari2018: {
    type: "study",
    label:
      "Al-Kandari ve ark., Arab Journal of Urology (2018): 100 mikrocerrahi ameliyatlık seri",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5922226/",
  },
  pauroso2011: {
    type: "study",
    label:
      "Pauroso ve ark., Journal of Ultrasound (2011): Günlük pratikte varikoselin ultrasonla değerlendirilmesi (Sarteschi sınıflaması)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3558097/",
  },
  paickChoi2019: {
    type: "study",
    label: "Paick ve Choi, World Journal of Men's Health (2019): Varikosel ve testis ağrısı, derleme",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6305863/",
  },
  parkPain2021: {
    type: "study",
    label:
      "Park ve ark., World Journal of Men's Health (2021): Ağrılı varikoselde ameliyat sonucunu öngören etkenler, 14 çalışmanın meta-analizi",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8443985/",
  },
  garg2016: {
    type: "study",
    label:
      "Garg ve Kumar, Asian Journal of Andrology (2016): Varikoselde ilaç ve antioksidan tedavisi, derleme",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4770490/",
  },
  kilic2005: {
    type: "study",
    label:
      "Kılıç ve ark., Urologia Internationalis (2005): Ağrılı varikoselde MPFF, 16 hastalık çalışma",
    url: "https://pubmed.ncbi.nlm.nih.gov/15756071/",
  },
  soylemez2012: {
    type: "study",
    label:
      "Söylemez ve ark., International Urology and Nephrology (2012): Ağrılı varikoselde MPFF, 40 hastalık randomize plasebo kontrollü çalışma",
    url: "https://pubmed.ncbi.nlm.nih.gov/21805085/",
  },
  fang2010: {
    type: "study",
    label:
      "Fang ve ark., Phytomedicine (2010): Varikosele bağlı kısırlıkta escin, 219 hastalık çalışma",
    url: "https://pubmed.ncbi.nlm.nih.gov/19682880/",
  },
  cochraneAntiox2022: {
    type: "study",
    label:
      "de Ligny ve ark., Cochrane Database of Systematic Reviews (2022): Erkek kısırlığında antioksidanlar, 90 çalışmanın derlemesi",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9066298/",
  },
  schisterman2020: {
    type: "study",
    label:
      "Schisterman ve ark., JAMA (2020): Erkeklerde folik asit ve çinko takviyesi, 2.370 çiftte randomize çalışma",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6990807/",
  },
  pyrgidis2021: {
    type: "study",
    label:
      "Pyrgidis ve ark., Antioxidants (2021): Varikoselde antioksidan takviyesi, sistematik derleme ve meta-analiz",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8301171/",
  },
  ioannidou2022: {
    type: "study",
    label:
      "Ioannidou ve ark., Andrologia (2022): Ameliyat olmamış varikoselde antioksidanlar, meta-analiz",
    url: "https://pubmed.ncbi.nlm.nih.gov/35819022/",
  },
  rigano2004: {
    type: "study",
    label:
      "Rigano ve ark., Journal of Endocrinological Investigation (2004): Ergenlerde varikosel ve spor",
    url: "https://pubmed.ncbi.nlm.nih.gov/15129807/",
  },
  zampieri2011: {
    type: "study",
    label: "Zampieri ve Dall'Agnola, Urology (2011): Subklinik varikosel ve spor, 3 yıllık izlem",
    url: "https://pubmed.ncbi.nlm.nih.gov/21195464/",
  },
  hariri2019: {
    type: "study",
    label:
      "Hariri ve ark., Research and Reports in Urology (2019): Spor salonlarında varikosel sıklığı",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6386205/",
  },
  panara2019: {
    type: "study",
    label:
      "Panara ve ark., European Urology Focus (2019): Spor ve günlük etkinliklerin erkek üreme sağlığına etkileri, derleme",
    url: "https://pubmed.ncbi.nlm.nih.gov/29731401/",
  },
  minguez2018: {
    type: "study",
    label:
      "Mínguez-Alarcón ve ark., Human Reproduction (2018): İç çamaşırı tipi ve testis işlevi, 656 erkek",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6530653/",
  },
  sapra2016: {
    type: "study",
    label: "Sapra ve ark., Andrology (2016): İç çamaşırı seçimi ve erkek doğurganlığı, 501 çift",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6214186/",
  },
  garolla2013: {
    type: "study",
    label: "Garolla ve ark., Human Reproduction (2013): Saunanın sperm üretimine etkisi",
    url: "https://pubmed.ncbi.nlm.nih.gov/23411620/",
  },
  cochraneVx2021: {
    type: "study",
    label:
      "Persad ve ark., Cochrane Database of Systematic Reviews (2021): Kısırlıkta varikoselin cerrahi ya da radyolojik tedavisi, 48 çalışmanın derlemesi",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8408310/",
  },
  asrmPart2: {
    type: "guideline",
    label:
      "AUA/ASRM: Erkeklerde kısırlığın tanı ve tedavisi, kılavuz bölüm II (ASRM sitesindeki açık metin)",
    url: "https://www.asrm.org/practice-guidance/practice-committee-documents/diagnosis-and-treatment-of-infertility-in-men-aua-asrm-guideline-part2/",
  },
  whoIcd10: {
    type: "regulation",
    label:
      "Dünya Sağlık Örgütü (DSÖ): ICD-10 hastalık sınıflaması, I86.1 Skrotal varisler (2019 sürümü)",
    url: "https://icd.who.int/browse10/2019/en#/I86.1",
  },
  whoIcd10I86: {
    type: "regulation",
    label:
      "Dünya Sağlık Örgütü (DSÖ): ICD-10 hastalık sınıflaması, I86 Başka yerlerdeki varisler: skrotal, pelvik ve vulva varisleri (2019 sürümü)",
    url: "https://icd.who.int/browse10/2019/en#/I86",
  },
  asrmPart1: {
    type: "guideline",
    label:
      "AUA/ASRM: Erkeklerde kısırlığın tanı ve tedavisi, kılavuz bölüm I: değerlendirme (ASRM'deki PDF, 2020)",
    url: "https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/diagnosis_and_treatment_of_infertility_in_men-aua-asrm_guideline_part_1.pdf",
  },
  cirseVx2023: {
    type: "guideline",
    label:
      "CIRSE (Avrupa Kardiyovasküler ve Girişimsel Radyoloji Derneği): Varikosel embolizasyonu uygulama standartları (Cardiovascular and Interventional Radiology, 2023)",
    url: "https://pubmed.ncbi.nlm.nih.gov/36380154/",
  },
  cirsePevd2026: {
    type: "guideline",
    label:
      "CIRSE (Avrupa Kardiyovasküler ve Girişimsel Radyoloji Derneği): Kadınlarda pelvik venöz bozuklukların damar içi tedavisi, uygulama standartları (2026)",
    url: "https://pubmed.ncbi.nlm.nih.gov/43086478/",
  },
  mwlEmbo: {
    type: "patient",
    label:
      "Mersey and West Lancashire Teaching Hospitals (NHS): Varikosel embolizasyonu hasta bilgilendirmesi (PDF)",
    url: "https://so.merseywestlancs.nhs.uk/media/.leaflets/68ef9e21ba87e1.08891246.pdf",
  },
  clevelandPcs: {
    type: "patient",
    label: "Cleveland Clinic: Pelvic Congestion Syndrome (2026)",
    url: "https://my.clevelandclinic.org/health/diseases/24213-pelvic-congestion-syndrome",
  },
  merckPevd: {
    type: "reference",
    label: "Merck Manual, profesyonel sürüm: Pelvic Venous Disorders (pelvik venöz bozukluklar)",
    url: "https://www.merckmanuals.com/professional/gynecology-and-obstetrics/abnormal-uterine-bleeding/pelvic-venous-disorders",
  },
  radiopaediaGonadal: {
    type: "reference",
    label: "Radiopaedia: Gonadal vein (testis ve yumurtalık toplardamarlarının anatomisi)",
    url: "https://radiopaedia.org/articles/ovarian-vein",
  },
  champaneria2016: {
    type: "study",
    label:
      "Champaneria ve ark., Health Technology Assessment (2016): Kadınlarda leğen toplardamarı yetmezliği ve kronik pelvik ağrı, NIHR sistematik derlemeleri",
    url: "https://pubmed.ncbi.nlm.nih.gov/26789334/",
  },
  raman2005: {
    type: "study",
    label:
      "Raman ve ark., Urology (2005): Varikoselin kalıtımı, hastaların birinci derece akrabalarında muayene",
    url: "https://pubmed.ncbi.nlm.nih.gov/15913726/",
  },
  bmiMeta2021: {
    type: "study",
    label:
      "International Brazilian Journal of Urology (2021): Vücut kitle indeksi ile varikosel arasındaki ilişki, 11 çalışmanın meta-analizi",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7712683/",
  },
  li2021: {
    type: "study",
    label:
      "Li ve ark., Reproductive Biology and Endocrinology (2021): Boy, kilo ve vücut kitle indeksinin varikosele etkisi, 18 çalışmanın meta-analizi",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7816346/",
  },
  gonzalez2014: {
    type: "study",
    label:
      "González, Frontiers in Pediatrics (2014): Varikosel ameliyatlarını adlandırmak için bir terim önerisi (damarlara ulaşılan yola göre)",
    url: "https://www.frontiersin.org/journals/pediatrics/articles/10.3389/fped.2014.00047/full",
  },
  tskSaglik: {
    type: "regulation",
    label:
      "Türk Silahlı Kuvvetleri, Jandarma Genel Komutanlığı ve Sahil Güvenlik Komutanlığı Sağlık Yeteneği Yönetmeliği (Resmî Gazete, 11.11.2016, sayı 29885; güncel metin)",
    url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20169431&MevzuatTur=21&MevzuatTertip=5",
  },
  tskSaglikTam: {
    type: "regulation",
    label:
      "Sağlık Yeteneği Yönetmeliği, ekleriyle birlikte tam metin: hastalıklar listesi, sınıflandırma çizelgeleri ve personel adayları değerlendirme çizelgesi (PDF)",
    url: "https://www.mevzuat.gov.tr/MevzuatMetin/21.5.20169431.pdf",
  },
  egmSaglik: {
    type: "regulation",
    label:
      "Emniyet Teşkilatı Sağlık Şartları Yönetmeliği (Resmî Gazete, 3.1.2018, sayı 30290; güncel metin)",
    url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=24288&MevzuatTur=7&MevzuatTertip=5",
  },
  egmSaglikEk: {
    type: "regulation",
    label:
      "Emniyet Teşkilatı Sağlık Şartları Yönetmeliği ekleri: sağlık bilgi formu (Ek-2) ve hastalık branşlarının sınıflandırılması (Ek-3) (Word belgesi)",
    url: "https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.24288-Ek.docx",
  },
  shgmSaglik: {
    type: "regulation",
    label:
      "Sivil Havacılık Genel Müdürlüğü (SHGM): Havacılık sağlık birimi ve SHT-MED talimatı (İngilizce)",
    url: "https://web.shgm.gov.tr/en/preview/7307-aeromedical-section-coordination-unit-ams-aeromedical-section",
  },
};

// Metin içi bağlantı sözdizimi: [görünen metin](/site-ici-yol#bolum).
// Yalnızca site içi yollar ("/" ile başlayan) bağlantıya dönüşür.
export const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

// Bağlantı sözdizimini atıp düz metin döndürür (JSON-LD, okuma süresi).
export function plainText(text) {
  return String(text).replace(INLINE_LINK, "$1");
}

export function slugify(text) {
  const map = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", İ: "i" };
  return text
    .replace(/[çğıöşüİ]/g, (c) => map[c])
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

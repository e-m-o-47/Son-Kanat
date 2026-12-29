const $ = s => document.querySelector(s);
const R = (a, b) => a + Math.random() * (b - a);
const ready = fn => document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', fn, { once: true })
  : fn();

const S = {
  EX: ['Nesli tükenmiş', 'Hayatta tek bir birey bile kalmadı.', '#b04a37'],
  EW: ['Doğada tükenmiş', 'Yalnızca insan bakımında yaşıyor.', '#7b5273'],
  CR: ['Kritik tehlikede', 'Yok olmasına çok az kaldı.', '#d1553b'],
  EN: ['Tehlikede', 'Sayıları hızla azalıyor.', '#d99a35']
};

const NO = 'Bu kuşun güvenilir bir ses kaydı yok; ya kayıt teknolojisinden önce yok oldu ya da hiç kaydedilemedi.';

const D = [
  {ad:'Dodo',bil:'Raphus cucullatus',d:'EX',yer:'Mauritius Adası',z:'17. yüzyıl sonlarında yok oldu',w:'Dodo',s:0,
   h:'Uçamayan bu iri güvercin akrabası, insandan hiç korkmadan yaşadığı adada yalnızca birkaç on yıl dayanabildi. Gemilerle gelen sıçanlar, domuzlar ve avcılık yuvalarını yok etti.',f:'İngilizcedeki “dead as a dodo” deyimi bu kuştan gelir.'},
  {ad:'Yolcu güvercini',bil:'Ectopistes migratorius',d:'EX',yer:'Kuzey Amerika',z:'Son birey Martha, 1914’te öldü',w:'Passenger pigeon',s:0,
   h:'Bir zamanlar milyarlarca bireyle gökyüzünü karartan sürüler oluşturdu. Aşırı avlanma ve orman kaybı onları birkaç on yılda yok etti.',f:'Son birey Martha, Cincinnati Hayvanat Bahçesi’nde öldü.'},
  {ad:'Büyük auk',bil:'Pinguinus impennis',d:'EX',yer:'Kuzey Atlantik',z:'1844’te son çift öldürüldü',w:'Great auk',s:0,
   h:'Penguene benzeyen ama onunla akraba olmayan, uçamayan bir deniz kuşuydu. Tüyü, yağı ve eti için avlandı; son çift İzlanda açıklarındaki Eldey Adası’nda öldürüldü.',f:'“Penguen” adı önce bu kuşa verilmişti.'},
  {ad:'Huia',bil:'Heteralocha acutirostris',d:'EX',yer:'Yeni Zelanda',z:'Son güvenilir gözlem 1907',w:'Huia',s:0,
   h:'Erkek ve dişinin gagaları birbirinden çok farklıydı: erkeğinki kısa ve düz, dişininki uzun ve kavisliydi. Orman kaybı ve tüy avı sonunu getirdi.',f:'Kuyruk tüyleri Maori kültüründe çok değerliydi.'},
  {ad:'Karolina papağanı',bil:'Conuropsis carolinensis',d:'EX',yer:'Kuzey Amerika’nın doğusu',z:'Son tutsak birey 1918’de öldü',w:'Carolina parakeet',s:0,
   h:'ABD’nin doğusundaki tek yerli papağandı. Tarım zararlısı sayılıp avlandı, tüyleri şapka modası için kullanıldı.',f:'Renkli tüyler uğruna yapılan şapka modası yok oluşu hızlandırdı.'},
  {ad:'Kauaʻi ʻōʻō',bil:'Moho braccatus',d:'EX',yer:'Kauaʻi, Hawaii',z:'1987’de son ses duyuldu; 2023’te tükenmiş ilan edildi',w:'Kauaʻi ʻōʻō',s:'Moho braccatus',
   h:'Tek başına kalan son erkek, eşini çağıran şarkısını yıllarca söyledi; hiçbir zaman yanıt gelmedi. O şarkının kaydı bugün hâlâ dinlenebiliyor.',f:'Sıtma taşıyan sivrisinekler ve orman kaybı Hawai ormankuşlarının en büyük tehditlerindendi.'},
  {ad:'Spix ara papağanı',bil:'Cyanopsitta spixii',d:'EW',yer:'Bahia, Brezilya',z:'2000’de son vahşi birey kayboldu; yeniden salım denemeleri sürüyor',w:"Spix's macaw",s:'Cyanopsitta spixii',
   h:'“Rio” filmindeki mavi papağanın gerçek akrabası. Yasadışı kuş ticareti doğadaki son bireyleri yok etti; bugün yüzlerce birey bakım altında ve doğaya geri salma çalışmaları devam ediyor.',f:'Tüm bakım altındaki bireyler, çok küçük bir kurucu gruptan türedi.'},
  {ad:'Kakapo',bil:'Strigops habroptilus',d:'CR',yer:'Yeni Zelanda',z:'Birkaç yüz birey; hepsi tek tek izleniyor',w:'Kakapo',s:'Strigops habroptilus',
   h:'Dünyanın en ağır papağanı: uçamaz ve geceleri aktiftir. Üreme sezonunda erkekler, kilometrelerce öteden duyulan alçak “boom” sesleri çıkarır.',f:'Rimu ağacı bol meyve verdiği yıllarda ürer; bazı yıllar hiç yavru çıkmaz.'},
  {ad:'Kaliforniya akbabası',bil:'Gymnogyps californianus',d:'CR',yer:'Kaliforniya, Arizona, Utah, Baja',z:'1982’de 22 birey kalmıştı; bugün 500’den fazla',w:'California condor',s:'Gymnogyps californianus',
   h:'Kuzey Amerika’nın en büyük kara kuşu. Av kurşunuyla zehirlenmiş leşler yedikleri için ölüyorlardı; son vahşi bireyler üretim programı için yakalandı ve tür yavaş yavaş geri döndü.',f:'Kanat açıklığı üç metreyi bulabilir.'},
  {ad:'Filipin kartalı',bil:'Pithecophaga jefferyi',d:'CR',yer:'Filipinler',z:'Birkaç yüz çift kaldığı düşünülüyor',w:'Philippine eagle',s:'Pithecophaga jefferyi',
   h:'Dünyanın en güçlü kartallarından biri. Tek bir çiftin avlanması için bile geniş, bozulmamış yağmur ormanı gerekir; ormansızlaşma bu yüzden onu çok sert vurdu.',f:'Filipinler’in ulusal kuşudur.'},
  {ad:'Sibirya turnası',bil:'Leucogeranus leucogeranus',d:'CR',yer:'Sibirya’dan Çin ve İran’a göç yolu',z:'Batı sürüsü neredeyse tükendi',w:'Siberian crane',s:'Leucogeranus leucogeranus',
   h:'Bembeyaz tüyleri ve kırmızı yüzüyle binlerce kilometre göç eder. Bataklıkların kuruması ve göç yolundaki avcılık sayılarını eritti.',f:'Turnalar genellikle ömür boyu aynı eşle kalır.'},
  {ad:'Kelaynak',bil:'Geronticus eremita',d:'EN',yer:'Birecik, Şanlıurfa (Türkiye); Fas',z:'Birecik’teki koruma programıyla ayakta',w:'Northern bald ibis',s:'Geronticus eremita',
   h:'Bir zamanlar Orta Avrupa’dan Ortadoğu’ya kadar yaşıyordu. Bugün Türkiye’de Birecik’te, kayalıklardaki koloni ve koruma programı sayesinde varlığını sürdürüyor; her yıl şubatta göçten dönüp yuvalarına yerleşiyor.',f:'Başı tüysüzdür; adı da buradan gelir.'},
  {ad:'Çığlıkçı turna',bil:'Grus americana',d:'EN',yer:'Kuzey Amerika',z:'1940’larda 20’nin altına düşmüştü; bugün 800 dolayında',w:'Whooping crane',s:'Grus americana',
   h:'Kuzey Amerika’nın en uzun kuşu. Bir zamanlar yok olmak üzereyken yıllar süren koruma ve üretim çalışmalarıyla sayısı yavaş yavaş arttı.',f:'Boyu yaklaşık 1,5 metredir.'},
  {ad:'Moa',bil:'Dinornis robustus',d:'EX',yer:'Yeni Zelanda',z:'İnsanın gelişinden birkaç yüz yıl sonra, yaklaşık 600 yıl önce tükendi',w:'Moa',s:0,
   h:'Uçamayan dev kuşlardı; en büyük türlerin boyu üç metreye yaklaşabiliyordu. İlk yerleşimcilerin avı ve orman yangınları, birkaç yüz yılda dokuz moa türünün hepsini yok etti.',f:'Moaların kanat kalıntısı bile yoktu.'},
  {ad:'Haast kartalı',bil:'Hieraaetus moorei',d:'EX',yer:'Yeni Zelanda (Güney Ada)',z:'Yaklaşık 600 yıl önce tükendi',w:"Haast's eagle",s:0,
   h:'Bilinen en büyük kartal; kocaman pençeleriyle moa avlardı. Ana avı olan moalar yok olunca kendisi de yaşayamadı.',f:'Ana avı tükenince kendi nesli de tükendi.'},
  {ad:'Fil kuşu',bil:'Aepyornis maximus',d:'EX',yer:'Madagaskar',z:'Yaklaşık bin yıl önce tükendi',w:'Elephant bird',s:0,
   h:'Madagaskar’ın uçamayan dev kuşu. Yumurtası, bilinen en büyük kuş yumurtalarındandı. İnsanın adaya gelişi, avlanma ve yaşam alanı kaybı sonunu getirdi.',f:'Fosil yumurtaları bugün müzelerde sağlam olarak duruyor.'},
  {ad:'Labrador ördeği',bil:'Camptorhynchus labradorius',d:'EX',yer:'Kuzey Amerika’nın kuzeydoğu kıyıları',z:'Son kesin kayıt 1875',w:'Labrador duck',s:0,
   h:'Kıyılarda kabuklu deniz canlılarıyla beslenen bir deniz ördeğiydi. Hiç yaygın olmadı; 1800’lerin sonunda sessizce kayboldu.',f:'Yok oluşunun nedeni hâlâ tam olarak bilinmiyor.'},
  {ad:'Stephens Adası çıtkuşu',bil:'Traversia lyalli',d:'EX',yer:'Stephens Adası, Yeni Zelanda',z:'1890’larda yok oldu',w:'Stephens Island wren',s:0,
   h:'Uçamayan tek ötücü kuş olarak bilinir. Adaya fener yapılınca gelen insanlar ve evcil kediler, dünyanın tek yaşam alanı olan bu küçük adada türü hızla yok etti.',f:'Bilinen tüm örnekler çok kısa bir sürede toplandı.'},
  {ad:'Fildişi gagalı ağaçkakan',bil:'Campephilus principalis',d:'CR',yer:'ABD’nin güneydoğu bataklık ormanları, Küba',z:'1944’ten beri kesin gözlem yok; muhtemelen tükenmiş',w:'Ivory-billed woodpecker',s:'Campephilus principalis',
   h:'Amerika’nın en büyük ağaçkakanıydı ve yaşlı bataklık ormanlarına bağımlıydı. 2021’de ABD yetkilileri tükenmiş ilan etmeyi önerdi; uzmanlar ise hâlâ bir ihtimal olduğunu savunuyor.',f:'Sesi 1935’te Louisiana’daki ormanda kaydedilmişti.'},
  {ad:'Kaşıkgaga',bil:'Calidris pygmaea',d:'CR',yer:'Çukotka (Rusya) üreme alanı; Güneydoğu Asya kışlakları',z:'Birkaç yüz birey kaldığı tahmin ediliyor',w:'Spoon-billed sandpiper',s:'Calidris pygmaea',
   h:'Gagasının ucu kaşık gibi yassılaşmış, serçeden biraz büyük bir kıyı kuşu. Kışladığı çamurlu kıyıların yok olması ve tuzaklar sayısını hızla azalttı; bugün yumurtadan çıkarılıp yetiştirilen yavrularla destekleniyor.',f:'Kaşık biçimli gagasıyla çamuru süzerek beslenir.'},
  {ad:'Sosyal kızkuşu',bil:'Vanellus gregarius',d:'CR',yer:'Kazakistan bozkırları; Orta Doğu ve Doğu Afrika’ya göç',z:'Son otuz yılda çok hızlı azaldı',w:'Sociable lapwing',s:'Vanellus gregarius',
   h:'Bozkırda yuva yapan, uzun göçler yapan bir kızkuşu. Bozkırların tarıma açılması ve göç yolundaki kayıplar sayısını azalttı; tam nedenler hâlâ araştırılıyor.',f:'Göç yolunun Türkiye’ye de uzandığı biliniyor.'},
  {ad:'Hint toyu',bil:'Ardeotis nigriceps',d:'CR',yer:'Hindistan (Racastan ve çevresi)',z:'150’den az birey kaldığı tahmin ediliyor',w:'Great Indian bustard',s:'Ardeotis nigriceps',
   h:'Hint çayırlarının ağır ve görkemli kuşu. Çayırların tarıma açılması ve ağır gövdesi yüzünden elektrik hatlarına çarpmalar en büyük tehditler.',f:'Dünyanın en ağır uçan kuşları arasındadır.'},
  {ad:'Madagaskar patkası',bil:'Aythya innotata',d:'CR',yer:'Madagaskar',z:'1991’den sonra tükendi sanıldı; 2006’da yeniden bulundu',w:'Madagascar pochard',s:'Aythya innotata',
   h:'2006’da kuzeydeki küçük bir krater gölünde 9 yetişkin ve 4 yavru bulunana dek yok oldu sanılıyordu. Üretim programıyla çoğaltılan kuşlar 2018’de Sofia Gölü’ne salındı.',f:'Yavruları, göllere sokulan yabancı balıklar yüzünden büyüyemiyordu.'},
  {ad:'Hawaii kargası (ʻalalā)',bil:'Corvus hawaiiensis',d:'EW',yer:'Hawaii Adası',z:'2002’de doğadaki son kuş kayboldu; yeniden salım denemeleri 2016’dan beri sürüyor',w:'Hawaiian crow',s:'Corvus hawaiiensis',
   h:'Hawaii’ye özgü bu karga, yaşam alanı kaybı ve kuş sıtması yüzünden doğadan silindi. Bugün yüz civarı birey bakım altında; bir kısmı yeniden doğaya salınmak için hazırlanıyor.',f:'Yiyecek bulmak için çubuk gibi aletler kullandığı gösterildi.'},
  {ad:'Guam yalıçapkını (sihek)',bil:'Todiramphus cinnamominus',d:'EW',yer:'Guam; şimdi Palmyra Atolü’nde deneme salımı',z:'Doğada son gözlem 1988; 2024’ten beri Palmyra Atolü’nde',w:'Guam kingfisher',s:'Todiramphus cinnamominus',
   h:'Guam’a yanlışlıkla taşınan kahverengi ağaç yılanı adanın yerli kuşlarını yok etti. Sihekin çoğu insan bakımında; 2024’te yılansız Palmyra Atolü’ne yapılan salımla yeniden doğaya dönüş başladı.',f:'Yerel Chamorro dilindeki adı “sihek”tir.'},
  {ad:'Takahē',bil:'Porphyrio hochstetteri',d:'EN',yer:'Yeni Zelanda',z:'1898’den sonra tükendi sanıldı; 1948’de yeniden bulundu; bugün 500 civarında',w:'Takahē',s:'Porphyrio hochstetteri',
   h:'Mavi-yeşil renkli, uçamayan iri bir su tavuğu akrabası. 1948’de Fiordland’ın uzak vadilerinde yeniden bulundu; koruma çalışmalarıyla sayısı yavaş yavaş artıyor.',f:'“Yok oldu” denen bir kuşun geri dönebileceğinin en ünlü örneklerinden biridir.'}
];

/* --- yaşam bilgileri ve yeni türler --- */
const YA = {
  'Dodo':['Mauritius’un ormanlarında küçük gruplar halinde yerde dolaşır, meyve arardı; adada yırtıcı olmadığı için uçmaya ihtiyacı yoktu.','Düşmüş meyveler, tohumlar ve kökler.','Yerdeki yuvaya tek yumurta bıraktığı sanılıyor.','1 metre dolayında; 10–20 kg.'],
  'Yolcu güvercini':['Yiyecek için dev sürüler halinde dolaşır, bir ormanı tüketince diğerine geçerdi; yuva koloniler kilometrelerce uzanabilirdi.','Meşe palamudu, kestane, tohum ve meyve.','Ağaçlarda dev koloniler; her yuvada tek yumurta.','Yaklaşık 40 cm; 300 g civarı.'],
  'Büyük auk':['Karada beceriksiz, suda çok çevikti; kanatlarını yüzmek için kullanıp derinlere dalarak balık avlardı.','Balık ve kabuklular.','Kayalık adalarda kalabalık koloniler; tek yumurta.','Yaklaşık 75–85 cm; 5 kg dolayında.'],
  'Huia':['Çiftler birlikte avlanırdı: erkek gagasıyla kabuğu yarar, dişi uzun, kavisli gagasıyla ağacın derinindeki larvaları çekerdi.','Ağaç kabuğunun altındaki böcek larvaları.','Ağaç oyuklarında; çiftler uzun süre birlikte kalırdı.','Yaklaşık 45 cm.'],
  'Karolina papağanı':['Nehir kıyısındaki yaşlı ağaçlarda sürüler halinde gezer, gece birlikte tüner, gün boyu gürültülü seslerle çağrışırdı.','Ağaç tohumları, meyveler ve zaman zaman tarım ürünleri.','Ağaç oyuklarında, sürü halinde.','Yaklaşık 30 cm.'],
  'Kauaʻi ʻōʻō':['Yağmur ormanlarında çiçekten çiçeğe dolaşır, sarı tüyleri ve ağaçlar arasında yankılanan ötüşüyle tanınırdı.','Çiçek nektarı ve böcekler.','Ağaç oyuklarında.','Yaklaşık 20 cm.'],
  'Spix ara papağanı':['Nehir kıyısındaki ağaçlıklarda çiftler ya da küçük gruplar halinde uçar, ağaç oyuklarına yuva yapardı.','Caatinga bitkilerinin tohum ve meyveleri.','Yaşlı ağaç oyuklarında.','Yaklaşık 55 cm.'],
  'Kakapo':['Geceleri aktif; gündüz bitki örtüsünde saklanır, yüksek ağaçlara tırmanıp süzülerek iner. Dişi yavrusunu tek başına büyütür.','Yaprak, meyve, tohum ve kökler.','Yerde, kök ya da ağaç gövdesi altında.','Yaklaşık 60 cm; 2–4 kg.'],
  'Kaliforniya akbabası':['Sıcak hava akımlarıyla saatlerce süzülür, günde yüzlerce kilometre uçup leş arar.','Büyük memelilerin leşleri.','Kayalık uçurum ya da ağaç oyuğunda; genellikle iki yılda bir tek yumurta.','Kanat açıklığı yaklaşık 3 m; 10 kg dolayında.'],
  'Filipin kartalı':['Yaşlı yağmur ormanı ağaçlarının üzerinde pusu kurar; tek bir çift geniş bir ormanı avlanma alanı olarak savunur.','Maymun, uçan sincap, yarasa ve büyük kuşlar.','Çok yüksek ağaçlarda dev yuva; tek yumurta, genellikle iki yılda bir.','Kanat açıklığı yaklaşık 2 m; 4–8 kg.'],
  'Sibirya turnası':['Çiftler uyumlu çağrılarla bağlarını pekiştirir; sonbaharda binlerce kilometre uzaktaki kışlaklara göç eder.','Bataklık bitkilerinin kökleri ve yumruları, balık, kurbağa.','Tundra bataklıklarında yerde; genellikle iki yumurta.','Yaklaşık 1,4 m; kanat açıklığı 2 m’yi aşar.'],
  'Kelaynak':['Kayalıklarda koloniler halinde yuva yapar, gün boyu açık arazide yiyecek arar, geceleri kayalıkta toplu konaklar.','Böcek, kertenkele ve küçük omurgasızlar.','Kayalık uçurumlarda koloni; 2–3 yumurta.','Yaklaşık 75 cm; kanat açıklığı 130 cm.'],
  'Çığlıkçı turna':['Her yıl Kanada’daki üreme alanlarıyla Teksas kıyısı arasında yaklaşık 4.000 km göç eder.','Mavi yengeç, kabuklular, balık ve bataklık yumruları.','Sulak alanlarda yerde; genellikle iki yumurta.','Yaklaşık 1,5 m; kanat açıklığı 2,3 m.'],
  'Moa':['Orman ve çalılıkta tek başına otlar, yürüyerek geniş alanlara yayılırdı.','Yaprak, dal, meyve ve tohum.','Yerde basit bir yuva çukuru; az sayıda yumurta.','Büyük türlerde 2–3 m; 200 kg’ı aşan ağırlık.'],
  'Haast kartalı':['Dağlık ormanlarda yüksekten süzülür, hızla inip pençeleriyle kendinden çok daha ağır moaları yakalardı.','Moa ve diğer uçamayan kuşlar.','Yüksek kayalıklarda yuva olduğu sanılıyor.','Kanat açıklığı yaklaşık 2–3 m; 10–15 kg.'],
  'Fil kuşu':['Madagaskar’ın ormanlarında ve çalılıklarında yavaşça dolaşan, uçamayan dev bir otçuldu.','Meyve, yaprak ve tohum.','Yerde yuva; son derece büyük yumurtalar.','Yaklaşık 3 m; 400 kg’a kadar.'],
  'Labrador ördeği':['Kıyı sularında dalıp kabuklu hayvanlar arar, kış aylarında Atlantik kıyılarında küçük sürüler oluştururdu.','Midye ve diğer yumuşakçalar.','Kıyıya yakın adalarda olduğu tahmin ediliyor.','Yaklaşık 50 cm.'],
  'Stephens Adası çıtkuşu':['Küçük, farelere benzer biçimde çalılıkların altında koşturur, geceleri aktif olurdu.','Böcek ve küçük omurgasızlar.','Yer yakınındaki bitki örtüsünde yuva.','Yaklaşık 10 cm.'],
  'Fildişi gagalı ağaçkakan':['Yaşlı bataklık ormanlarında ölü ve ölmekte olan ağaçların kabuğunu kazıyarak böcek larvası arar; her çifte kilometrekarelerce orman gerekirdi.','Ağaç kabuğu altındaki böcek larvaları ve meyveler.','Büyük ağaç oyuklarında; 1–5 yumurta.','Yaklaşık 50 cm; kanat açıklığı 75 cm.'],
  'Kaşıkgaga':['Çamurlu kıyılarda gagasını yan yana sallayarak yiyecek süzer; kışı Güneydoğu Asya kıyı çamurluklarında geçirir.','Çamurdaki küçük omurgasızlar.','Tundrada yerde, yosun ve çalılar arasında.','Yaklaşık 15 cm.'],
  'Sosyal kızkuşu':['Kazakistan bozkırında koloniler halinde yuva yapar; yavrular büyüdükçe kış için Orta Doğu ve Afrika’ya göç eder.','Böcek ve yumuşakçalar.','Bozkırda yerde basit bir çukur.','Yaklaşık 30 cm.'],
  'Hint toyu':['Açık çayırlarda yüzlerce metre uzaktan bile dikkat çeken, sakin adımlarla yürüyen iri bir kuş.','Çekirge, böcek, tohum ve küçük kemirgenler.','Yerde, açık çayırda tek yumurta.','Yaklaşık 1 m; 15 kg’a kadar.'],
  'Madagaskar patkası':['Küçük, sığ göllerde dalıp sualtı bitkileri ve omurgasızlar arar.','Su bitkileri ve omurgasızlar.','Sazlıkta, suya yakın yuva.','Yaklaşık 50 cm.'],
  'Hawaii kargası (ʻalalā)':['Dağ ormanlarında meyve arar, taşlarla ve çubuklarla yiyecek elde eder; çiftleriyle sıkı bir bağ kurar.','Meyve, böcek ve yumurta.','Yüksek ağaç dallarında yuva.','Yaklaşık 50 cm.'],
  'Guam yalıçapkını (sihek)':['Ormanlık alanlarda alçak dallardan yere atlayıp böcek ve küçük kertenkele avlardı.','Böcek, kertenkele ve küçük omurgasızlar.','Çürümüş ağaç gövdesindeki oyuklarda.','Yaklaşık 22 cm.'],
  'Takahē':['Dağ çayırlarında otlar, gövdeleri bir ayağıyla tutup öteki ayağıyla yaprakları yer.','Kamış otu ve çimen.','Otlar arasında yerde yuva; genellikle 1–2 yumurta.','Yaklaşık 63 cm; 2–3 kg.']
};

D.push(
  {ad:'Rodrigues solitaire',bil:'Pezophaps solitaria',d:'EX',yer:'Rodrigues Adası, Hint Okyanusu',z:'1760’lar civarında tükendi',w:'Rodrigues solitaire',s:0,
   h:'Dodonun yakın akrabası olan bu uçamayan kuş, insan gelmeden önce hiçbir yırtıcıyla karşılaşmamıştı. Yerleşimcilerin getirdiği kediler, domuzlar ve avlanma sonunu getirdi.',f:'Erkekler kanatlarındaki kemik topuzlarla dövüşür ve kanat çırparak uzaktan duyulan bir ses çıkarırdı.'},
  {ad:'Fundalık tavuğu',bil:'Tympanuchus cupido cupido',d:'EX',yer:'Kuzey Amerika’nın doğu kıyıları; son sığınak Martha’s Vineyard',z:'Son birey “Booming Ben” 1932’de öldü',w:'Heath hen',s:'Tympanuchus cupido',
   h:'Bir zamanlar New England’dan Virginia’ya uzanan fundalıklarda yaşıyordu. Avlanma ve yaşam alanı kaybı onu Martha’s Vineyard Adası’na sıkıştırdı; orada da yangın, yırtıcılar ve hastalık son bireyleri yok etti.',f:'Son birey Ben, yıllarca tek başına “boom” sesleri çıkararak eş çağırdı.'},
  {ad:'Bachman ötleğeni',bil:'Vermivora bachmanii',d:'EX',yer:'ABD’nin güneydoğusu; kışlak Küba',z:'1962’den beri kesin gözlem yok; 2023’te ABD tükenmiş ilan etti',w:"Bachman's warbler",s:'Vermivora bachmanii',
   h:'Kuzey Amerika’nın en nadir ötücülerindendi. Bataklık ormanlarındaki sık kamışlıklara bağımlıydı; bu alanlar tarıma açılınca tür de kayboldu.',f:'Yazı ABD’nin bataklık ormanlarında, kışı Küba’da geçirirdi.'},
  {ad:'Eskimo kervançulluğu',bil:'Numenius borealis',d:'CR',yer:'Kuzey Kanada tundrası; kışlak Güney Amerika pampaları',z:'1960’lardan beri kesin kayıt yok; muhtemelen tükenmiş',w:'Eskimo curlew',s:0,
   h:'Tundradan pampalara uzanan uzun göç yoluyla tanınan, bir zamanlar büyük sürüler oluşturan bir kervançulluğuydu. İlkbahar göçünde on binlercesinin vurulması ve çayırların tarıma açılması sayısını çökertti.',f:'Göç yolu gidiş-dönüş yaklaşık 30.000 kilometreyi buluyordu.'},
  {ad:'Turuncu karınlı papağan',bil:'Neophema chrysogaster',d:'CR',yer:'Tazmanya (üreme), Güney Avustralya kıyıları (kış)',z:'Doğada birkaç düzine ile yüz kadar birey',w:'Orange-bellied parrot',s:'Neophema chrysogaster',
   h:'Her yıl Bass Boğazı’nı aşarak göç eden nadir papağanlardan biri. Kışladığı kıyı bataklıklarının yok olması sayısını azalttı; bakım altında üretilen kuşlar doğaya salınıyor.',f:'Yaklaşık 45 gram ağırlığındaki bu küçük kuş, açık denizi aşar.'},
  {ad:'Sarı göğüslü kirazkuşu',bil:'Emberiza aureola',d:'CR',yer:'Kuzey Avrasya’dan Japonya’ya; kışlak Güneydoğu Asya',z:'1980’den bu yana yüzde 90’a yakın azaldı',w:'Yellow-breasted bunting',s:'Emberiza aureola',
   h:'Bir zamanlar Finlandiya’dan Japonya’ya uzanan geniş bir kuşakta milyonlarca birey sayılıyordu. Kışlaklarında yakalanıp yenmesi başlıca nedenlerden biri oldu.',f:'Bir zamanlar en yaygın kuşlardan biriyken bugün kritik tehlikededir.'},
  {ad:'Afrika pengueni',bil:'Spheniscus demersus',d:'CR',yer:'Güney Afrika ve Namibya kıyıları',z:'2024’te kritik tehlikede sınıfına alındı',w:'African penguin',s:'Spheniscus demersus',
   h:'Soğuk Benguela akıntısının balık bereketli sularında yaşar. Aşırı balık avı, yağ sızıntıları, değişen deniz koşulları ve yuva alanı kaybı sayısını bir yüzyılda çok düşürdü.',f:'Eşek anırmasına benzeyen sesi yüzünden “eşek pengueni” de denir.'},
  {ad:'Japon turnası',bil:'Grus japonensis',d:'EN',yer:'Hokkaido, Doğu Rusya, Kuzeydoğu Çin, Kore yarımadası',z:'Japonya’da yok sanılırken 1924’te yirmi kadar birey yeniden bulundu',w:'Red-crowned crane',s:'Grus japonensis',
   h:'Japon kültüründe uzun ömür ve sadakat simgesidir. Sulak alanların kurutulması sayısını azalttı; Hokkaido’daki küçük sürü ise koruma ve kışlık besleme çalışmalarıyla çoğaldı.',f:'Çiftler dans ve uyumlu çağrılarla bağlarını sürekli pekiştirir.'},
  {ad:'Gözlüklü karabatak',bil:'Urile perspicillatus',d:'EX',yer:'Bering Adası, Komandor Adaları (Kuzey Pasifik)',z:'1850 civarında tükendi',w:'Spectacled cormorant',s:0,
   h:'Göz çevresindeki beyaz halkalardan adını alan, neredeyse hiç uçamayan iri bir deniz kuşuydu. Adalara gelen balina avcıları ve tilkiler onu birkaç on yılda yok etti.',f:'Bilinen tüm müze örnekleri yalnızca birkaç adadan toplanmıştır.'},
  {ad:'Laysan sutavuğu',bil:'Zapornia palmeri',d:'EX',yer:'Laysan ve Midway Adaları (Hawaii)',z:'1944’te tükendi',w:'Laysan rail',s:0,
   h:'Uçamayan, meraklı ve hızlı koşan küçük bir ada kuşuydu. Laysan Adası’na bırakılan tavşanların bitki örtüsünü yok etmesi ve II. Dünya Savaşı’nda Midway’e sıçrayan sıçanlar sonunu getirdi.',f:'Koruma amacıyla Midway Adası’na taşınmıştı ama sıçan istilası orada da türün sonu oldu.'},
  {ad:'Socorro kumrusu',bil:'Zenaida graysoni',d:'EW',yer:'Socorro Adası, Meksika',z:'Doğada son kez 1972’de görüldü; yalnızca bakım altında yaşıyor',w:'Socorro dove',s:'Zenaida graysoni',
   h:'Adaya getirilen yabani kediler ve otlayan koyunlar bu uysal ada kumrusunu doğadan sildi. Bugün dünya genelindeki kuş parklarında yetiştirilip adaya geri döndürülmeye hazırlanıyor.',f:'İnsandan neredeyse hiç kaçmadığı için avcılara karşı çok savunmasızdı.'},
  {ad:'Alagoas hokkosu',bil:'Mitu mitu',d:'EW',yer:'Alagoas ve Pernambuco, Brezilya',z:'1980’lerde doğada tükendi; yeniden salım çalışmaları sürüyor',w:'Alagoas curassow',s:'Mitu mitu',
   h:'Brezilya’nın Atlantik kıyı ormanlarının şeker kamışı tarlalarına dönüştürülmesi ve avcılık onu doğadan sildi. Son kalan birkaç bireyden çoğaltılan kuşlar yeniden ormana salınmaya başlandı.',f:'Kırmızımsı şişkin gagası ve parlak siyah tüyleriyle tanınır.'},
  {ad:'İmparator ağaçkakanı',bil:'Campephilus imperialis',d:'CR',yer:'Batı Sierra Madre Dağları, Meksika',z:'1956’dan beri kesin kayıt yok; muhtemelen tükenmiş',w:'Imperial woodpecker',s:0,
   h:'Dünyanın bilinen en büyük ağaçkakanıydı; boyu 60 santimetreye yaklaşıyordu. Yaşlı çam ormanlarının kesilmesi ve avlanma onu yok oluşun eşiğine getirdi.',f:'Fildişi gagalı ağaçkakanın daha iri Meksikalı akrabasıdır.'},
  {ad:'Mavi gözlü yer kumrusu',bil:'Columbina cyanopis',d:'CR',yer:'Cerrado savanları, Brezilya',z:'75 yıl boyunca yok sanıldı; 2015’te yeniden keşfedildi',w:'Blue-eyed ground dove',s:'Columbina cyanopis',
   h:'1941’den 2015’e kadar hiç görülmediği için nesli tükendi sanılıyordu. Brezilya’nın Cerrado bölgesinde yeniden bulunduğunda doğada yalnızca birkaç düzine birey kalmıştı.',f:'Adını parlak mavi irislerinden alır.'},
  {ad:'Palila',bil:'Loxioides bailleui',d:'CR',yer:'Mauna Kea yanardağı yamaçları, Hawaii',z:'Yalnızca dar bir dağ ormanı kuşağında yaşıyor',w:'Palila',s:'Loxioides bailleui',
   h:'Beslenmek ve yuva yapmak için neredeyse tamamen māmane ağaçlarına bağımlı olan altın başlı bir Hawaii ispinozudur. Yabani koyunlar ağaçları yok edince yaşam alanı hızla daraldı.',f:'Zehirli māmane tohumlarını sindirebilen nadir canlılardandır.'},
  {ad:'Kagu',bil:'Rhynochetos jubatus',d:'EN',yer:'Yeni Kaledonya',z:'Doğada bin civarı birey kaldığı tahmin ediliyor',w:'Kagu',s:'Rhynochetos jubatus',
   h:'Neredeyse hiç uçamayan, kül grisi tüylü ve uzun tepeli bu gizemli kuş “ormanın hayaleti” olarak bilinir. Adadaki köpekler, kediler ve domuzlar en büyük tehdittir.',f:'Sabahları çiftler halinde horoz ötüşüyle köpek havlaması karışımı sesler çıkarır.'},
  {ad:'Kıyı yağmurcunu (tūturuatu)',bil:'Thinornis novaeseelandiae',d:'EN',yer:'Yeni Zelanda’nın yırtıcısız açık deniz adaları',z:'Doğada yalnızca birkaç yüz birey',w:'Shore plover',s:'Thinornis novaeseelandiae',
   h:'Bir zamanlar Yeni Zelanda kıyılarında yaygındı; ancak sıçan ve kedilerin gelmesiyle anakaradan tamamen silindi. Bugün yalnızca yırtıcılardan arındırılmış küçük adalarda yaşayabiliyor.',f:'Dünyanın en nadir kıyı kuşlarından biridir.'},
  {ad:'Güney Adası kōkakosu',bil:'Callaeas cinereus',d:'CR',yer:'Yeni Zelanda (Güney Adası)',z:'2007’den beri kesin kanıt yok; çok az bireyin kalmış olabileceği düşünülüyor',w:'South Island kokako',s:'Callaeas cinereus',
   h:'Turuncu gaga ibikleri ve ormanlarda yankılanan org benzeri ötüşüyle tanınan gizemli bir ötücüdür. Kākāpo gibi o da adaya getirilen kakım ve sıçanlardan ağır darbe aldı.',f:'Uçmaktan çok güçlü bacaklarıyla dallar arasında sıçrayarak ilerler.'}
  );

Object.assign(YA, {
  'Rodrigues solitaire':['Ormanlarda genellikle tek başına dolaşır, bölgesini kıskançlıkla savunur; rakiplerini kanat topuzlarıyla kovardı.','Meyve, tohum ve yeşil bitkiler; yemeği öğütmek için taş yutardı.','Yapraklardan yuva; tek yumurta.','Yaklaşık 90 cm; erkekleri 20 kg’ı geçebilirdi.'],
  'Fundalık tavuğu':['Üreme mevsiminde erkekler açık fundalıklarda toplanır, boyun keselerini şişirip “boom” sesleriyle dişilere gösteri yapardı.','Tohum, meşe fidanı, böcek ve meyve.','Çalıların dibinde yerde; 8–12 yumurta.','Yaklaşık 43 cm.'],
  'Bachman ötleğeni':['Sazlık ve bataklık ormanlarında alçak dallarda böcek ve larva arardı.','Böcek ve larvalar.','Alçak çalılıkta küçük bir yuva.','Yaklaşık 11 cm.'],
  'Eskimo kervançulluğu':['Yazı tundrada çalı meyveleri yiyerek geçirir, sonbaharda Atlantik üzerinden Güney Amerika’ya, ilkbaharda ise Amerika’nın çayırlarından kuzeye döner.','Tundrada çalı meyveleri; çayırlarda çekirge ve böcekler.','Tundra zemininde basit bir çukur.','Yaklaşık 30 cm.'],
  'Turuncu karınlı papağan':['Yazın Tazmanya’nın batısında ağaç oyuklarına yuva yapar, kışın anakaradaki tuzlu bataklıklarda tohum arar.','Tuz bataklığı bitkilerinin tohumları.','Ağaç oyuklarında; 4–5 yumurta.','Yaklaşık 20 cm.'],
  'Sarı göğüslü kirazkuşu':['Yazın nemli çayırlarda ve nehir kıyısı çalılıklarında yuva yapar; kışı Güneydoğu Asya’da tarlalarda büyük sürüler halinde geçirirdi.','Yazın böcekler, kışın tohum ve tahıl.','Otlar arasında yerde ya da alçak dalda fincan biçimli yuva.','Yaklaşık 14 cm.'],
  'Afrika pengueni':['Sardalya ve hamsi sürülerini kovalayarak kıyıdan kilometrelerce açığa dalar; yavrularını çiftler nöbetleşe besler.','Sardalya, hamsi ve küçük balıklar.','Kum ya da kaya oyuklarında; genellikle 2 yumurta.','Yaklaşık 60–70 cm; 2–4 kg.'],
  'Japon turnası':['Yazın sazlık bataklıklarda yuva kurar, kışın donmayan akarsu kıyılarında toplanır; çiftler birlikte dans eder.','Balık, böcek, su bitkileri ve tahıl.','Sazlıkta yerde; genellikle 2 yumurta.','Yaklaşık 1,5 m; kanat açıklığı 2,4 m.'],
  'Gözlüklü karabatak':['Kayalık kıyılarda büyük gruplar halinde dinlenir, soğuk Kuzey Pasifik sularına dalarak dip balıkları ve kabuklular avlardı.','Balık, kabuklu deniz canlıları ve yumuşakçalar.','Kıyı kayalıklarında deniz yosunu ve dallardan yuva; 3–4 yumurta.','Yaklaşık 90–100 cm; 5–7 kg.'],
  'Laysan sutavuğu':['Sık otlar ve çalılar arasında hızla koşturur, böcekleri ve deniz kuşlarının kırılmış yumurtalarını toplardı.','Böcekler, larvalar, yapraklar ve yumurta kalıntıları.','Sık otların arasına gizlenmiş kubbeli yuva; 2–3 yumurta.','Yaklaşık 15 cm.'],
  'Socorro kumrusu':['Adanın nemli dağ ormanlarında tek başına ya da çiftler halinde yerde yiyecek arardı.','Meyveler, tohumlar, böcekler ve toprak solucanları.','Ağaç dallarında ya da eğrelti otları arasında yuva; 2 yumurta.','Yaklaşık 26–34 cm.'],
  'Alagoas hokkosu':['Yoğun ova yağmur ormanlarının tabanında sessizce yürür, sabah ve akşam saatlerinde alçak seslerle çağrışırdı.','Düşmüş meyveler, tohumlar ve küçük omurgasızlar.','Ağaçlarda dallardan yapılmış yuva; 2 yumurta.','Yaklaşık 83–89 cm; 3 kg dolayında.'],
  'İmparator ağaçkakanı':['Yüksek rakımlı yaşlı çam ormanlarında küçük aile grupları halinde geniş alanları dolaşır, ölü gövdelerin kabuğunu sökerdi.','Çam kabukları altındaki iri böcek larvaları.','Dev çam ağaçlarındaki oyuklarda; 1–4 yumurta.','Yaklaşık 56–60 cm.'],
  'Mavi gözlü yer kumrusu':['Açık savan ve çalılıklarda yerde küçük gruplar halinde dolaşır, ürktüğünde kısa mesafe uçarak çalılara saklanırdı.','Çimen ve çalı tohumları, küçük böcekler.','Yerde ya da alçak çalılarda ince dallardan yuva; 2 yumurta.','Yaklaşık 15–17 cm.'],
  'Palila':['Mauna Kea’nın kuru dağ ormanlarında māmane ağaçlarının tohum kabuklarını güçlü gagasıyla açarak beslenir.','Olgunlaşmamış māmane tohumları, çiçekler ve tırtıllar.','Māmane ağaçlarının dallarında fincan biçimli yuva; 2 yumurta.','Yaklaşık 19 cm.'],
  'Kagu':['Orman tabanında sessiz adımlarla yürür, durup toprağı dinler ve uzun gagasıyla solucan ya da salyangoz yakalar.','Solucanlar, salyangozlar, böcekler ve küçük kertenkeleler.','Orman zemininde yaprak yığını üzerine tek yumurta.','Yaklaşık 55 cm.'],
  'Kıyı yağmurcunu (tūturuatu)':['Kayalık ve çakıllı kıyılarda dalga çekildikçe hızlı adımlarla koşup küçük omurgasızlar avlar.','Küçük kabuklular, böcekler ve deniz solucanları.','Kaya çatlakları ya da sık kıyı bitkilerinin altında; 2–3 yumurta.','Yaklaşık 20 cm.'],
  'Güney Adası kōkakosu':['Yağmur ormanlarının alt ve orta katmanlarında dallar arasında sıçrayarak ilerler, ayağıyla yaprakları tutup meyve yer.','Orman meyveleri, yapraklar, çiçek nektarı ve böcekler.','Sık ağaç dallarında yosun ve dallardan yuva; 2–3 yumurta.','Yaklaşık 38 cm.']
});

D.forEach(x => {
  const a = YA[x.ad];
  if (a) [x.ya, x.be, x.yu, x.bo] = a;
});

const O = ['EX', 'EW', 'CR', 'EN'];
D.sort((a, b) => O.indexOf(a.d) - O.indexOf(b.d));
D.forEach((x, i) => {
  x.c = S[x.d][2];
  x.i = i;
});

ready(() => {
  /* Başlıktaki kuş ikonunu kaldır */
  document.querySelectorAll('.hero-bird-mark').forEach(el => el.remove());

  /* Üst okuma ilerleme çubuğu & Yukarı dönüş butonu */
  const prog = document.createElement('div');
  prog.className = 'scroll-prog';
  document.body.prepend(prog);

  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Yukarı dön');
  toTop.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  toTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(toTop);

  window.addEventListener('scroll', () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    prog.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    toTop.classList.toggle('show', window.scrollY > 520);
  }, { passive: true });

  /* Arka plan farklı biçimlerde ince parıltılı gerçek yıldızlar */
  if (document.body && !$('.bg-stars')) {
    const starShapes = [
      '<polygon points="12,1 14.5,9.5 23,12 14.5,14.5 12,23 9.5,14.5 1,12 9.5,9.5"/>',
      '<polygon points="12,1.6 14.9,8.5 22.3,9.1 16.7,14 18.4,21.3 12,17.4 5.6,21.3 7.3,14 1.7,9.1 9.1,8.5"/>',
      '<polygon points="12,1 13.9,8.7 21.5,6.5 15.7,12 21.5,17.5 13.9,15.3 12,23 10.1,15.3 2.5,17.5 8.3,12 2.5,6.5 10.1,8.7"/>',
      '<polygon points="12,0.8 13.6,8.7 18.4,5.6 15.3,10.4 23.2,12 15.3,13.6 18.4,18.4 13.6,15.3 12,23.2 10.4,15.3 5.6,18.4 8.7,13.6 0.8,12 8.7,10.4 5.6,5.6 10.4,8.7"/>',
      '<polygon points="12,0.4 14.1,9.9 21.2,12 14.1,14.1 12,23.6 9.9,14.1 2.8,12 9.9,9.9"/>'
    ];
    const starColors = ['#dba54a', '#cfa048', '#e3b868', '#c88c42'];
    const sb = document.createElement('div');
    sb.className = 'bg-stars';
    sb.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 34; i++) {
      const st = document.createElement('span');
      st.className = 'bg-star';
      const sz = R(7, 13.5).toFixed(1);
      const rot = Math.round(R(-25, 25));
      const shape = starShapes[i % starShapes.length];
      const color = starColors[i % starColors.length];
      st.style.cssText = `left:${R(1.5, 98.5).toFixed(1)}%;top:${R(1.5, 98.5).toFixed(1)}%;width:${sz}px;height:${sz}px;color:${color};--rot:${rot}deg;--sd:${R(5, 9.5).toFixed(1)}s;--sdl:-${R(0, 9).toFixed(1)}s`;
      st.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor">${shape}</svg>`;
      sb.appendChild(st);
    }
    document.body.prepend(sb);
  }

  /* Tüyler */
  const F = $('#feathers');
  const cols = ['#a8bfa0', '#c4694a', '#dba54a', '#9ec1c0'];
  if (F) {
    for (let i = 0; i < 12; i++) {
      const e = document.createElement('div');
      e.className = 'feather';
      e.style.cssText = `left:${R(0, 96)}%;--d:${R(18, 34)}s;--dl:-${R(0, 30)}s;--r0:${R(-40, 40)}deg;width:${R(18, 30)}px`;
      e.innerHTML = `<svg viewBox="0 0 36 84"><path d="M16 4 C24 10 29 22 27 33 L21 31 L26 37 C24 47 21 55 16 61 C12 56 9 49 8 41 L14 39 L8 36 C7 24 10 11 16 4 Z" fill="${cols[i % 4]}" opacity=".88"/><path d="M16 7 Q18 36 14 78" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-opacity=".85"/><path d="M17 20 L23 16 M17 30 L24 26 M16 43 L22 39 M16 25 L10 21 M15 47 L10 43" stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-opacity=".55"/></svg>`;
      F.appendChild(e);
    }
  }

  /* Rehber / filtre + canlı arama ve bölge süzgeci */
  let süz = 'ALL';
  let bolge = 'ALL';
  let arama = '';
  const gl = $('#gl');
  const rehberSec = $('#rehber');
  let metaEl = null;

  const bolgeEslesir = (x, b) => {
    if (b === 'ALL') return true;
    const y = x.yer.toLowerCase();
    if (b === 'NZ') return y.includes('yeni zelanda');
    if (b === 'NA') return y.includes('amerika') || y.includes('abd') || y.includes('kaliforniya') || y.includes('meksika') || y.includes('atlantik');
    if (b === 'PA') return y.includes('hawaii') || y.includes('guam') || y.includes('kaledonya') || y.includes('pasifik') || y.includes('tazmanya');
    if (b === 'AS') return y.includes('filipin') || y.includes('sibirya') || y.includes('türkiye') || y.includes('hindistan') || y.includes('japonya') || y.includes('kazakistan') || y.includes('çukotka');
    if (b === 'AF') return y.includes('madagaskar') || y.includes('mauritius') || y.includes('rodrigues') || y.includes('afrika') || y.includes('brezilya');
    return true;
  };

  function uygula() {
    document.querySelectorAll('.gc').forEach(b => b.classList.toggle('on', b.dataset.k === süz));
    document.querySelectorAll('.reg-btn').forEach(b => b.classList.toggle('on', b.dataset.b === bolge));

    const q = arama.trim().toLowerCase();
    let gorunen = 0;

    document.querySelectorAll('.card').forEach(c => {
      const item = D[Number(c.dataset.i)];
      if (!item) return;
      const durumOk = süz === 'ALL' || item.d === süz;
      const bolgeOk = bolgeEslesir(item, bolge);
      const metinOk = !q ||
        item.ad.toLowerCase().includes(q) ||
        item.bil.toLowerCase().includes(q) ||
        item.yer.toLowerCase().includes(q);
      const goster = durumOk && bolgeOk && metinOk;
      c.classList.toggle('hide', !goster);
      if (goster) gorunen++;
    });

    if (metaEl) {
      metaEl.textContent = gorunen === D.length
        ? `Toplam ${D.length} kuş türü listeleniyor`
        : `${D.length} tür içinden ${gorunen} kuş gösteriliyor`;
    }

    let empty = $('#empty-msg');
    const gridEl = $('#grid');
    if (gridEl) {
      if (gorunen === 0) {
        if (!empty) {
          empty = document.createElement('div');
          empty.id = 'empty-msg';
          empty.className = 'empty-msg';
          empty.innerHTML = 'Aradığınız ölçütlere uygun bir kuş bulunamadı.';
          gridEl.appendChild(empty);
        }
      } else if (empty) {
        empty.remove();
      }
    }

    setTimeout(gözle, 50);
  }

  function gdüğ(k, ad, alt, n, c) {
    const b = document.createElement('button');
    b.className = 'gc';
    b.style.setProperty('--c', c);
    b.innerHTML = `<b>${n}</b><strong>${ad}</strong><span>${alt}</span>`;
    b.onclick = () => {
      süz = süz === k ? 'ALL' : k;
      uygula();
      const target = $('#turler');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    };
    b.dataset.k = k;
    gl.appendChild(b);
  }

  if (gl) {
    Object.entries(S).forEach(([k, [ad, alt, c]]) => gdüğ(k, ad, alt, D.filter(x => x.d === k).length, c));
  }

  if (rehberSec && !$('.filter-bar')) {
    const fb = document.createElement('div');
    fb.className = 'filter-bar';
    fb.innerHTML = `
      <div class="search-wrap">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="search" class="search-inp" placeholder="Kuş adı, bilimsel ad veya bölge ara..." aria-label="Kuş ara">
        <button type="button" class="search-clear" aria-label="Aramayı temizle">×</button>
      </div>
      <div class="reg-pills">
        <button type="button" class="reg-btn on" data-b="ALL">Tüm Bölgeler</button>
        <button type="button" class="reg-btn" data-b="NZ">Yeni Zelanda</button>
        <button type="button" class="reg-btn" data-b="NA">Amerika & Atlantik</button>
        <button type="button" class="reg-btn" data-b="PA">Pasifik & Okyanusya</button>
        <button type="button" class="reg-btn" data-b="AS">Avrasya & Türkiye</button>
        <button type="button" class="reg-btn" data-b="AF">Afrika & Güney Amerika</button>
      </div>
      <div class="filter-meta">Toplam ${D.length} kuş türü listeleniyor</div>
    `;
    rehberSec.appendChild(fb);
    metaEl = fb.querySelector('.filter-meta');

    const inp = fb.querySelector('.search-inp');
    const clr = fb.querySelector('.search-clear');
    inp.addEventListener('input', () => {
      arama = inp.value;
      clr.classList.toggle('show', arama.length > 0);
      uygula();
    });
    clr.addEventListener('click', () => {
      inp.value = '';
      arama = '';
      clr.classList.remove('show');
      uygula();
      inp.focus();
    });
    fb.querySelectorAll('.reg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        bolge = btn.dataset.b;
        uygula();
      });
    });
  }

  /* Kartlar + 3D tilt efekti + Wikipedia görselleri */
  const grid = $('#grid');
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  function gözle() {
    document.querySelectorAll('.card:not(.in):not(.hide)').forEach(c => io.observe(c));
  }

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (grid) {
    D.forEach((x, i) => {
      const c = document.createElement('button');
      c.className = 'card';
      c.dataset.i = String(i);
      c.style.cssText = `--c:${x.c};transition-delay:${(i % 4) * 0.08}s`;
      c.innerHTML = `<div class="ph"><span class="badge">${S[x.d][0]}</span><img alt="${x.ad}"></div><div class="ci"><h3>${x.ad}</h3><p>${x.yer}</p></div>`;
      c.onclick = () => aç(i);

      if (canHover) {
        c.addEventListener('mousemove', e => {
          const r = c.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = (0.5 - py) * 7;
          const ry = (px - 0.5) * 8;
          c.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          c.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          c.style.transform = `perspective(700px) translateY(-8px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        });
        c.addEventListener('mouseleave', () => {
          c.style.transform = '';
        });
      }

      grid.appendChild(c);
    });
    gözle();
  }

  function görsel(x) {
    if (x.p) return x.p;
    if (x.img) {
      x.src = x.img;
      x.low = x.img;
      x.page = x.page || '';
      x.p = Promise.resolve(x);
      return x.p;
    }
    x.p = fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(x.w))
      .then(r => (r.ok ? r.json() : {}))
      .then(j => {
        const t = j.thumbnail && j.thumbnail.source;
        x.src = t ? t.replace(/\/\d+px-/, '/900px-') : '';
        x.low = t || '';
        x.page = (j.content_urls && j.content_urls.desktop && j.content_urls.desktop.page) || '';
        return x;
      })
      .catch(() => {
        x.src = '';
        x.low = '';
        x.page = '';
        return x;
      });
    return x.p;
  }

  function yükle(img, x) {
    if (!x.src || !img) return;
    img.onerror = () => {
      img.onerror = null;
      if (x.low && img.src !== x.low) img.src = x.low;
    };
    img.onload = () => img.classList.add('ok');
    img.src = x.src;
  }

  if (grid) {
    D.forEach((x, i) => {
      görsel(x).then(() => {
        const card = grid.children[i];
        yükle(card ? card.querySelector('img') : null, x);
      });
    });
  }

  /* Hero polaroid — sol boş alana dengeli yerleşimli ve saat yönünde dönen carousel */
  const polaGruplari = [
    ['Kakapo', 'Kelaynak', 'Kaliforniya akbabası'],
    ['Spix ara papağanı', 'Filipin kartalı', 'Takahē'],
    ['Kauaʻi ʻōʻō', 'Japon turnası', 'Afrika pengueni'],
    ['Dodo', 'Kagu', 'Mavi gözlü yer kumrusu']
  ];

  const polaKonumlar = [
    { left: '4%', top: '6%', r: '-6deg', z: 2 },
    { left: '48%', top: '8%', r: '6deg', z: 3 },
    { left: '26%', top: '28%', r: '-2deg', z: 4 }
  ];

  function konumUygula(p, slot) {
    const k = polaKonumlar[slot];
    p.style.left = k.left;
    p.style.top = k.top;
    p.style.setProperty('--r', k.r);
    p.style.zIndex = k.z;
  }

  const polaWrap = $('#polas');
  const polaKartlari = polaWrap
    ? [0, 1, 2].map(k => {
        const p = document.createElement('div');
        p.className = 'pola';
        konumUygula(p, k);
        p.innerHTML = '<img alt="">';
        polaWrap.appendChild(p);
        return p;
      })
    : [];

  function polaGuncelle(k, ad, ilkYukleme = false) {
    const x = D.find(d => d.ad === ad);
    const p = polaKartlari[k];
    if (!x || !p) return;
    görsel(x).then(() => {
      if (!x.src) return;
      const im = p.querySelector('img');
      if (!im) return;
      const uygulaGorsel = () => {
        im.onerror = () => {
          im.onerror = null;
          if (x.low && im.src !== x.low) im.src = x.low;
        };
        im.src = x.src;
        im.alt = x.ad;
        p.onclick = () => aç(x.i);
      };
      if (ilkYukleme) {
        uygulaGorsel();
        setTimeout(() => p.classList.add('in'), 300 + k * 250);
      } else {
        p.classList.add('swap');
        setTimeout(() => {
          uygulaGorsel();
          p.classList.remove('swap');
        }, 420);
      }
    });
  }

  if (polaKartlari.length) {
    polaGruplari[0].forEach((ad, k) => polaGuncelle(k, ad, true));
    let adim = 0;
    let grupIndex = 1;
    setInterval(() => {
      adim++;
      polaKartlari.forEach((p, k) => {
        const yeniSlot = (k + adim) % 3;
        konumUygula(p, yeniSlot);
      });

      if (adim % 3 === 0) {
        const hedefGrup = polaGruplari[grupIndex];
        hedefGrup.forEach((ad, k) => polaGuncelle(k, ad, false));
        grupIndex = (grupIndex + 1) % polaGruplari.length;
      }
    }, 3500);
  }

  /* Pencere, ses (insan sesi / telaffuz filtreli) ve Önceki/Sonraki gezinti */
  const M = $('#modal');
  let au = null;
  let son = null;
  let sesToken = 0;
  let aktifModalIndex = -1;

  const mtxtEl = M ? M.querySelector('.mtxt') : null;
  if (mtxtEl && !$('.m-nav')) {
    const mNavEl = document.createElement('div');
    mNavEl.className = 'm-nav';
    mNavEl.innerHTML = `
      <button type="button" id="mPrev">← Önceki kuş</button>
      <span id="mCount"></span>
      <button type="button" id="mNext">Sonraki kuş →</button>
    `;
    mtxtEl.appendChild(mNavEl);
    $('#mPrev').onclick = () => {
      if (aktifModalIndex >= 0) aç((aktifModalIndex - 1 + D.length) % D.length, true);
    };
    $('#mNext').onclick = () => {
      if (aktifModalIndex >= 0) aç((aktifModalIndex + 1) % D.length, true);
    };
  }

  /* İnsan sesi, telaffuz ve sesli makale kayıtlarını ayıklayan doğrulayıcı */
  function gecerliKusSesiMi(pg, x) {
    const info = pg && pg.imageinfo && pg.imageinfo[0];
    if (!info || !info.url || !/audio/.test(info.mime || '')) return false;

    const rawTitle = (pg.title || '').replace(/^File:/i, '');
    const titleLower = rawTitle.toLowerCase();
    const ext = info.extmetadata || {};
    const desc = (
      (ext.ImageDescription && ext.ImageDescription.value) ||
      (ext.ObjectName && ext.ObjectName.value) ||
      ''
    ).replace(/<[^>]*>/g, ' ').toLowerCase();
    const cats = (ext.Categories && ext.Categories.value || '').toLowerCase();
    const birlesik = `${titleLower} ${desc} ${cats}`;

    const insanSesKalibi =
      /^ll-q\d+/i.test(rawTitle) ||
      /^(en|de|fr|es|it|pt|ru|nl|sv|pl|ja|zh|ko|ar|tr|hi|cs|da|fi|no|hu|ro|uk|el|he|id|vi|th|la|eo|ca|eu|gl|cy|ga|mi|haw)(-[a-z]{2,4})?-/i.test(rawTitle) ||
      /\b(pronunciation|pronounce|lingua libre|spoken wikipedia|audio article|narrat(ed|ion)|voice recording|prononciation|aussprache|pronuncia|pronunciación)\b/i.test(birlesik) ||
      /pronunciation|spoken wikipedia|lingua libre/i.test(cats);

    if (insanSesKalibi) return false;

    const hedefTerimler = [x.s, x.bil, x.w]
      .filter(Boolean)
      .flatMap(t => t.toLowerCase().split(/[\s'’()-]+/))
      .filter(w => w.length >= 4 && !['bird', 'island', 'great', 'giant', 'blue', 'yellow', 'white', 'black', 'red', 'south', 'north', 'common'].includes(w));

    const turEslesiyor = hedefTerimler.some(term => birlesik.includes(term));
    if (!turEslesiyor) return false;

    return true;
  }

  async function kusSesiBul(x) {
    const sorgular = [
      `${x.s} incategory:"Bird vocalizations" filetype:audio`,
      `"${x.s}" (call OR song OR vocalization OR sound OR bird) filetype:audio`,
      `"${x.w}" (call OR song OR bird) filetype:audio`
    ];

    for (const q of sorgular) {
      const u =
        'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12' +
        '&prop=imageinfo&iiprop=url|mime|extmetadata&iiextmetadatafilter=ImageDescription|ObjectName|Categories' +
        '&format=json&origin=*&gsrsearch=' + encodeURIComponent(q);

      const res = await fetch(u);
      if (!res.ok) continue;
      const j = await res.json();
      const pages = Object.values((j.query && j.query.pages) || {});

      const uygunlar = pages.filter(pg => gecerliKusSesiMi(pg, x));
      if (uygunlar.length) {
        uygunlar.sort((a, b) => {
          const skor = p => {
            const t = (p.title || '').toLowerCase();
            const c = ((p.imageinfo?.[0]?.extmetadata?.Categories?.value) || '').toLowerCase();
            let s = 0;
            if (c.includes('bird vocalizations') || c.includes('sounds of')) s += 3;
            if (/\b(call|song|singing|boom|drum|whistle|chirp|duet|vocalization|xc\d+)\b/.test(t)) s += 2;
            return s;
          };
          return skor(b) - skor(a);
        });
        return uygunlar[0].imageinfo[0].url;
      }
    }
    return '-';
  }

  async function ses(x) {
    const box = $('#au');
    if (!box) return;
    const token = ++sesToken;
    if (au) {
      au.pause();
      au = null;
    }
    if (!x.s) {
      box.className = 'audio';
      box.textContent = NO;
      return;
    }
    box.className = 'audio';
    box.textContent = 'Doğrulanmış kuş sesi aranıyor…';
    try {
      if (!x.a) {
        x.a = await kusSesiBul(x);
      }
      if (token !== sesToken) return;
      if (x.a === '-') {
        box.textContent = 'Bu tür için doğrulanmış bir kuş sesi kaydı bulunamadı. Aşağıdaki Xeno-canto ses arşivinden dinleyebilirsin.';
        return;
      }
      au = new Audio(x.a);
      au.preload = 'none';
      box.innerHTML = '<button class="play" aria-label="Oynat">▶</button><div class="bars"></div><span>Kuş sesini dinle</span>';
      const bars = box.querySelector('.bars');
      for (let i = 0; i < 30; i++) {
        const b = document.createElement('i');
        b.style.cssText = `--h:${6 + Math.abs(Math.sin(i * 0.55) * 20 + R(0, 8))}px;--dl:${-R(0, 1)}s`;
        bars.appendChild(b);
      }
      const btn = box.querySelector('.play');
      const a = au;
      btn.onclick = () => {
        if (a.paused) {
          a.play().catch(() => {
            const sp = box.querySelector('span');
            if (sp) sp.textContent = 'Tarayıcın bu ses biçimini oynatamadı.';
          });
        } else {
          a.pause();
        }
      };
      a.onplay = () => {
        box.classList.add('playing');
        btn.textContent = '❚❚';
      };
      a.onpause = a.onended = () => {
        box.classList.remove('playing');
        btn.textContent = '▶';
      };
    } catch (e) {
      if (token === sesToken) {
        box.textContent = 'Ses kaydına şu an ulaşılamadı. İnternet bağlantını kontrol et.';
      }
    }
  }

  function aç(i, keepFocus = false) {
    const x = D[i];
    if (!x || !M) return;
    aktifModalIndex = i;
    if (!keepFocus) son = document.activeElement;
    M.style.setProperty('--c', x.c);
    const mbd = $('#mbd');
    if (mbd) {
      mbd.textContent = S[x.d][0];
      mbd.style.setProperty('--c', x.c);
    }
    if ($('#mt')) $('#mt').textContent = x.ad;
    if ($('#ml')) $('#ml').textContent = x.bil;
    if ($('#my')) $('#my').textContent = x.yer;
    if ($('#mz')) $('#mz').textContent = x.z;
    if ($('#mh')) $('#mh').textContent = x.h;
    if ($('#mCount')) $('#mCount').textContent = `${i + 1} / ${D.length}`;
    const lf = $('#lf');
    if (lf) {
      lf.style.display = x.ya ? '' : 'none';
      if (x.ya) {
        if ($('#ly')) $('#ly').textContent = x.ya;
        if ($('#lb')) $('#lb').textContent = x.be;
        if ($('#ln')) $('#ln').textContent = x.yu;
        if ($('#lo')) $('#lo').textContent = x.bo;
      }
    }
    if ($('#mf')) $('#mf').textContent = x.f;
    const mxc = $('#mxc');
    if (mxc) {
      mxc.href = 'https://xeno-canto.org/explore?query=' + encodeURIComponent(x.bil);
      mxc.style.display = x.s ? '' : 'none';
    }
    görsel(x).then(() => {
      const im = $('#mi');
      const fig = $('.sheet figure');
      if (im) {
        im.onerror = () => {
          im.onerror = null;
          if (x.low && im.src !== x.low) im.src = x.low;
        };
        im.src = x.src || '';
      }
      if (fig) fig.style.setProperty('--bg', `url("${x.src || x.low || ''}")`);
      if ($('#mc')) {
        $('#mc').innerHTML = x.page
          ? `Fotoğraf: <a href="${x.page}" target="_blank" rel="noopener">Wikipedia / Wikimedia Commons</a>`
          : '';
      }
      if ($('#mw')) $('#mw').href = x.page || '#';
    });
    ses(x);
    const mtxt = M.querySelector('.mtxt');
    const sheet = M.querySelector('.sheet');
    if (mtxt) mtxt.scrollTop = 0;
    if (sheet) sheet.scrollTop = 0;
    M.classList.add('open');
    if (!keepFocus) {
      const mx = $('#mx');
      if (mx) mx.focus();
    }
    document.body.style.overflow = 'hidden';
  }

  function kapa() {
    if (!M) return;
    sesToken++;
    aktifModalIndex = -1;
    M.classList.remove('open');
    if (au) {
      au.pause();
      au = null;
    }
    document.body.style.overflow = '';
    if (son && typeof son.focus === 'function') son.focus();
  }

  if ($('#mx')) $('#mx').onclick = kapa;
  if ($('#mbg')) $('#mbg').onclick = kapa;
  window.addEventListener('keydown', e => {
    if (!M || !M.classList.contains('open')) return;
    if (e.key === 'Escape') kapa();
    if (e.key === 'ArrowLeft' && aktifModalIndex >= 0) aç((aktifModalIndex - 1 + D.length) % D.length, true);
    if (e.key === 'ArrowRight' && aktifModalIndex >= 0) aç((aktifModalIndex + 1) % D.length, true);
  });

  /* --- Bant --- */
  const bant = D.map(x => `<span><i style="background:${x.c}"></i>${x.ad}</span>`).join('');
  if ($('#track')) $('#track').innerHTML = bant + bant;
  const bul = ad => D.findIndex(x => x.ad === ad);
  function çip(ad) {
    const idx = bul(ad);
    const b = document.createElement('button');
    b.className = 'chipb';
    b.textContent = ad + ' ↗';
    b.onclick = () => {
      if (idx >= 0) aç(idx);
    };
    return b;
  }

  /* --- Zaman çizelgesi ve minimal 2D kuş animasyonları --- */
  const kusSvg = ad => {
    const ikonlar = {
      'Fil kuşu':'<svg viewBox="0 0 28 28" class="b-walk"><ellipse cx="13" cy="16" rx="5.5" ry="4" fill="currentColor"/><path d="M16 14 Q18 8 17 5 Q19 5 20 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M11 20 L10 25 M15 20 L16 25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
      'Moa':'<svg viewBox="0 0 28 28" class="b-walk"><ellipse cx="13" cy="17" rx="5" ry="3.5" fill="currentColor"/><path d="M16 15 L18 5 L21 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 20 L10 25 M15 20 L16 25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      'Dodo':'<svg viewBox="0 0 28 28" class="b-walk"><ellipse cx="13" cy="16" rx="5.5" ry="4.5" fill="currentColor"/><circle cx="8" cy="14" r="2" fill="currentColor" opacity=".6"/><path d="M17 13 Q19 9 18 7 Q22 7 23 10 Q21 11 19 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 20 L12 24 M15 20 L15 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      'Rodrigues solitaire':'<svg viewBox="0 0 28 28" class="b-walk"><ellipse cx="13" cy="16" rx="5" ry="4" fill="currentColor"/><path d="M16 13 Q18 8 18 6 L21 7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M11 20 L11 24 M15 20 L15 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      'Büyük auk':'<svg viewBox="0 0 28 28" class="b-swim"><ellipse cx="14" cy="15" rx="3.8" ry="6.5" fill="currentColor"/><circle cx="14" cy="7.5" r="2.6" fill="currentColor"/><path d="M16 7 L20 8 L16 9 Z" fill="currentColor"/><path d="M12 13 Q9 16 11 19" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>',
      'Gözlüklü karabatak':'<svg viewBox="0 0 28 28" class="b-swim"><path d="M7 17 Q14 14 19 16 Q17 20 10 20 Z" fill="currentColor"/><path d="M17 15 Q18 9 19 7 L23 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 22 Q10 20 14 22 T23 22" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',
      'Labrador ördeği':'<svg viewBox="0 0 28 28" class="b-swim"><path d="M7 16 Q14 14 20 16 Q18 20 10 20 Z" fill="currentColor"/><path d="M17 15 Q18 10 19 9 L23 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 22 Q10 20 14 22 T23 22" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',
      'Huia':'<svg viewBox="0 0 28 28" class="b-hover"><path d="M6 16 Q13 12 19 14 Q15 19 8 18 Z" fill="currentColor"/><path d="M19 13 Q23 13 25 17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 14 Q9 8 5 10 Q8 14 12 15 Z" class="w-flap" fill="currentColor" opacity=".75"/></svg>',
      'Yolcu güvercini':'<svg viewBox="0 0 28 28" class="b-hover"><path d="M4 17 L10 15 Q16 12 21 14 L24 14 L21 16 Q15 19 9 17 Z" fill="currentColor"/><path d="M13 13 Q10 6 6 8 Q9 13 13 14 Z" class="w-flap" fill="currentColor" opacity=".8"/></svg>',
      'Karolina papağanı':'<svg viewBox="0 0 28 28" class="b-hover"><path d="M5 18 L11 15 Q16 11 20 13 Q22 14 21 16 Q16 19 10 17 Z" fill="currentColor"/><path d="M20 13 Q23 13 22 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13 13 Q11 7 7 9 Q10 13 13 14 Z" class="w-flap" fill="currentColor" opacity=".8"/></svg>',
      'Fundalık tavuğu':'<svg viewBox="0 0 28 28" class="b-walk"><ellipse cx="14" cy="16" rx="5.5" ry="4" fill="currentColor"/><path d="M8 14 L6 10 M18 13 Q20 9 19 8 L22 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 20 L12 24 M15 20 L15 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      'Fildişi gagalı ağaçkakan':'<svg viewBox="0 0 28 28"><line x1="21" y1="4" x2="21" y2="24" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".35"/><g class="b-peck"><ellipse cx="14" cy="15" rx="3.2" ry="5.5" transform="rotate(-15 14 15)" fill="currentColor"/><circle cx="15.5" cy="9" r="2.3" fill="currentColor"/><path d="M17.5 8.5 L21 9 L17.5 10 Z" fill="currentColor"/></g></svg>',
      'Takahē':'<svg viewBox="0 0 28 28" class="b-walk"><ellipse cx="13" cy="15" rx="5.5" ry="4.2" fill="currentColor"/><circle cx="18" cy="11" r="2.8" fill="currentColor"/><path d="M20.5 10.5 L24 11.5 L20.5 12.5 Z" fill="currentColor"/><path d="M11 19 L10 24 M15 19 L16 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
      'Kauaʻi ʻōʻō':'<svg viewBox="0 0 28 28" class="b-hover"><path d="M6 17 L11 15 Q16 12 20 14 Q16 18 10 17 Z" fill="currentColor"/><path d="M20 13.5 Q23 14 24.5 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M13 13 Q10 7 6 9 Q9 13 13 14 Z" class="w-flap" fill="currentColor" opacity=".8"/></svg>',
      'Guam yalıçapkını (sihek)':'<svg viewBox="0 0 28 28" class="b-hover"><ellipse cx="13" cy="15" rx="3.8" ry="4.8" fill="currentColor"/><circle cx="15" cy="9.5" r="2.8" fill="currentColor"/><path d="M17.5 9 L24 9.5 L17.5 10.8 Z" fill="currentColor"/><path d="M9 18 L6 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      'Madagaskar patkası':'<svg viewBox="0 0 28 28" class="b-swim"><path d="M7 16 Q14 14 20 16 Q18 20 10 20 Z" fill="currentColor"/><circle cx="18.5" cy="11.5" r="2.4" fill="currentColor"/><path d="M20.5 11.5 L24 12 L20.5 12.5 Z" fill="currentColor"/><path d="M5 22 Q10 20 14 22 T23 22" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".5"/></svg>',
      'Mavi gözlü yer kumrusu':'<svg viewBox="0 0 28 28" class="b-hover"><path d="M5 17 L11 15 Q16 12 20 14 Q16 18 10 17 Z" fill="currentColor"/><path d="M13 13 Q10 7 6 9 Q9 13 13 14 Z" class="w-flap" fill="currentColor" opacity=".8"/></svg>'
    };
    return ikonlar[ad] || '<svg viewBox="0 0 28 28" class="b-hover"><path d="M6 16 Q13 11 20 14 Q15 19 8 17 Z" fill="currentColor"/><path d="M13 13 Q10 7 6 9 Q9 13 13 14 Z" class="w-flap" fill="currentColor" opacity=".8"/></svg>';
  };

  const T = [
    ['≈ 1000','Madagaskar’da dev fil kuşlarının sonu yaklaşır.','Fil kuşu'],
    ['≈ 1400','Yeni Zelanda’da moalar ve onları avlayan Haast kartalı yok olur.','Moa'],
    ['1600’ler','Mauritius’ta dodolar, gemilerle gelen avcılar ve hayvanlar yüzünden kaybolur.','Dodo'],
    ['1760’lar','Rodrigues Adası’nda dodonun akrabası solitaire kaybolur.','Rodrigues solitaire'],
    ['1844','İzlanda’daki Eldey Adası’nda son büyük auk çifti öldürülür.','Büyük auk'],
    ['1850','Komandor Adaları’nda gözlüklü karabatak son kez görülür.','Gözlüklü karabatak'],
    ['1875','Labrador ördeğinin son kesin kaydı alınır.','Labrador ördeği'],
    ['1907','Huia en son güvenilir biçimde görülür.','Huia'],
    ['1914','Martha ölür; yolcu güvercininin son bireyi de onunla gider.','Yolcu güvercini'],
    ['1918','Incas ölür; ABD’nin tek yerli papağanı Karolina papağanı sona erer.','Karolina papağanı'],
    ['1932','“Booming Ben” ölür; fundalık tavuğunun son bireyi de onunla gider.','Fundalık tavuğu'],
    ['1944','Fildişi gagalı ağaçkakan en son kesin olarak görülür; Laysan sutavuğu da aynı yıl tükenir.','Fildişi gagalı ağaçkakan'],
    ['1948','Yok oldu sanılan takahē, Fiordland vadilerinde yeniden bulunur.','Takahē',1],
    ['1987','Kauaʻi ʻōʻō’nun son erkeği şarkısını söyler; kimse yanıt vermez.','Kauaʻi ʻōʻō'],
    ['1988','Sihek doğada son kez görülür.','Guam yalıçapkını (sihek)'],
    ['2006','Yok oldu sanılan Madagaskar patkası küçük bir krater gölünde yeniden bulunur.','Madagaskar patkası',1],
    ['2015','75 yıl boyunca tükendi sanılan mavi gözlü yer kumrusu Brezilya’da yeniden keşfedilir.','Mavi gözlü yer kumrusu',1],
    ['2024','Altı sihek, Palmyra Atolü’nde doğaya salınır.','Guam yalıçapkını (sihek)',1]
  ];

  const lineEl = $('#line');
  if (lineEl) {
    T.forEach(([y, m, ad, u]) => {
      const idx = bul(ad);
      const renk = u ? '#5e7d5b' : (idx >= 0 ? D[idx].c : '#b04a37');
      const li = document.createElement('li');
      li.style.setProperty('--c', renk);
      li.innerHTML = `<div class="tl-head"><b class="yr">${y}</b><span class="tl-anim" aria-hidden="true">${kusSvg(ad)}</span></div><p>${m}</p>`;
      li.appendChild(çip(ad));
      lineEl.appendChild(li);
      io.observe(li);
    });
  }

  /* --- Nedenler --- */
  const wgEl = $('#wg');
  if (wgEl) {
    [
      ['Avlanma ve ticaret','Tüy, et ve kafes için yakalanan kuşların nesli birkaç on yılda tükenebilir.','#b04a37',['Yolcu güvercini','Büyük auk','Spix ara papağanı','Gözlüklü karabatak']],
      ['Yaşam alanı kaybı','Orman, bozkır ve sulak alanlar tarıma ve yerleşime açıldıkça kuşların gidecek yeri kalmaz.','#d1553b',['Filipin kartalı','Hint toyu','Fildişi gagalı ağaçkakan','İmparator ağaçkakanı']],
      ['Yabancı türler','Adalara gemilerle ya da kazara taşınan sıçan, kedi ve yılanlar korunmasız kuşları avlar.','#7b5273',['Dodo','Stephens Adası çıtkuşu','Socorro kumrusu','Laysan sutavuğu']],
      ['Hastalık ve değişen iklim','Isınma, sivrisineklerin ve kuş sıtmasının dağ ormanlarına çıkmasına izin verir; yaşam alanları daralır.','#d99a35',['Hawaii kargası (ʻalalā)','Kauaʻi ʻōʻō','Palila']]
    ].forEach(([t, m, c, l], i) => {
      const d = document.createElement('div');
      d.className = 'wc';
      d.style.cssText = `--c:${c};transition-delay:${i * 0.1}s`;
      d.innerHTML = `<h3>${t}</h3><p>${m}</p>`;
      l.forEach(a => d.appendChild(çip(a)));
      wgEl.appendChild(d);
      io.observe(d);
    });
  }

  /* --- Tahmin oyunu --- */
  let havuz = [];
  let dg = 0;
  let tpl = 0;
  const kar = a => [...a].sort(() => Math.random() - 0.5);
  const qcEl = $('#qc');

  function soru() {
    if (!qcEl || !havuz.length) return;
    const a = havuz[Math.floor(Math.random() * havuz.length)];
    const sç = kar([a, ...kar(D.filter(x => x !== a)).slice(0, 3)]);
    qcEl.innerHTML = `<div class="qp" style="--bg:url('${a.src}')"><img src="${a.src}" alt="Hangi kuş?"></div><p class="qq">Bu hangi kuş?</p><div class="qo"></div><p class="qf"></p><div class="qs"><span>Doğru: ${dg} / ${tpl}</span><button class="chipb" hidden>Sonraki ↻</button></div>`;
    const qImg = qcEl.querySelector('img');
    if (qImg) {
      qImg.onerror = () => {
        qImg.onerror = null;
        if (a.low && qImg.src !== a.low) qImg.src = a.low;
      };
    }
    const ks = qcEl.querySelector('.qo');
    const nx = qcEl.querySelector('.qs button');
    sç.forEach(x => {
      const b = document.createElement('button');
      b.textContent = x.ad;
      b.onclick = () => {
        tpl++;
        const ok = x === a;
        if (ok) dg++;
        ks.querySelectorAll('button').forEach(k => {
          k.disabled = true;
          if (k.textContent === a.ad) k.classList.add('ok');
        });
        if (!ok) b.classList.add('no');
        qcEl.querySelector('.qf').textContent = (ok ? 'Doğru! ' : 'Bu, ') + (ok ? '' : a.ad + '. ') + a.bil + ' · ' + a.z;
        qcEl.querySelector('.qs span').textContent = `Doğru: ${dg} / ${tpl}`;
        nx.hidden = false;
        nx.onclick = soru;
      };
      ks.appendChild(b);
    });
  }

  if (qcEl) {
    Promise.all(D.map(görsel)).then(() => {
      havuz = D.filter(x => x.src);
      if (havuz.length > 3) {
        soru();
      } else {
        qcEl.innerHTML = '<p class="sub">Fotoğraflar yüklenemedi. İnternet bağlantını kontrol et.</p>';
      }
    });
  }

  /* --- Yasa: tazminat tablosu --- */
  const Y = [
    {ad:'Atmacagiller ve doğangiller',n:'Kartallar, şahinler, akbabalar, doğanlar ve ilgili tüm türler',tl:145000,w:'Golden eagle'},
    {ad:'Kelaynak, çeltikçi, kaşıkçı, ince gagalı kervançulluğu',n:'Kelaynak, Birecik’te yaşayan ve bu sitede tanıdığın kuştur',tl:120000,w:'Northern bald ibis',k:'Kelaynak'},
    {ad:'Tepeli pelikan, mezgeldek',n:'Sulak alanların iri balıkçıl kuşları',tl:100000,w:'Dalmatian pelican'},
    {ad:'Orman horozu, dağ horozu, toy, yakalı toy',n:'Orman ve bozkırın iri, yere yuva yapan kuşları',tl:90000,w:'Western capercaillie'},
    {ad:'Leylekgiller *',n:'Leylekler ve akrabaları',tl:60000,w:'White stork'}
  ];

  const rowsEl = $('#rows');
  if (rowsEl) {
    Y.forEach(y => {
      const r = document.createElement('div');
      r.className = 'rw';
      r.innerHTML = `<img alt="${y.ad}"><div><div class="rt"><b>${y.ad}</b><em>${y.tl.toLocaleString('tr-TR')} TL</em></div><p class="rn">${y.n}</p><div class="bar"><i style="--w:${y.tl / 1450}%"></i></div></div>`;
      if (y.k) r.lastChild.appendChild(çip(y.k));
      rowsEl.appendChild(r);
      io.observe(r);
      görsel(y).then(() => {
        const im = r.querySelector('img');
        if (y.src && im) {
          im.onerror = () => {
            im.onerror = null;
            if (y.low && im.src !== y.low) im.src = y.low;
          };
          im.src = y.src;
        }
      });
    });
  }

  /* --- Avlanması yasak kuşlar hakkında ilginç bilgiler ve cezalar (2x2 eşit kutular) --- */
  const lawSec = $('.law');
  if (lawSec && !$('#law-facts')) {
    const LF = [
      {
        tag: 'Birleşik Krallık · Sessiz Kuğu',
        title: 'Açık sulardaki işaretsiz kuğular Kral’a aittir',
        desc: '12. yüzyıldan bu yana süregelen kraliyet imtiyazı gereği İngiltere’deki açık sularda yaşayan ve üzerinde başka bir kuruma ait işaret bulunmayan tüm sessiz kuğular Birleşik Krallık Tacı’na aittir. Her yıl temmuz ayında Thames Nehri’nde düzenlenen Swan Upping töreninde kraliyet görevlileri kuğuların sağlık kontrolünü yapar.',
        pen: '1981 Yaban Hayatı Yasası kapsamında kuğuları öldürmek, yaralamak veya yumurta ve yuvalarına zarar vermek suçtur; 6 aya kadar hapis ve yüksek para cezası uygulanır.'
      },
      {
        tag: 'ABD · Kel ve Kaya Kartalı',
        title: 'Yere düşmüş tek bir tüyünü bile saklamak yasak',
        desc: 'ABD’de kel kartal ve kaya kartalı yalnızca avlanmaya karşı değil, doğada yere düşmüş tek bir tüyünü, yumurta kabuğunu ya da yuvasını izinsiz alıp saklamaya karşı da federal yasayla korunur (yalnızca federal olarak tanınan yerli kabilelerin dini tören izinleri istisnadır).',
        pen: 'İlk ihlalde 100.000 dolara kadar para cezası ve 1 yıla kadar hapis; ağır suç kapsamındaki tekrar veya ticari ihlallerde 250.000 dolara kadar para cezası ve 2 yıla kadar hapis verilir.'
      },
      {
        tag: 'Yeni Zelanda · Kivi',
        title: 'Özel mülk arazilerinde bile mutlak koruma',
        desc: 'Yeni Zelanda’nın ulusal simgesi olan uçamayan kivi kuşları ve ülkeye özgü yerli kuşların büyük çoğunluğu, 1953 tarihli Yaban Hayatı Yasası kapsamında kamusal alanların yanı sıra kişilere ait özel mülk arazilerinde bile mutlak koruma altındadır.',
        pen: 'Koruma altındaki yerli kuşları öldürmenin cezası 2 yıla kadar hapis veya 100.000 Yeni Zelanda dolarına kadar para cezasıdır.'
      },
      {
        tag: 'Türkiye · 4915 Sayılı Kanun',
        title: 'Tazminatın yanında hapis ve belge iptali',
        desc: 'Türkiye’de avlanması yasak olan yaban kuşlarına yönelik ihlallerde yalnızca idari para cezası ve yüksek tür tazminatları uygulanmaz; av tüfeği ile av araçlarına el konulur ve kişinin avcılık belgesi iptal edilir.',
        pen: 'Fiilin avlanması yasak bir türün neslini veya ekolojik dengeyi tehlikeye düşürmesi hâlinde 2 yıldan 5 yıla kadar hapis cezası öngörülür.'
      }
    ];
    const wrap = document.createElement('div');
    wrap.className = 'law-facts';
    wrap.id = 'law-facts';
    wrap.innerHTML = `<h3 class="lt">Biliyor muydunuz? <span>Dünyadan ilginç koruma yasaları ve cezaları</span></h3><div class="lf-grid"></div>`;
    const lfGrid = wrap.querySelector('.lf-grid');
    LF.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'lf-card';
      card.style.transitionDelay = `${idx * 0.08}s`;
      card.innerHTML = `<div><span class="lf-tag">${item.tag}</span><h4>${item.title}</h4><p>${item.desc}</p></div><div class="lf-pen"><strong>Yasal Ceza:</strong> ${item.pen}</div>`;
      lfGrid.appendChild(card);
    });
    lawSec.appendChild(wrap);
  }
  document.querySelectorAll('.lf-card').forEach(c => io.observe(c));

  /* --- Üst menü pürüzsüz kayan kapsül ve yumuşak sayfa geçişi --- */
  const nav = $('.top nav');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a')) : [];
  if (nav && navLinks.length) {
    const pill = document.createElement('span');
    pill.className = 'nav-pill';
    pill.setAttribute('aria-hidden', 'true');
    nav.prepend(pill);

    let aktifLink = null;

    function pillKonumla(el) {
      if (!el) {
        pill.style.opacity = '0';
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const pad = window.innerWidth <= 768 ? 3 : 5;
      pill.style.width = `${elRect.width}px`;
      pill.style.transform = `translate3d(${elRect.left - navRect.left - pad}px, 0, 0)`;
      pill.style.opacity = '1';
    }

    function yumusakKaydir(hedefEl, sure = 850) {
      if (!hedefEl) return;
      const ustBosluk = window.innerWidth <= 768 ? 84 : 74;
      const baslangicY = window.scrollY;
      const hedefY = Math.max(0, hedefEl.getBoundingClientRect().top + baslangicY - ustBosluk);
      const fark = hedefY - baslangicY;
      let baslangicZaman = null;

      function adim(zaman) {
        if (!baslangicZaman) baslangicZaman = zaman;
        const gecen = zaman - baslangicZaman;
        const t = Math.min(1, gecen / sure);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        window.scrollTo(0, baslangicY + fark * ease);
        if (t < 1) requestAnimationFrame(adim);
      }
      requestAnimationFrame(adim);
    }

    navLinks.forEach(link => {
      link.addEventListener('mouseenter', () => pillKonumla(link));
      link.addEventListener('focus', () => pillKonumla(link));
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          const hedef = $(href);
          if (hedef) {
            e.preventDefault();
            aktifLink = link;
            pillKonumla(link);
            yumusakKaydir(hedef);
          }
        }
      });
    });

    nav.addEventListener('mouseleave', () => pillKonumla(aktifLink));

    const bolumler = navLinks
      .map(l => ({ link: l, el: $(l.getAttribute('href')) }))
      .filter(b => b.el);

    function aktifBolumGuncelle() {
      const esik = window.scrollY + window.innerHeight * 0.35;
      let bulunan = null;
      for (const b of bolumler) {
        if (b.el.offsetTop <= esik) bulunan = b.link;
      }
      if (bulunan !== aktifLink) {
        aktifLink = bulunan;
        navLinks.forEach(l => l.classList.toggle('active', l === aktifLink));
        if (!nav.matches(':hover')) pillKonumla(aktifLink);
      }
    }

    window.addEventListener('scroll', aktifBolumGuncelle, { passive: true });
    window.addEventListener('resize', () => pillKonumla(aktifLink), { passive: true });
    aktifBolumGuncelle();
  }
});
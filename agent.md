# Dr. Kord Clinic — Proje geçmişi ve geliştirme notları

Son güncelleme 25 Aralık 2026.

Güncel uygulama ve doğrulama durumu için [AGENTS.md](AGENTS.md) içindeki 25 Aralık kaydına bakın. Aşağıdaki eski kayıtlar tasarımın geçmişini anlatır.

Bu dosya, birlikte izlediğimiz yolu ve kararların neden değiştiğini anlatır. Bir tasarımın burada anılması, hâlâ kullanıldığı veya kullanıcı tarafından beğenildiği anlamına gelmez. En son uygulanan sürüm aşağıda ayrıca açıklanmıştır. Tarihli teknik çalışma günlüğü ve ajan talimatları `AGENTS.md` dosyasında korunur.

## 1. Projenin amacı ve başlangıç koşulları

- İran'daki Dr. Kord diş kliniği için bir web sitesi hazırlanıyor.
- Site Farsça ve sağdan sola: `lang="fa"`, `dir="rtl"`.
- Kullanıcı Next.js ve **JavaScript** istedi; TypeScript uygulama kodu istenmedi.
- Kodun bileşenlere ayrılması, okunabilir olması ve bütün sayfanın Client Component yapılmaması istendi.
- Varsayılan yaklaşım Server Components. `use client` yalnızca gerçek etkileşim gereken yerde kullanılacak.
- En önemli ekran telefon. Masaüstünde iyi görünmesi tek başına yeterli kabul edilmiyor.
- Kullanıcı gerçek resepsiyon fotoğrafını ve gerçek Dr. Kord logosunu verdi. Referanstaki başka kliniğin görseli kullanılmayacak.
- Başlangıçta önce anladığımızı anlatmamız, onaydan sonra uygulamamız istendi. Sonrasında kullanıcı uygulama yönünde birçok kez açık yetki verdi.

## 2. Kullanılan görseller ve yazı tipleri

- Ana fotoğraf: kullanıcının verdiği `DSCF6020.JPG` / `DSCF6020 (1).JPG` resepsiyon fotoğrafı.
- Güncel hero görseli: `public/images/reception.webp`.
- Logo: kullanıcının verdiği Dr. Kord diş ve gülümseme çizgili logo; projede `public/images/logo.png`.
- Diğer gerçek klinik fotoğraflarının WebP sürümleri: `treatment`, `kids-room`, `kids-entry`, `equipment`, `detail`, `suite`, `room`.
- Orijinallerden en fazla 2000 piksel genişlikte, kalite 84 ile WebP türevleri hazırlandı. Sekiz WebP dosyası toplam yaklaşık 770 KB.
- Eski tam çözünürlüklü resepsiyon kopyası `public/images/clinic-reception.jpg` içinde bulunur; güncel hero bunu yüklemez.
- Vazirmatn yerel olarak barındırıldı. Sonrasında kullanıcı daha zarif bir font isteyince yerel Estedad değişken fontu eklendi.
- Güncel ana sayfada Estedad bir kez sayfa düzeyinde uygulanır. Layout'taki Vazirmatn tanımı da projede durur.
- Font lisansları `public/fonts/` altındadır. `public/fonts/DSCF6064.JPG` font değildir; kullanılmayan yerel kaynak fotoğraftır ve push kapsamına alınmaz.

## 3. İlk denemeler — 5 ve 7 Kasım

Önceki çalışma günlüğünde şu aşamalar kayıtlıdır:

1. Başlangıç Next.js sayfası, resepsiyon fotoğrafı kullanan tam ekran hero ile değiştirildi. İlk sürümde hafif bulanıklık, 70 saniyelik sağa kayma, koyu katman ve geçici Türkçe metinler vardı. Animasyon sonunda son karede kalıyordu.
2. Kullanıcı süslü görünümü istemedi. Header, dekoratif alanlar, açıklamalar ve butonlar kaldırılarak yalnızca bulanık fotoğraf ve ortalanmış başlık denendi.
3. Daha sonra gerçek fotoğraflar ve logo ile kapsamlı Farsça tasarım yapıldı: kırık beyaz/orman yeşili palet, kemerli fotoğraf, tanıtım, bakım alanları, sekiz fotoğraflı galeri, çocuk bölümü, sık sorulan sorular ve iletişim.
4. Kullanıcı bölünmüş kompozisyon yerine fotoğrafın doğrudan hero arka planını doldurmasını istedi. Ortalanmış Farsça başlık ve daha belirgin bulanıklık denendi.

Bu aşamaların tamamı güncel tasarım değildir. İlk tam sayfanın etkileşimli galeri bileşeni ve bazı eski global stiller kaynakta kalmıştır.

## 4. Referanslı header ve hero — 12 Kasım

Kullanıcı koyu, fotoğraf üstüne yerleşen şık bir dental hero referansı verdi. İstenen yapı:

- Arka planda referans görseli yerine gerçek resepsiyon fotoğrafı.
- Fotoğrafın üzerinde şeffaf header, gerçek logo ve gezinme bağlantıları.
- Farsça metinler, uygun font, küçük ve dengeli tipografi.
- Renk seçiminde tasarıma uygun serbestlik.

Uygulanan ilk referans sürümünde sıcak kömür, fildişi ve kum renkleri; sağa hizalı başlık; açıklama; randevu, galeri ve aşağı kaydırma bağlantıları vardı. Fotoğraf keskinleştirildi; önceki yoğun blur yaklaşımı bırakıldı.

### Bileşen ayrımı

- `Hero`, `SiteHeader` ve `Icon` sunucu bileşenleri olarak tutuldu.
- Mobil menünün açılması/kapanması için küçük bir `MobileMenu` Client Component kullanıldı.
- Eski `ClinicGallery` kendi durumunu yöneten ayrı bir Client Component olarak kaldı.
- Tüm sayfayı `use client` yapma yoluna gidilmedi.

### Karşılaşılan CSS problemi

Turbopack/Tailwind yükleyici kuralı bütün CSS dosyalarına uygulanıyordu. Build geçmesine rağmen CSS Module sınıfları doğru üretilemiyor ve DOM'da sınıflar eksik kalıyordu. Kural `globals.css` ile sınırlandı. Hero/header stilleri `hero.module.css` içinde yerel kapsamda çalışır hâle geldi.

### Daha küçük yazılar ve hareket

Kullanıcı başlıkların gereksiz büyük olduğunu söyledi. Estedad eklendi; başlık, açıklamalar, logo ve header ölçüleri küçültüldü. Butonlar, oklar ve hover durumları iyileştirildi. Header ve yazılara kısa giriş animasyonları, masaüstü fotoğrafına tek seferlik 4,5 saniyelik yerleşme/zoom eklendi. Hareket için yeni kütüphane kurulmadı.

## 5. Higgsfield / 3D konuşması

Arada Higgsfield, 3D Jutsu, kredi tüketimi ve Codex/Higgsfield/Blender akışı konuşuldu. Kullanıcı diş modeli için İngilizce prompt istedi. Daha sonra açıkça Higgsfield'i şimdilik bırakıp web sitesine dönmemizi istedi.

Bu konuşma sonucunda projeye 3D model, Higgsfield entegrasyonu, Blender işlemi veya kredi kullanan bir servis eklenmedi. Diş promptu bir üretim talebiydi; doğrulanmış anatomik model veya uygulama varlığı olarak değerlendirilmemeli.

## 6. Mobil fotoğraf ve yazı kadrajının düzeltilmesi — 13 Kasım

### İstenen hareket

Masaüstündeki fotoğraf görünümü beğenildi; telefon görünümü yetersiz bulundu. Kullanıcı mobilde fotoğrafın yavaş, yumuşak şekilde fiziksel olarak sağa kaymasını istedi. Ön plandaki yazıların fotoğrafla birlikte hareket etmemesi gerekiyordu. Navbarın altındaki çizgi kaldırıldı.

İlk mobil deneme 28 saniyelik, sonunda bekleyen bir `object-position` hareketiydi. Sonradan kullanıcı hareket bitince baştan başlamasını istedi.

### Hangi yazı görünmeliydi?

Önemli düzeltme: Kullanıcı duvardaki diş şeklindeki Dr. Kord logosundan bahsetmiyordu. Görünmesini istediği kısım, **resepsiyon dolabının ön yüzündeki pembe Instagram simgesi ve yanındaki `Dr.kord_clinic` yazısıydı**.

- Header logosunun fiziksel olarak sola alınması istendi; Farsça metnin RTL yönü korundu.
- İlk aşamada dolap yazısının kadraj içinde kalması için odak noktası ve küçük kayma aralığı ayarlandı.
- Yazı randevu butonuyla örtüşünce fotoğraf kadrajı yeniden düzenlendi.
- Koyu katmanlar hafifletildi ve mobilde büyütülen fotoğrafın düşük çözünürlüklü yüklenmemesi için `sizes` güncellendi.
- Başlangıca sert sıçrama yerine sabit başlangıç karesine geçiş yapan ikinci dekoratif fotoğraf katmanı eklendi.

## 7. Mobil kompozisyonu yeniden düşünme

Kullanıcı önce kendi taleplerinin tamamlanmasını, sonra bizim tasarım önerimizi uygulamamızı istedi. İlk düzeltmelerden sonra tasarım yönünde yetki verdi.

Fotoğraf üst bölümde daha geniş kadrajla gösterildi; yazılar altta, fotoğrafla yumuşak birleşen bir alana taşındı. Mobil header sadeleştirildi: solda logo, sağda yuvarlak menü. Randevu ve galeri aksiyonları yan yana yerleştirildi.

Bu sürüm için kullanıcı önceki hâle göre çok daha iyi olduğunu söyledi; fakat iki sorun belirtti:

1. Durdurma kontrolü fazla belirgindi ve fotoğraf hareketi yeterince fark edilmiyordu.
2. Alt bölümün koyuluğu fazla ve tasarımla uyumsuzdu.

## 8. Kapıya kadar uzanan güncel animasyon

Kullanıcı hareketin soldaki kapı kısmını da gösterecek kadar geniş olmasını istedi. Başlangıçta dolaptaki yazı tam görünür; kaymanın sonuna doğru yazı kadrajdan çıkabilir. Bu değişiklik uygulamadan önce açıklandı ve kullanıcı kabul etti.

Güncel teknik düzen:

- Mobil eşik: `max-width: 600px`.
- Fotoğraf yüksekliği: `clamp(360px, 54svh, 520px)`.
- Fotoğraf çerçevesi genişliği: `max(130vw, photo-height * 1.5)`.
- Başlangıç: sağ kenara hizalı, dolap yazısının göründüğü kare.
- Hareket: çerçeve `translateX(calc(100vw - 100%))` konumundan `translateX(0)` konumuna ilerler. Fotoğraf fiziksel olarak sağa giderken sol taraftaki kapı görünür.
- Süre: **40 saniye**, `ease-in-out`, sonsuz tekrar.
- İlk %92'de kayma; son %8'de sabit başlangıç katmanına yumuşak geçiş.
- Görünür çerçevede boş kenar oluşmaması için fotoğraf kendi geniş çerçevesi içinde tutulur.
- Mobil fotoğrafın son %18'i mevcut açık zeminle birleşir.
- Masaüstünde eski tek seferlik 4,5 saniyelik yerleşme hareketi devam eder.

Küçük durdurma simgesi 14px, dokunma alanı 44px'tir. Sonraki sadeleştirmede bu kontrol dinlenme hâlinde gizlenip hover/klavye odağında görünür yapıldı. `prefers-reduced-motion` durumunda animasyon ve kontrol kapanır.

**Sonraki alt bölüm tasarım denemelerinde bu fotoğraf, kadraj ve animasyonun değiştirilmemesi kullanıcı tarafından özellikle istendi.**

## 9. Alt bölüm için denenen ve beğenilmeyen yollar

### Koyu kömür/yeşil alt alan

Fotoğrafın altında büyük, koyu bir alan denendi. Kullanıcı gereksiz karanlık buldu. Bu büyük koyu panel yaklaşımı tercih edilmedi.

### Kırık beyaz + zeytin yeşili

Alt alan kırık beyaza, yazılar ve butonlar zeytin tonlarına çevrildi. Fotoğrafın geçişi aydınlatıldı. Kullanıcı animasyonu beğendi; fakat genel sonucu çok aydınlık, alt yazı renklerini de uyumsuz buldu.

### Sıcak vizon + fildişi + kum taslağı

Kullanıcı uygulamadan önce görsel görmek istedi. Görsel üretim servisi sonuç döndürmeyince işlem sonlandırıldı; mevcut sayfanın yalnızca geçici tarayıcı stilleri değiştirilerek bir ekran görüntüsü hazırlandı. Uygulama dosyaları bu taslak için değiştirilmedi ve tarayıcı önizlemesi geri yüklendi.

Öneri: orta koyulukta sıcak vizon zemin, fildişi başlık, krem açıklamalar ve kum rengi randevu butonu. Kullanıcı bu taslağı da açıkça beğenmedi. **Bu vizon paleti çalışan siteye uygulanmış bir sürüm değildir.**

### Kompakt başlık ve yüzen randevu butonu

Rengi değiştirerek çözmek yerine büyük paneli kaldırma önerisi yapıldı. Kullanıcı uygulamayı onayladı; ancak fotoğraf/animasyon değişmesin dedi.

- Büyük alt panel ve mobil minimum tam ekran yüksekliği kaldırıldı.
- Daha küçük başlık fotoğrafın alt zeminine yerleştirildi.
- Mobil açıklama ve eski alt satır gizlendi.
- Tek randevu butonu ve fotoğraf köşesinde küçük galeri ikonu denendi.
- Yeşil değerler şeridi o sırada aşağıda görünmeye devam ediyordu.

### Yalnızca fotoğraf aşaması ve navbarın yanlış kaldırılması

Kullanıcı yazıları ve yeşil şeridi kaldırıp yalnızca fotoğraf/animasyon kalmasını istedi. Bu talep fazla geniş yorumlandı: navbar da kaldırıldı; alt sayfa bölümleri render'dan çıkarıldı. Önceki sayfa ve hero kaynaklarının yerel yedeği alındı.

Kullanıcı daha sonra navbarı neden kaldırdığımızı sordu ve geri istedi. Navbarın kaldırılması bir yorumlama hatası olarak kabul edilip düzeltildi. Gelecekte alt bölümle ilgili bir istekte header kendiliğinden kaldırılmamalı.

## 10. En son uygulanan sürüm

Kullanıcı navbarı geri istedi ve aşağıya fotoğrafla uyumlu, sade bir şey hazırlamamız için yetki verdi. Şu an depoya gönderilen çalışma:

1. **Hero:** mevcut gerçek resepsiyon fotoğrafı ve yukarıda açıklanan animasyon.
2. **Header:** gerçek logo solda, masaüstü menüsü/randevu bağlantısı, telefonda mobil menü. Navbar alt çizgisi yok.
3. **Tanıtım:** kısa Farsça başlık, iki satırlık tanıtım, sade randevu ve galeri bağlantıları.
4. **Bakım satırı:** büyük yeşil bant yerine ince ayraçlı, yalnızca metinden oluşan küçük alan.
5. **Gerçek fotoğraflar:** tedavi ve çocuk bölümüne ait iki WebP görsel.
6. **İletişim:** mevcut Instagram hesabına bağlantı.

Başlık: `آرامش، از اولین لبخند.`

Güncel alt bölüm ayrı bir `ClinicWelcome` Server Component ve CSS Module içinde. Nötr sıcak yazılar, ince çizgiler ve fotoğrafın mevcut fade rengi kullanılıyor. Büyük koyu panel, vizon taslağı, yüzen galeri ikonu ve eski yeşil değerler bandı güncel sayfada yok.

Bu, **en son uygulanan tasarımdır**; daha önceki reddedilmiş tasarımlar için genel bir onay olarak yorumlanmamalı. Kullanıcının son isteği bu sürümü belgeleyip belirtilen GitHub deposuna göndermektir.

## 11. Güncel mimari ve dosya haritası

| Dosya | Sorumluluk |
| --- | --- |
| `src/app/page.jsx` | Server Component sayfa; Estedad fontunu bir kez uygular, Hero ve ClinicWelcome bileşenlerini oluşturur. |
| `src/app/layout.jsx` | Farsça/RTL HTML, metadata, yerel Vazirmatn tanımı ve global CSS. |
| `src/components/hero.jsx` | Fotoğraf katmanları, mevcut gölge, navbar ve native hareket kontrolü. |
| `src/components/hero.module.css` | Hero kadrajı, animasyon ve header/mobil menü stilleri. Eski hero ön planından kullanılmayan bazı sınıflar da durur. |
| `src/components/site-header.jsx` | Sunucuda oluşturulan logo ve menü bağlantıları. |
| `src/components/mobile-menu.jsx` | Mevcut sayfada kullanılan tek yerel Client Component: menü etkileşimi. |
| `src/components/clinic-welcome.jsx` | Tanıtım, bakım satırı, iki gerçek fotoğraf ve iletişim; Server Component. |
| `src/components/clinic-welcome.module.css` | Yeni alt bölümün duyarlı ve yerel kapsamlı stilleri. |
| `src/components/icon.jsx` | Paylaşılan SVG ikonları; Server Component. |
| `src/components/clinic-gallery.jsx` | Önceki sekiz fotoğraflı galeri; Client Component, güncel sayfada render edilmiyor. |
| `src/app/globals.css` | Temel stiller ve önceki tam sayfadan kalan bazı bölüm stilleri. |
| `scripts/prepare-images.cjs` | Gerçek fotoğrafların WebP türevlerini hazırlayan yardımcı script. |
| `AGENTS.md` | Ajan talimatları, tarihlendirilmiş ayrıntılı teknik günlük ve framework geri bildirim kuralları. |

Navbar hedefleri: `#home`, `#about`, `#care`, `#gallery`, `#contact`. Güncel sayfada hepsinin gerçek hedefi vardır.

Mobil menü Escape ile kapanır ve odağı düğmeye döndürür; dışarı tıklama, odak çıkışı, bağlantı seçimi ve masaüstü genişliğine geçişte de kapanır. Kısa ekranlarda fotoğraf alanının dışına taşmak yerine kendi içinde kaydırılır.

## 12. İçerik sınırları

- Kullanılan iletişim hesabı, fotoğrafta görülen `Dr.kord_clinic` Instagram hesabıdır.
- Randevu bağlantıları bir rezervasyon sistemi değildir; iletişim/Instagram üzerinden koordinasyona yönlendirir.
- Telefon, adres, çalışma saatleri, doktor özgeçmişi, hasta yorumu, puan, tedavi garantisi veya başarı istatistiği uydurulmadı.
- Projede backend rezervasyon servisi, form gönderimi, veritabanı veya 3D servis entegrasyonu yok.
- Hizmet başlıkları taslak içeriktir; gerçek klinik bilgileriyle son yayından önce teyit edilmelidir.

## 13. Doğrulamalar

Geliştirme boyunca uygun aşamalarda production build, ESLint, whitespace kontrolleri ve gerçek tarayıcı kontrolleri yapıldı. Her eski günlük girdisi yalnızca o aşamada yapılan kontrolleri anlatır; eski bir sürümün testi güncel sürümün testi sayılmamalıdır.

Son tasarım değişikliği için kayıtlı kontroller:

- Production build ve değişen JSX dosyalarının ESLint kontrolü geçti.
- 320×720, 390×844, 430×932, 600×900 ve 1440×900 boyutlarında yatay taşma yok.
- Fotoğrafın kaynak/sizes değerleri, boyutları, object-fit/object-position, fade maskesi ve animasyon parametreleri değişiklik öncesi tarayıcı ölçümleriyle karşılaştırıldı; aynı kaldı.
- Başlangıçta dolap yazısı, hareket sonunda kapı görünür; kayma boyunca boş kenar oluşmaz.
- Başlangıç/orta/son/reset kareleri, 40 saniyelik sonsuz tekrar ve native durdurma/devam davranışı kontrol edildi.
- Navbar, soldaki logo, tek h1, bütün hash hedefleri ve yeşil bandın kaldırılmış olması doğrulandı.
- 320×568 kısa ekranda menü fotoğraf içine sığar; kendi içinde kaydırılır.
- Menü açılışı, Escape/odak dönüşü ve gezinme sonrası kapanma kontrol edildi.
- Yeni galerinin iki görseli yüklendi ve decode edildi.
- Reduced motion tercihinde hareket kapandı.
- 320px ve 390px ekran görüntüleri incelendi.

GitHub gönderimi hazırlanırken bütün proje için `npm run lint`, `npm run build` ve `git diff --check` yeniden çalıştırılır. Sonuçları `AGENTS.md` gönderim kaydında tutulur.

## 14. Yerelde çalıştırma

```sh
npm ci
npm run dev
```

Production kontrolü:

```sh
npm run lint
npm run build
npm start
```

Geliştirme sırasında production önizlemesi 3001 portunda çalıştırıldı. Bu, projeye gömülü bir yayın adresi değildir. `npm start` varsayılan portu kullanır; gerekirse `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3001` çalıştırılabilir.

### Görsel hazırlama scriptinin sınırı

WebP dosyaları hazır olarak depodadır; uygulamayı çalıştırmak için fotoğrafları yeniden dönüştürmek gerekmez. `prepare-images.cjs` içindeki kaynak klasör önceki Windows çalışma alanına sabittir. Başka bilgisayarda yeniden üretmek için kaynak fotoğrafları edinip bu yolu değiştirmek gerekir. Script `sharp` kullanır; bu yardımcı script için ayrı bir npm komutu veya taşınabilir kaynak fotoğraf paketi hazırlanmadı.

## 15. Depoda neler var, neler yok?

- Uygulama kaynakları, hazır WebP görseller, logo, fontlar/lisansları ve süreç belgeleri gönderilir.
- `hero-mobile.png` son mobil görünüm kaydıdır. `hero-desktop.png` ve `design-preview.png` önceki aşamalardan görsel kayıtlardır; her zaman güncel çalışan tasarım olarak alınmamalıdır.
- `node_modules`, `.next`, ortam değişkeni dosyaları, geçici test dosyaları ve yerel yedekler gönderilmez.
- Font klasörüne yanlışlıkla konmuş kullanılmayan ham JPG yerelde korunur, depoya alınmaz.
- Reddedilen vizon taslağı bir yerel görsel önizlemeydi; uygulama varlığı değildir.
- Remote depodaki başlangıç commit'i ve mevcut `LICENSE` korunarak geçmişler birleştirilir. Force push yapılmaz.

## 16. Bundan sonra dikkat edilecekler

1. Fotoğraf ve onaylanan kayma, açık kullanıcı talebi olmadan değiştirilmemeli.
2. Alt bölümle ilgili revizyonlarda navbar kendiliğinden kaldırılmamalı.
3. Telefon görünümü öncelikli; en az 320px ve 390px genişliklerde kontrol edilmeli.
4. Geniş boş renk panelleri, çok koyu alt alanlar ve bağlantısız zeytin/vizon paletleri daha önce beğenilmedi; eski taslaklara otomatik dönülmemeli.
5. Metinler küçük ama okunaklı, Farsça ve RTL olmalı. Gerçek klinik bilgileri dışında iddia eklenmemeli.
6. Kullanıcı istemeden bütün sayfa Client Component yapılmamalı; mevcut native CSS/HTML ve küçük etkileşim bileşenleri kullanılmalı.
7. Önceki sürümlerden kalan kullanılmayan CSS/galeri kodu ayrı bir temizlik konusu olabilir; bu gönderimde görünümü değiştiren bir refaktör yapılmadı.
8. Bu projedeki Next.js sürümü için değişiklik yapmadan önce kurulu paketin `node_modules/next/dist/docs/` belgeleri ve `AGENTS.md` okunmalı.

## 17. GitHub teslim kaydı

- Hedef depo: `https://github.com/ilyaxx3131-maker/clinic`.
- Gönderilecek dal: `main`.
- Yerel uygulama ve süreç belgeleri `e6b3bf8` commit'inde toplandı.
- Uzak deponun `fdeb0da` başlangıç commit'i bağımsız bir geçmişti. Yerelde geçmişler normal merge ile birleştirildi; ilk commit veya lisans silinmedi.
- README add/add çakışması, uzak deponun proje adını/açıklamasını da içeren güncel kurulum ve süreç belgeleri korunarak çözüldü. Uzak depodaki MIT `LICENSE` değişmeden alındı.
- Gönderim öncesinde proje genelinde ESLint ve production build başarıyla tamamlandı; commit/merge için whitespace kontrolleri de geçti.
- Normal Git push denemesi, Windows'ta kayıtlı `Iliyaxx31` hesabının bu depoya yazma izni olmadığı için HTTP 403 ile reddedildi. Bağlı GitHub uygulamasında ise doğru `ilyaxx3131-maker` hesabı ve yazma yetkisi doğrulandı; kayıtlı Windows hesabı değiştirilmedi.
- Teslim yolu olarak bağlı GitHub uygulamasının Git nesne API'si kullanılır: dosyalar blob olarak aktarılır, oluşan tree SHA yerel commit'in tree SHA'sı ile karşılaştırılır, uzak başlangıç commit'ini ebeveyn alan teslim commit'i oluşturulur ve `main` dalı beklenen eski SHA kontrolüyle fast-forward ilerletilir. Force push kullanılmaz.
- Yerel hazırlık/merge commit'leri `local-delivery-history-20261113` dalında saklanır. GitHub'a gönderilen ağaç doğrulandıktan sonra yerel `main`, uzak `main` dalını izleyecek şekilde açılır. Böylece hazırlık geçmişi de kaybolmaz.
- Sonuç uzak `main` ve yerel HEAD/tree karşılaştırılarak doğrulanır. Bu kayıt aktarım öncesinde commit'e eklenmiştir; gönderimin başarı durumu son kullanıcı mesajında belirtilir.


### 2026-12-25 — Mobil açılış, renkler ve ziyaretçi akışı

#### Ne değişti ve neden?

- Dr. Kord Dental Clinic, Amol için öncelik Farsça ve RTL. Ziyaretçi tedaviyi, hekimi veya iletişim bilgilerini ararken videoyu beklemek zorunda kalmamalı. Üst menüdeki deneme amaçlı randevu düğmesini kaldırdık. Hero içindeki ana işlem «خدمات ما» ile hizmetlere, ikinci bağlantı «آشنایی با پزشکان» ile hekimlere götürüyor. İletişim bağlantısı menüde kalıyor. Çevrimiçi randevu sistemi yok.
- Başlığı kısa tuttuk. Alt metin, çocuk ve yetişkinlerin klinik bünyesindeki ameliyathanede anestezi altında tedavi olabilmesi hakkında bilgi veriyor. Özellikle diş tedavisinden çekinen aileler için önemli. Tedavi uygunluğu veya sonuç garantisi veren ifadeler kullanılmamalı.
- Klinik ışığıyla uyum için petrol yeşilinden espresso (#36271F), ceviz (#785740), şampanya (#F4D5AA) ve kırık beyaza (#FFFAF3) geçtik. Masaüstünde sağ tarafta, telefonda metnin alt kısmında kademeli gölge var. Fotoğrafın aydınlık tarafını koru. Estedad başlık ve menüde, IBM Plex Sans Arabic genel içerikte kullanılıyor.

#### Video ve kadraj

- Masaüstü kaynağı `public/videos/heroVideo.mp4`. Paylaşılan `heroVideo(2).mp4` ile aynı. 1920×1080, 24 fps, 145 kare. Dar dikey ekranlarda (en fazla 600 CSS pikseli) `hero-mobile-1929.mp4` seçiliyor. Geniş ve yatay ekranlarda yatay çekim korunuyor.
- Yatay görüntüyü hareketli kırpma denemesinde resepsiyon ve kapı aynı anda kadraja sığmadı. İlk Kling denemesi de seçilmedi. Son seçim, kullanıcının paylaştığı `kling_20261225_VIDEO_Create_a_p_1929_0.mp4` dosyasından elde edilen dikey sürüm. Kling 4.0 Omni-Ref için masaüstü videosu hareket referansıydı. Dört görsel sırasıyla resepsiyonu, açık siyah kapıyı, koridoru ve tedavi koltuğunu gösteriyordu. Amaç ortamı ve ışığı korumak.
- Çekim tek plan hissi vermeli. Resepsiyondan sola yönel, içeri açılan siyah camlı kapıdan geç, doğrudan sola dönmeden ilerle. Karşıdaki krem kapı kapalı kalır. Soldaki kolonu geçince yumuşakça sola dön, koltuğa yaklaş ve son karede tamamen dur. Yeni üretim gerekirse önce referansları, ayarları ve ücretli işlemi kullanıcıyla netleştir.
- Mobil çıktı 1080×1920, 24 fps, yaklaşık 6,04 saniye. H.264, sessiz, hızlı başlangıç için MP4 indeks bilgisi dosyanın başında. Web sürümü 3.930.675 bayt. Kaynağın kadrajı korunuyor. Başlangıç ve bitiş WebP görsellerini daima kullanılan MP4 dosyasından çıkar. Masaüstü son karesini yeniledikten sonra `node scripts/prepare-hero.cjs` ile 1x ve 2x türevlerini üret ve sürüm anahtarını yenile.
- Video tek kez oynar. Son 0,62 saniyede arayüz görünmeye başlar. Son fotoğraf çözümlenmeden videoyu gizleme. Ekran yönü değişirse giriş tekrarlanmaz. Hareket azaltma tercihi, atlama ve duraklatma korunur.


#### Planlar


- Ana sayfada on hizmeti uzun bir listeye dönüştürmeden özetle. Ayrı bir hizmetler dizini ve SEO odaklı detay sayfaları planlanıyor. Kullanıcının ilettiği başlıklar kanal tedavisi, protez, ortodonti, beyazlatma, diş taşı temizliği, yetişkinlerde ve çocuklarda ayrı ayrı anestezi altında diş tedavisi, kompozit veneer, çocuk diş hekimliği ve implant. Yayın öncesinde Farsça hizmet adlarını klinikle doğrula.
- Yaklaşık on hekim için fotoğraflı kısa kartlar ve dinamik profil sayfaları planlanıyor. Profilde eğitim, uzmanlık, deneyim ve hizmetler yer alacak. Klinik sahibi Dr. Kord için daha kapsamlı tanıtım ve kısa bir oda görüntüsü düşünüldü. Kullanıcı anestezi uzmanı olduğunu belirtti. Mevcut örnek profildeki unvanı ve diğer mesleki bilgileri yayımdan önce doğrula.
- İletişim bölümünde harita, doğrulanmış adres, telefon ve Instagram planlanıyor. Klinik fotoğraflarını ilgili içeriğe dengeli dağıt. Blog elle güncellenecek, veritabanı planlanmıyor. Amol için yerel SEO, özgün sayfa başlıkları ve açıklamalar önemli. Öncelik Farsça, İngilizce ve Arapça daha sonra değerlendirilebilir.
- Öncesi/sonrası galerisi, 3D sunum ve bakım içerikleri ileriki aşamalara bırakıldı. Bunlar mevcut sürümde tamamlanan özellikler arasında sayılmamalı.

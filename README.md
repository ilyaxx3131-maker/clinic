# Dr. Kord Dental Clinic · کلینیک دندانپزشکی دکتر کرد

Amol, Mazandaran'daki Dr. Kord kliniğinin Farsça, sağdan sola okunan web sitesi. Ziyaretçinin kliniği tanımasını, ihtiyacı olan tedaviyi ve ilgili hekimi bulmasını, ardından kliniğe kolayca ulaşmasını hedefliyoruz.

## Yerel geliştirme

Node.js 22 ve npm ile proje kökünde çalıştırın.

~~~sh
npm ci
npm run dev
~~~

[Yerel önizlemeyi açın](http://localhost:3000). Üretim için `npm run build` ardından `npm start` kullanılır. Kod denetimi için `npm run lint` çalıştırılır. Next.js App Router, JavaScript ve CSS Modules kullanıyoruz. Veritabanı gerekmiyor. Genel metin fontu IBM Plex Sans Arabic, derleme sırasında Google Fonts erişimi gerektirebilir.

## Şu an çalışan sürüm

- `src/app/page.jsx` ana sayfada Hero, Doctors ve ClinicWelcome bileşenlerini birleştiriyor. Doktor tanıtımı henüz örnek içerik. Klinik, hizmetler, fotoğraflar ve iletişim ana sayfada yer alıyor.
- `src/components/hero.jsx` ve `hero-video.jsx` resepsiyondan tedavi odasına uzanan açılışı yönetiyor. Video döngüye girmiyor. Kullanıcı videoyu atlayabiliyor. Hareketi azaltma tercihinde sabit kare gösteriliyor.
- Masaüstünde `public/videos/heroVideo.mp4` ile aynı kadrajdaki `heroVideo-end.webp` kullanılıyor. 1916 × 1080 kareyi kayıpsız saklamak, büyütüp tekrar sıkıştırırken oluşan ayrıntı kaybını önlüyor. Dar ve dik ekranlarda daha küçük dosya olan `heroVideo-end-clean.webp` kullanılıyor.
- Video yenilenirse iki bitiş görselini ve `heroVideo-poster.webp` dosyasını birlikte güncelleyin. Son fotoğraf hazır olana kadar son video karesini tutmak, geçişteki sıçramayı önlüyor.
- `hero.module.css` içinde sağdaki kademeli gölge yazıları okunur tutarken sol tarafta klinik ışığını koruyor. Menü ve ana başlıkta yerel Estedad, sıcak krem ve şampanya tonları, kısa bir hover çizgisi kullanılıyor. Tasarımın odağı gerçek klinik ve tedavi koltuğu.

## Üzerinde anlaşılan sonraki işler

Bu bölüm ürün planıdır. Aşağıdaki detay sayfaları henüz geliştirilmedi.

| Alan | Amaç ve yaklaşım |
| --- | --- |
| Hekimler | Yaklaşık 10 hekimin portresinden ayrı profil sayfasına gidilecek. Eğitim, uzmanlık, mesleki eğitim ve hizmetler kısa tutulacak. Yayına çıkmadan önce geçici fotoğraflar değiştirilecek. |
| Dr. Kord | Klinik sahibi ve anestezi uzmanı olarak daha kapsamlı tanıtılacak. Odasından kısa video veya fotoğraf düşünüyoruz. Anestezi uzmanının rolü ve diş tedavisini yapan hekimin rolü ayrı anlatılacak. |
| Hizmetler | Her hizmete kalıcı bir adres, özgün Farsça içerik ve ilgili hekim bağlantıları verilecek. Yetişkinlerle çocuklar için anestezi hizmetleri ayrı anlatılacak. |
| Klinik | Çocuk tedavilerine ve tedaviden kaygı duyan hastalara yer verilecek. Çocuk odası gibi gerçek mekân fotoğraflarını ilgili konu içinde kullanmak öncelikli seçenek. |
| İletişim | Harita, doğrulanmış adres, telefon ve Instagram birlikte sunulacak. Mevcut randevu bağlantısı deneme amaçlı. İlk sürümde çevrim içi rezervasyon, hasta yorumları ve önce/sonra galerisi yok. |
| Blog | Yazılar elle güncellenecek. Başlangıçta az sayıda, hastaların sorularına yanıt veren ve hekim kontrolünden geçmiş içerik yayımlanacak. Yönetim paneli planlanmıyor. |

### Hizmet listesi

1. عصب‌کشی
2. پروتز دندان
3. ارتودنسی
4. بلیچینگ دندان
5. جرم‌گیری دندان
6. دندانپزشکی تحت بیهوشی بزرگسالان
7. دندانپزشکی تحت بیهوشی کودکان
8. ونیر کامپوزیت
9. دندانپزشکی کودکان
10. ایمپلنت دندان

Sekizinci başlığın lamineyi de kapsayıp kapsamadığı teyit edilecek.

### Arama ve içerik mimarisi

Hekimler, hizmetler ve yazılar için önerilen yollar `/doctors/[slug]`, `/services/[slug]` ve `/blog/[slug]`. Paylaşılan sayfa şablonları ve dosyalarda tutulan içerik, yeni kayıt eklerken bakım yükünü azaltacak.

Her sayfada özgün başlık ve açıklama, anlamlı başlık sırası, Farsça görsel açıklamaları ve ilgili sayfalara bağlantılar planlanıyor. Amol için adres ve iletişim bilgileri tutarlı tutulacak. Yayın adresi belli olduğunda canonical URL, sitemap, robots ve içerikle uyumlu yapılandırılmış veriler eklenecek. İlk dil Farsça. İngilizce ve olası Arapça sürümler için metin ve okuma yönü ayrı yönetilecek.

### Açık kararlar

Ana sayfa sıralaması, ayrı galeri ihtiyacı, mobil açılış videosu, videonun oturumda tekrar oynatılması ve iletişim butonunun son davranışı henüz kesinleşmedi. Geçmiş tasarım denemeleri ve teknik kayıtlar için [agent.md](agent.md) ve [AGENTS.md](AGENTS.md) dosyalarına bakın.

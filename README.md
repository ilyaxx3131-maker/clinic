# clinic

Dr.Kord Dental clinic web site — Next.js ve JavaScript ile hazırlanan, Farsça/RTL klinik sitesi.

## Proje geçmişi

Bütün tasarım denemeleri, kullanıcı geri bildirimleri, vazgeçilen seçenekler, teknik kararlar ve güncel durum [agent.md](./agent.md) içinde anlatılır. Tarihli teknik günlük ve ajan talimatları [AGENTS.md](./AGENTS.md) dosyasındadır.

## Çalıştırma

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

## Güncel yapı

- Gerçek resepsiyon fotoğrafı, solda logo ve responsive navbar.
- Telefonda resepsiyondan kapıya uzanan, yumuşak tekrar eden 40 saniyelik fotoğraf animasyonu.
- Sade Farsça tanıtım, bakım satırı, iki gerçek klinik görseli ve Instagram iletişim bağlantısı.
- Server Components varsayılan; mevcut sayfada yalnızca mobil menü etkileşim için Client Component kullanır.
- Yerel Estedad/Vazirmatn fontları, optimize WebP görselleri, CSS Modules ve reduced-motion desteği.

Fotoğrafın kadrajı ve animasyonu son tasarım değişikliklerinde korunmuştur. Randevu bağlantıları bir rezervasyon backend'i değildir; klinikle iletişim kurmaya yönlendirir.

## Dosyalar ve görseller

Uygulama `src/app` ve `src/components` içinde; görseller ve fontlar `public` altındadır. Hazır WebP dosyaları repoya dahildir; normal kurulumda görsel dönüştürmek gerekmez. `scripts/prepare-images.cjs` eski yerel kaynak klasörüne bağlı bir yardımcı araçtır; başka bilgisayarda kullanmadan önce kaynak yolunu düzenleyin.

`hero-mobile.png` son mobil görünüm kaydıdır. `hero-desktop.png` ve `design-preview.png` önceki aşamaların görsel kayıtlarıdır.

Depodaki mevcut proje lisansı [LICENSE](./LICENSE) içinde korunur. Fontların ayrı SIL Open Font License metinleri `public/fonts/estedad-OFL.txt` ve `public/fonts/vazirmatn-OFL.txt` dosyalarındadır. Klinik fotoğrafları ve logo kullanıcı tarafından sağlanan marka varlıklarıdır.

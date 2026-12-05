# Dixora Tech

Dixora’nın Türkçe kurumsal sitesi. Next.js App Router üzerinde ürün, sektör, blog, iletişim ve siteye ait yasal sayfalar içerir. POS uygulaması ayrı bir dağıtım olarak kalır.

## Yerel çalışma

```sh
npm ci
npm run dev
```

Site [localhost:3000](http://localhost:3000) adresinde açılır. Node.js 24 kullanın. Varsayılan önizleme ayarları arama motorlarına `noindex` gönderir ve formu kapalı tutar. `.env.example` dosyasındaki ayarlar sağlayıcı entegrasyonlarını açıklar.

Yerel örnek talepler için `.env.local` içine `LEADS_MODE=local` ve kamuya açık olmayan **mutlak** bir `LEADS_LOCAL_DIRECTORY` yolu ekleyin. Test kayıtları bu dizine yazılır. Yerel denemelerde örnek kişi ve işletme bilgileri kullanın.

## Doğrulama

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium firefox webkit
npm test
```

Playwright üretim derlemesini yerelde çalıştırır ve örnek talepleri `.local/test-leads` altına yazar. Kanıt ekranlarını üretmek için `CAPTURE=1` ortam değişkeniyle Chromium testini çalıştırın. Lighthouse için üretim sunucusu açıkken `npm run audit:perf -- http://localhost:3000` çalıştırın. Turbopack paket incelemesi için `npm run analyze -- --output` kullanın.

- [Dağıtım ve geri alma](docs/DEPLOYMENT.md)
- [SEO yayın kontrol listesi](docs/SEO_LAUNCH_CHECKLIST.md)
- [Marka ve kaynak denetimi](docs/BRAND_AUDIT.md)
- [Mevcut site ve URL geçişi](docs/EXISTING_SITE_AUDIT.md)
- [Tasarım sistemi](docs/DESIGN_SYSTEM.md)
- [Kullanılan beceriler](docs/SKILLS_INVENTORY.md)
- [Mühendislik raporu](docs/ENGINEERING_REPORT.md)
- [Lighthouse ölçümleri](docs/evidence/lighthouse/README.md)

# GitHub Widgets Community

<p><a href="README.md"><img src="public/flags/gb.svg" width="20" alt=""/> English</a> · <strong><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</strong> · <a href="README.de.md"><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</a> · <a href="README.es.md"><img src="public/flags/es.svg" width="20" alt=""/> Español</a> · <a href="README.fr.md"><img src="public/flags/fr.svg" width="20" alt=""/> Français</a></p>

GitHub profilindeki katkıları, bir deponun dil dağılımını veya son sürümünü README’de gösterebilirsin. [Düzenleyiciyi aç](https://widgets.mrcan.dev/?lang=tr), kullanıcı adını gir ve kartın altındaki **README** düğmesine bas. Depo kartları için `sahip/depo` alanını da doldur.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://widgets.mrcan.dev/v1/streak.svg?user=mrcandev&amp;theme=dark&amp;lang=tr">
  <img alt="Ömer’in katkı serisi ve son yedi günün dağılımı" width="680" src="https://widgets.mrcan.dev/v1/streak.svg?user=mrcandev&amp;theme=light&amp;lang=tr">
</picture>

## İlk kartın

Aşağıdaki örnekte `octocat` yerine kendi kullanıcı adını yaz. Okuyucunun temasına göre açık veya koyu kart gelir.

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://widgets.mrcan.dev/v1/streak.svg?user=octocat&amp;theme=dark&amp;lang=tr">
  <img alt="GitHub katkı serisi" width="680" src="https://widgets.mrcan.dev/v1/streak.svg?user=octocat&amp;theme=light&amp;lang=tr">
</picture>
```

[Tuğra](https://github.com/SimerayCom/tugra) için kullandığımız dil dağılımı kartını kendi depona uyarlayabilirsin.

```md
![Tuğra'nın dil dağılımı](https://widgets.mrcan.dev/v1/languages.svg?user=mrcandev&repo=SimerayCom/tugra&theme=dark&lang=tr)
```

26 kart tasarımı ve 30 dil var. Canlı kartlar istek geldikçe yenilenir. GitHub’ın görsel önbelleği nedeniyle son katkılar gecikmeli görünebilir. İndirdiğin SVG o anki değerleri korur. Elle girdiğin tutarlar, görevler ve logolar tarayıcıda işlenir. SVG’yi yayımlarsan içindekileri okuyucular da görür.

## Docker ile kurulum

Linux x86-64 üzerinde [hazır imajı](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) çalıştırıp [düzenleyiciyi aç](http://127.0.0.1:18931/?lang=tr). Durdurmak için Ctrl+C tuşlarına bas.

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

ARM64 veya Apple Silicon kullanıyorsan ya da kodu değiştirdiysen imajı Compose ile kaynak koddan derle.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

[Yerel düzenleyiciye git](http://127.0.0.1:18931/?lang=tr). Portu değiştirmek için başlatmadan önce `WIDGET_PORT` değerini ayarla. Durdurmak için `docker compose down` çalıştır.

GitHub’ın kartı okuyabilmesi için sunucunu HTTPS üzerinden erişime aç ve kodu o adresteki düzenleyiciden kopyala. Community kartları bellekte tutar ve kullanım sayacı göndermez. Bir süreç, kimlik doğrulamasız GitHub REST isteklerini saatte 55 ile sınırlar. HTTP 429 alırsan bir süre bekle.

## GitHub Actions ile yenileme

[Actions paketini](https://widgets.mrcan.dev/actions-kit.zip) yeni ve herkese açık bir deponun köküne çıkar. Gizli `.github` klasörünü de ekle. **Settings → Pages** altında GitHub Actions’ı seç. **Refresh README cards** iş akışını bir kez başlat. Ardından altı saatte bir çalışacak şekilde planlanır.

Varsayılan kullanıcı depo sahibidir. Gerekirse Actions değişkenlerine `PROFILE_LOGIN` ve `PROFILE_REPO` ekle. İş akışı deponun Pages içeriğini günceller. Mevcut siteni korumak için ayrı bir depo kullan.

[Kurulum kılavuzu](https://widgets.mrcan.dev/guide.html) · [Yerel geliştirme](CONTRIBUTING.md)

## Destek

[Depoya yıldız verebilir](https://github.com/mrcandev/github-widgets-community) veya [GitHub Sponsors üzerinden](https://github.com/sponsors/mrcandev) aylık ya da tek seferlik katkıda bulunabilirsin. Destekler barındırma masraflarına ve kartların bakımına katkı sağlar.

[AGPL-3.0-only](LICENSE) · [Simgeler ve marka bilgileri](NOTICE)

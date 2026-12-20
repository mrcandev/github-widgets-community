# GitHub Widgets Community

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md)

Zeige deine GitHub-Aktivität oder die Sprachen eines öffentlichen Repositorys direkt in der README. Gib im [Editor](https://widgets.mrcan.dev/?lang=de) deinen Benutzernamen ein und kopiere den Code unter der gewünschten Karte.

Ersetze `octocat` durch deinen Benutzernamen. Die verlinkte Karte wird bei Bedarf aktualisiert. Eine heruntergeladene SVG-Datei behält den Stand vom Zeitpunkt des Downloads.

```md
![Beiträge auf GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=de)
```

## Mit Docker starten

Unter Linux x86-64 kannst du das [fertige Image](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) starten und den [Editor öffnen](http://127.0.0.1:18931/?lang=de). Mit Strg+C stoppst du den Container.

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

Für ARM64, Apple Silicon oder eigene Änderungen baust du das Image mit Compose aus dem Quellcode.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Öffne den [lokalen Editor](http://127.0.0.1:18931/?lang=de). Für Bilder in einer öffentlichen README braucht GitHub eine öffentlich erreichbare HTTPS-Adresse.

Das [Actions-Paket](https://widgets.mrcan.dev/actions-kit.zip) erzeugt statische SVGs für GitHub Pages. Lege dafür ein eigenes Repository an und übernimm auch den versteckten Ordner `.github`.

[Auf GitHub unterstützen](https://github.com/sponsors/mrcandev) · [Anleitung](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

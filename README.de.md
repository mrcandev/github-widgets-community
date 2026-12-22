# GitHub Widgets Community

<p><a href="README.md"><img src="public/flags/gb.svg" width="20" alt=""/> English</a> · <a href="README.tr.md"><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</a> · <strong><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</strong> · <a href="README.es.md"><img src="public/flags/es.svg" width="20" alt=""/> Español</a> · <a href="README.fr.md"><img src="public/flags/fr.svg" width="20" alt=""/> Français</a></p>

Erstelle SVG-Karten für dein GitHub-Profil oder ein Repository. [Probiere den Editor](https://widgets.mrcan.dev/?lang=de) ohne Anmeldung aus oder starte ihn lokal.

## Schnellstart · [Docker](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) (Linux x86-64) · [ARM64 / Apple Silicon](#build)

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

Sobald der Editor bereit ist, erscheint diese Zeile im Terminal. Lass das Terminal geöffnet, solange du den Editor verwendest.

```text
Local widget studio ready
```

Prüfe den lokalen Server in einem zweiten Terminal. Wenn du den Port geändert hast, passe ihn auch hier an.

```sh
curl -fsS http://127.0.0.1:18931/healthz
```

Erwartete Antwort

```json
{"ok":true}
```

Öffne den [lokalen Editor](http://127.0.0.1:18931/?lang=de), gib `octocat` ein und wähle die Karte für deine Beitragsserie. Mit Strg+C im Terminal stoppst du den Container.

Ersetze `octocat` durch deinen Benutzernamen. Die verlinkte Karte wird bei Bedarf aktualisiert. Eine heruntergeladene SVG-Datei behält den Stand vom Zeitpunkt des Downloads.

```md
![Beiträge auf GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=de)
```

> Falls Port `18931` belegt ist, verwende `-p 127.0.0.1:18932:18931` und öffne den Editor auf Port `18932`.

<a id="build"></a>

## Aus dem Quellcode bauen

Für ARM64, Apple Silicon oder eigene Änderungen baust du das Image mit Compose aus dem Quellcode.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Erwartete Antwort

```json
{"ok":true}
```

Öffne den [lokalen Editor](http://127.0.0.1:18931/?lang=de). Für Bilder in einer öffentlichen README braucht GitHub eine öffentlich erreichbare HTTPS-Adresse.

Das [Actions-Paket](https://widgets.mrcan.dev/actions-kit.zip) erzeugt statische SVGs für GitHub Pages. Lege dafür ein eigenes Repository an und übernimm auch den versteckten Ordner `.github`.

[Auf GitHub unterstützen](https://github.com/sponsors/mrcandev) · [Anleitung](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

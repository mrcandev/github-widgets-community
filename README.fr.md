# GitHub Widgets Community

<p><a href="README.md"><img src="public/flags/gb.svg" width="20" alt=""/> English</a> · <a href="README.tr.md"><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</a> · <a href="README.de.md"><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</a> · <a href="README.es.md"><img src="public/flags/es.svg" width="20" alt=""/> Español</a> · <strong><img src="public/flags/fr.svg" width="20" alt=""/> Français</strong></p>

Affichez vos contributions GitHub ou les langages d’un dépôt public dans votre README. Saisissez votre identifiant dans [l’éditeur](https://widgets.mrcan.dev/?lang=fr), puis copiez le code sous la carte de votre choix.

Remplacez `octocat` par votre identifiant. La carte intégrée se met à jour à la demande. Le fichier SVG téléchargé conserve les valeurs du moment.

```md
![Contributions sur GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=fr)
```

## Lancer avec Docker

Sous Linux x86-64, lancez [l’image prête à l’emploi](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) et ouvrez [l’éditeur](http://127.0.0.1:18931/?lang=fr). Appuyez sur Ctrl+C pour arrêter le conteneur.

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

Pour ARM64, Apple Silicon ou vos propres modifications, construisez l’image à partir du code source avec Compose.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Ouvrez [l’éditeur local](http://127.0.0.1:18931/?lang=fr). Pour afficher les images dans un README public, rendez le serveur accessible à GitHub via HTTPS.

Le [kit GitHub Actions](https://widgets.mrcan.dev/actions-kit.zip) génère des fichiers SVG pour GitHub Pages. Utilisez un dépôt dédié et ajoutez aussi le dossier caché `.github`.

[Soutenir le projet](https://github.com/sponsors/mrcandev) · [Guide](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

# GitHub Widgets Community

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md)

Affichez vos contributions GitHub ou les langages d’un dépôt public dans votre README. Saisissez votre identifiant dans [l’éditeur](https://widgets.mrcan.dev/?lang=fr), puis copiez le code sous la carte de votre choix.

Remplacez `octocat` par votre identifiant. La carte intégrée se met à jour à la demande. Le fichier SVG téléchargé conserve les valeurs du moment.

```md
![Contributions sur GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=fr)
```

## Lancer avec Docker

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Ouvrez [l’éditeur local](http://127.0.0.1:18931/?lang=fr). Pour afficher les images dans un README public, rendez le serveur accessible à GitHub via HTTPS.

Le [kit GitHub Actions](https://widgets.mrcan.dev/actions-kit.zip) génère des fichiers SVG pour GitHub Pages. Utilisez un dépôt dédié et ajoutez aussi le dossier caché `.github`.

[Soutenir le projet](https://github.com/sponsors/mrcandev) · [Guide](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

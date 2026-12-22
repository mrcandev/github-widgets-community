# GitHub Widgets Community

<p><a href="README.md"><img src="public/flags/gb.svg" width="20" alt=""/> English</a> · <a href="README.tr.md"><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</a> · <a href="README.de.md"><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</a> · <a href="README.es.md"><img src="public/flags/es.svg" width="20" alt=""/> Español</a> · <strong><img src="public/flags/fr.svg" width="20" alt=""/> Français</strong></p>

Créez des cartes SVG pour votre profil GitHub ou un dépôt. [Essayez l’éditeur](https://widgets.mrcan.dev/?lang=fr) sans inscription ou lancez-le en local.

## Démarrage rapide · [Docker](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) (Linux x86-64) · [ARM64 / Apple Silicon](#build)

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

Quand l’éditeur est prêt, cette ligne s’affiche dans le terminal. Laissez le terminal ouvert pendant que vous utilisez l’éditeur.

```text
Local widget studio ready
```

Pour vérifier que le serveur local répond, exécutez cette commande dans un autre terminal. Si vous avez changé de port, utilisez le nouveau port ici aussi.

```sh
curl -fsS http://127.0.0.1:18931/healthz
```

Réponse attendue

```json
{"ok":true}
```

Ouvrez [l’éditeur local](http://127.0.0.1:18931/?lang=fr), saisissez `octocat` et choisissez la carte des jours consécutifs de contribution. Appuyez sur Ctrl+C dans le terminal pour arrêter le conteneur.

Remplacez `octocat` par votre identifiant. La carte intégrée se met à jour à la demande. Le fichier SVG téléchargé conserve les valeurs du moment.

```md
![Contributions sur GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=fr)
```

> Si le port `18931` est occupé, utilisez `-p 127.0.0.1:18932:18931` et ouvrez l’éditeur sur le port `18932`.

<a id="build"></a>

## Compiler à partir du code source

Pour ARM64, Apple Silicon ou vos propres modifications, construisez l’image à partir du code source avec Compose.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Réponse attendue

```json
{"ok":true}
```

Ouvrez [l’éditeur local](http://127.0.0.1:18931/?lang=fr). Pour afficher les images dans un README public, rendez le serveur accessible à GitHub via HTTPS.

Le [kit GitHub Actions](https://widgets.mrcan.dev/actions-kit.zip) génère des fichiers SVG pour GitHub Pages. Utilisez un dépôt dédié et ajoutez aussi le dossier caché `.github`.

[Soutenir le projet](https://github.com/sponsors/mrcandev) · [Guide](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

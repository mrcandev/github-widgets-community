# GitHub Widgets Community

<p><strong><img src="public/flags/gb.svg" width="20" alt=""/> English</strong> · <a href="README.tr.md"><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</a> · <a href="README.de.md"><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</a> · <a href="README.es.md"><img src="public/flags/es.svg" width="20" alt=""/> Español</a> · <a href="README.fr.md"><img src="public/flags/fr.svg" width="20" alt=""/> Français</a></p>

Turn a public GitHub username or repository into SVG cards for your README. [Open the editor](https://widgets.mrcan.dev/?lang=en), choose a card and copy the embed. You can also run the editor on your own server or generate the files with GitHub Actions.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://widgets.mrcan.dev/v1/streak.svg?user=mrcandev&amp;lang=en&amp;theme=dark">
  <img alt="Ömer’s GitHub contribution streak and daily activity" width="680" src="https://widgets.mrcan.dev/v1/streak.svg?user=mrcandev&amp;lang=en&amp;theme=light">
</picture>

## Add a card

Replace `octocat` with your username. GitHub chooses the image that matches the reader’s theme.

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://widgets.mrcan.dev/v1/streak.svg?user=octocat&amp;theme=dark">
  <img alt="GitHub contribution streak" width="680" src="https://widgets.mrcan.dev/v1/streak.svg?user=octocat&amp;theme=light">
</picture>
```

For a repository card, set `repo` to the owner and repository name. Here’s how we track the language mix in [Tuğra](https://github.com/SimerayCom/tugra).

```md
![Languages in Tuğra](https://widgets.mrcan.dev/v1/languages.svg?user=mrcandev&repo=SimerayCom/tugra&theme=dark&lang=en)
```

The editor offers 26 designs in 30 languages. A live URL refreshes on request. GitHub’s image cache can delay the next update. Download an SVG to keep a snapshot. The editor keeps custom logos, checklists and sponsorship amounts in your browser. Anything you publish in a snapshot becomes visible to readers.

[Card reference](public/llms-full.txt) · [Markdown and theme examples](https://widgets.mrcan.dev/guide-en.html)

## Run the editor with Docker

On Linux x86-64, start the [prebuilt image](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) and open [the editor](http://127.0.0.1:18931/). Press Ctrl+C to stop it.

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

For ARM64, Apple silicon or local changes, build from source with Compose.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Open [the local editor](http://127.0.0.1:18931/). Set `WIDGET_PORT` before starting Compose to change the host port. Stop it with `docker compose down`.

Compose binds to loopback. To serve images in a public README, put a reverse proxy with HTTPS in front of the service and open the editor at that public address before copying the embed. Keep the default proxy trust setting unless your proxy overwrites the client IP header.

The server caches cards in memory. It requests public data from GitHub and does not send usage counts to the hosted editor. It limits anonymous REST calls to 55 per process per hour. GitHub can also limit requests from your IP. If you see HTTP 429, wait before retrying or use the static workflow below.

## Generate static cards

With Node.js 22, run these commands from the repository root. The second argument is optional. Omit it for profile cards only.

```sh
node generator.js octocat octocat/Hello-World generated
node verify.js
node verify-community.js
```

For scheduled updates, extract the [Actions kit](https://widgets.mrcan.dev/actions-kit.zip) into an empty public repository, including the hidden `.github` folder. Choose GitHub Actions in **Settings → Pages**. Run **Refresh README cards** once. The workflow requests a refresh every six hours. It defaults to the repository owner. Set `PROFILE_LOGIN` or `PROFILE_REPO` in Actions variables to change the inputs.

The workflow publishes SVGs and an index to that repository’s Pages site. Use a separate repository if you already publish a website. See [the workflow](cards.yml.example) for permissions and [the build notes](CONTRIBUTING.md) for local changes.

## Support the project

[Star the repository](https://github.com/mrcandev/github-widgets-community) to find it again. [Sponsor Ömer](https://github.com/sponsors/mrcandev) to help pay for the hosted editor and maintain the card generator. Monthly and one-time support are both available.

[AGPL-3.0-only](LICENSE) · [Icons and trademarks](NOTICE)

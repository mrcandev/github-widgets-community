# GitHub Widgets Community

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md)

Muestra tus contribuciones a GitHub o los lenguajes de un repositorio público en tu README. Escribe tu nombre de usuario en [el editor](https://widgets.mrcan.dev/?lang=es) y copia el código que aparece bajo la tarjeta.

Sustituye `octocat` por tu nombre de usuario. La tarjeta enlazada se actualiza cuando se consulta. El SVG descargado conserva los datos del momento de la descarga.

```md
![Contribuciones en GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=es)
```

## Ejecutar con Docker

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Abre [el editor local](http://127.0.0.1:18931/?lang=es). Para que GitHub pueda mostrar las imágenes en un README público, el servidor debe ser accesible por HTTPS.

El [kit de GitHub Actions](https://widgets.mrcan.dev/actions-kit.zip) genera archivos SVG para GitHub Pages. Usa un repositorio aparte e incluye la carpeta oculta `.github`.

[Apoyar el proyecto](https://github.com/sponsors/mrcandev) · [Guía](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

# GitHub Widgets Community

<p><a href="README.md"><img src="public/flags/gb.svg" width="20" alt=""/> English</a> · <a href="README.tr.md"><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</a> · <a href="README.de.md"><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</a> · <strong><img src="public/flags/es.svg" width="20" alt=""/> Español</strong> · <a href="README.fr.md"><img src="public/flags/fr.svg" width="20" alt=""/> Français</a></p>

Muestra tus contribuciones a GitHub o los lenguajes de un repositorio público en tu README. Escribe tu nombre de usuario en [el editor](https://widgets.mrcan.dev/?lang=es) y copia el código que aparece bajo la tarjeta.

Sustituye `octocat` por tu nombre de usuario. La tarjeta enlazada se actualiza cuando se consulta. El SVG descargado conserva los datos del momento de la descarga.

```md
![Contribuciones en GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=es)
```

## Ejecutar con Docker

En Linux x86-64, ejecuta la [imagen precompilada](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) y abre [el editor](http://127.0.0.1:18931/?lang=es). Pulsa Ctrl+C para detener el contenedor.

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

Para ARM64, Apple Silicon o cambios locales, crea la imagen desde el código fuente con Compose.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Abre [el editor local](http://127.0.0.1:18931/?lang=es). Para que GitHub pueda mostrar las imágenes en un README público, el servidor debe ser accesible por HTTPS.

El [kit de GitHub Actions](https://widgets.mrcan.dev/actions-kit.zip) genera archivos SVG para GitHub Pages. Usa un repositorio aparte e incluye la carpeta oculta `.github`.

[Apoyar el proyecto](https://github.com/sponsors/mrcandev) · [Guía](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

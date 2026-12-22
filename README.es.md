# GitHub Widgets Community

<p><a href="README.md"><img src="public/flags/gb.svg" width="20" alt=""/> English</a> · <a href="README.tr.md"><img src="public/flags/tr.svg" width="20" alt=""/> Türkçe</a> · <a href="README.de.md"><img src="public/flags/de.svg" width="20" alt=""/> Deutsch</a> · <strong><img src="public/flags/es.svg" width="20" alt=""/> Español</strong> · <a href="README.fr.md"><img src="public/flags/fr.svg" width="20" alt=""/> Français</a></p>

Crea tarjetas SVG para tu perfil de GitHub o para un repositorio. [Prueba el editor](https://widgets.mrcan.dev/?lang=es) sin registrarte o ejecútalo en tu equipo.

## Inicio rápido · [Docker](https://github.com/users/mrcandev/packages/container/package/github-widgets-community) (Linux x86-64) · [ARM64 / Apple Silicon](#build)

```sh
docker run --rm -p 127.0.0.1:18931:18931 --read-only --cap-drop=ALL --security-opt=no-new-privileges ghcr.io/mrcandev/github-widgets-community:latest
```

Cuando el editor esté listo, verás esta línea en la terminal. Déjala abierta mientras uses el editor.

```text
Local widget studio ready
```

Para comprobar que el servidor local responde, ejecuta este comando en otra terminal. Si cambiaste el puerto, usa el nuevo puerto aquí también.

```sh
curl -fsS http://127.0.0.1:18931/healthz
```

Respuesta esperada

```json
{"ok":true}
```

Abre el [editor local](http://127.0.0.1:18931/?lang=es), escribe `octocat` y elige la tarjeta de racha de contribuciones. Pulsa Ctrl+C en la terminal para detener el contenedor.

Sustituye `octocat` por tu nombre de usuario. La tarjeta enlazada se actualiza cuando se consulta. El SVG descargado conserva los datos del momento de la descarga.

```md
![Contribuciones en GitHub](https://widgets.mrcan.dev/v1/streak.svg?user=octocat&theme=dark&lang=es)
```

> Si el puerto `18931` está ocupado, usa `-p 127.0.0.1:18932:18931` y abre el editor en el puerto `18932`.

<a id="build"></a>

## Compilar desde el código fuente

Para ARM64, Apple Silicon o cambios locales, crea la imagen desde el código fuente con Compose.

```sh
git clone https://github.com/mrcandev/github-widgets-community.git
cd github-widgets-community
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:18931/healthz
```

Respuesta esperada

```json
{"ok":true}
```

Abre [el editor local](http://127.0.0.1:18931/?lang=es). Para que GitHub pueda mostrar las imágenes en un README público, el servidor debe ser accesible por HTTPS.

El [kit de GitHub Actions](https://widgets.mrcan.dev/actions-kit.zip) genera archivos SVG para GitHub Pages. Usa un repositorio aparte e incluye la carpeta oculta `.github`.

[Apoyar el proyecto](https://github.com/sponsors/mrcandev) · [Guía](README.md) · [AGPL-3.0-only](LICENSE) · [NOTICE](NOTICE)

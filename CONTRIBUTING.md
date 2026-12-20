# Working on the cards

For a layout issue, include the card name, language, theme and expected result. Use a public example or a screenshot with private details removed.

Run the editor from the repository root with Node.js 22.

```sh
node server.js
```

Open http://127.0.0.1:18931. The server reads static assets at startup. Restart it after editing them.

- Change the SVG renderer in `cards.js`. Keep user text escaped and test both themes with motion on and off.
- Edit card translations in `labels.txt` and interface labels in `public/ui.txt`. Keep the field order consistent across locales.
- Run `python3 package.py` after changing the generator, labels, artwork, demo data, setup guides or workflow. This rebuilds the editor data and Actions ZIP with the Python standard library.
- Run `node verify.js` and `node verify-community.js` before publishing. Both use local fixtures. Test a real username separately with `node generator.js octocat`.

The editor uses public GitHub data. Do not include credentials or private repository information in an example or bug report.

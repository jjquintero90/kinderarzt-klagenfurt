# kinderarzt-klagenfurt.at – statische Website

Reines HTML/CSS/JS, keine Build-Tools, keine externen Ressourcen.

## Auf GitHub Pages veröffentlichen
1. Neues Repository auf GitHub anlegen und alle Dateien dieses Ordners hochladen (inkl. `.nojekyll`).
2. *Settings → Pages → Build and deployment*: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Nach ca. 1 Minute ist die Seite unter `https://<user>.github.io/<repo>/` erreichbar.

## Eigene Domain (kinderarzt-klagenfurt.at)
1. Unter *Settings → Pages → Custom domain* `kinderarzt-klagenfurt.at` eintragen (legt eine `CNAME`-Datei an).
2. Beim Domain-Anbieter: A-Records auf 185.199.108.153, .109.153, .110.153, .111.153 setzen, `www` als CNAME auf `<user>.github.io`.
3. „Enforce HTTPS“ aktivieren.

## Anpassen
- Foto: `assets/dr-laussegger.jpg` ablegen und im Abschnitt „Über uns“ in `index.html` den Platzhalter durch das `<img>` ersetzen.
- Ordinationszeiten: in `index.html` (zwei Tabellen + JSON-LD) und in `assets/main.js` (`HOURS`) ändern.
- Impressum/Datenschutz: markierte Platzhalter ergänzen.

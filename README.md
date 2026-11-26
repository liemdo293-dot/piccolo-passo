# Piccolo Passo

Eine kleine Italienisch-Lern-App (Vokabeln, Lernpfad, Serie, Wiederholung) mit dem Zitronen-Maskottchen Limo. Reines HTML/CSS/JavaScript, keine Abhängigkeiten außer Google Fonts. Läuft als installierbare Web-App (PWA), auch offline.

## Aufs Handy bringen

Die App muss einmal über die GitHub-Pages-Adresse geöffnet werden.

- **iPhone (Safari):** Teilen-Symbol, dann "Zum Home-Bildschirm".
- **Android (Chrome):** Menü (drei Punkte), dann "Zum Startbildschirm hinzufügen" bzw. "App installieren".

## Neue Version veröffentlichen

1. Änderung in `index.html` machen.
2. In `sw.js` die Nummer in `CACHE_NAME` erhöhen (z. B. `piccolo-passo-v2`).
3. `git commit`, dann `git push`. GitHub Pages liefert danach die neue Version aus.

## Wichtig: Fortschritt liegt nur im Gerät

Der Lernstand steht im `localStorage` des Browsers. Löschst du die Browserdaten oder wechselst das Handy, ist er weg. Nutze deshalb in den Einstellungen "Fortschritt sichern" (lädt eine JSON-Datei herunter) und bei Bedarf "Fortschritt wiederherstellen".

## Lokal testen

```
python -m http.server 8765
```

Dann `http://localhost:8765` öffnen. Der Service Worker läuft nur über http(s), nicht per Doppelklick auf die Datei; die App selbst funktioniert auch so.

Tests: `node tests/check.js`

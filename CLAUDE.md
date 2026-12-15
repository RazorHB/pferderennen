# Hinweise für Claude

- Antworte Basti auf Deutsch. Er spielt meist auf einem Android-Handy.
- Bestehende Funktionen, Daten und Fortschritte dürfen nicht verloren gehen. Der Spielstand liegt in localStorage unter `pferderennen1`. Felder in `S` nie umbenennen oder löschen, nur ergänzen.
- Münzen sind virtuell. Kein Echtgeld und keine kostenpflichtigen Zufallsbelohnungen.
- Aufbau: `index.html` lädt die Dateien in `css/` und `js/` in Nummernreihenfolge. `js/00-spiel-kern.js` ist das ursprüngliche Spiel. Die weiteren Dateien sind Ebenen, die Funktionen des Kerns erweitern oder ersetzen (z. B. `paint`, `race`, `svgH`, `mk3`). Die Reihenfolge ist wichtig.
- 3D läuft mit three.js r128 aus `vendor/three.min.js` (nicht vom CDN). Ohne WebGL fällt das Rennen nach 6 Sekunden auf 2D zurück.
- Neue Funktionen am besten als neue nummerierte Datei in `js/` anlegen und in `index.html` eintragen. Bei Änderungen an gecachten Dateien den Cache-Namen in `sw.js` hochzählen.
- Testen: lokal mit `python3 -m http.server` öffnen, Menü, Rennen, Stall, Shop und Boxen anklicken und auf Fehler in der Konsole achten.

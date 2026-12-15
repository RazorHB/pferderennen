# Pferderennen

Ein Browserspiel mit Pferderennen, Stall, Shop, Boxen und Begleitern. Alles läuft im Browser, ohne Server und ohne Konto. Münzen sind reines Spielgeld.

## Spielen

- Online über GitHub Pages (sobald eingeschaltet): `https://razorhb.github.io/pferderennen/`
- Auf dem Handy die Seite in Chrome öffnen und „Zum Startbildschirm hinzufügen“ wählen. Dann startet das Spiel wie eine App.
- Lokal: `python3 -m http.server` im Ordner starten und `http://localhost:8000` öffnen.

## Spielstand umziehen

Der Spielstand liegt im Browser (localStorage, Schlüssel `pferderennen1`). In der alten Version im Zahnrad-Menü „Spielstand exportieren“ wählen, den Code kopieren und hier im Zahnrad-Menü unter „Spielstand importieren“ einfügen. Vor dem Import wird der bisherige Stand unter `pferderennen1-sicherung` gesichert.

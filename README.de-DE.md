<!-- readme-languages:start -->
[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [Français](README.fr-FR.md) · **Deutsch** · [हिन्दी](README.hi-IN.md) · [日本語](README.ja-JP.md) · [한국어](README.ko-KR.md) · [Português (Brasil)](README.pt-BR.md) · [Română](README.ro.md) · [Español](README.es-ES.md) · [Українська](README.uk.md)
<!-- readme-languages:end -->

# Zandaulion

Eine spielerische Werkstatt für neugierige Ideen: Apps, Spiele und kleine Werkzeuge zum Entdecken.

**[Visit zandaulion.com](https://zandaulion.com/)** · [Rumänische Sammlung](https://zandaulion.com/ro/index.html)

Dieses Repository enthält die Zandaulion-Website: eine durchsuchbare Sammlung von 29 Projekten, einzelne Projektseiten und einen interaktiven Sankey-Diagrammeditor. Die Homepage und jede Projektseite sind in 12 Sprachen verfügbar. Die Site ist statisch HTML, CSS und Vanilla JavaScript und wird auf GitHub Pages gehostet.

## README-Übersetzungen

Diese README-Datei ist in denselben 12 Sprachen verfügbar wie die Website. Verwenden Sie die Sprachlinks oben, um die Version zu wechseln. Englisch lebt in `README.md`; übersetzte Versionen verwenden Dateinamen wie `README.ro.md` und `README.ar.md`.

Bearbeiten Sie die englische README-Datei und die entsprechenden Kataloge in `locales/readme/` und führen Sie dann `python scripts/build_readmes.py` aus, um die übersetzten Dateien neu zu generieren. Verwenden Sie `python scripts/build_readmes.py --check`, um veraltete Dateien oder fehlende Übersetzungen zu erkennen. Das optionale Flag `--fetch` bereitet fehlende Übersetzungsentwürfe über denselben Google-Übersetzungsdienst vor, der für Projekttext verwendet wird. Befehle, Pfade, Codebeispiele und Linkziele bleiben erhalten.

## Inhalt

- Eine Sammlung mit Kategoriefiltern, akzentunabhängiger Suche und Zufallserkennung.
- Projektbeschreibungen, Start- und Quelllinks, Screenshot-Galerien und verwandte Projekte.
- Über die Tastatur zugängliche Bildergalerien mit Bildunterschriften, vorherigen/nächsten Steuerelementen und Touch-Gesten.
- Ein Sankey-Editor mit Knoten-/Linkbearbeitung, Bildexport und JSON-Import/Export.
- Sprachauswahl, gespeicherte Einstellungen, Browser-Spracherkennung und arabisches Rechts-nach-Links-Layout.
- Vorhandene englische Datenschutzhinweise unter den bereits bei Google Play registrierten URLs.

### Projektsammlung

| Projekt | Website-Seite |
| --- | --- |
| Admitere Liceu Kit | [admitere.html](admitere.html) |
| Android Store Screenshot Kit | [screenshotkit.html](screenshotkit.html) |
| Bank DWH Studio | [bankdwhstudio.html](bankdwhstudio.html) |
| BP Digitizer – Android und PWA | [bpdigitizer.html](bpdigitizer.html) |
| Casierul clasei | [casierul.html](casierul.html) |
| Faceslice | [faceslice.html](faceslice.html) |
| Gravity Garden | [gravitygarden.html](gravitygarden.html) |
| GravityTDG | [gravitytdg.html](gravitytdg.html) |
| Gravity Warp | [gravitywarp.html](gravitywarp.html) |
| Hearth OCR | [hearth.html](hearth.html) |
| Home Monitor | [homemonitor.html](homemonitor.html) |
| Intârzieri Tren | [intarzieri.html](intarzieri.html) |
| Kerfspan, früher Kerfloom | [kerfloom.html](kerfloom.html) |
| Magpie | [magpie.html](magpie.html) |
| Mișcare | [miscare.html](miscare.html) |
| OLX Deal Finder | [olxdeals.html](olxdeals.html) |
| Open Banking Hub | [openbankinghub.html](openbankinghub.html) |
| Pocket Omaha | [omaha.html](omaha.html) |
| OrbitPuzzles | [orbitpuzzles.html](orbitpuzzles.html) |
| Pale Blue Dot | [palebluedot.html](palebluedot.html) |
| Pândar | [pandar.html](pandar.html) |
| Bitey, früher Plate | [plate.html](plate.html) |
| PWA Invite Console | [pwainvite.html](pwainvite.html) |
| pwa-kit | [pwakit.html](pwakit.html) |
| reMarkable Wall Dashboard | [remarkablewall.html](remarkablewall.html) |
| Sankey Diagrammeditor | [sankey.html](sankey.html) |
| Spendosaurus | [spendosaurus.html](spendosaurus.html) |
| Thermostat Monitor | [thermostat.html](thermostat.html) |
| Threadmark | [threadmark.html](threadmark.html) |

Die App-Repositorys sind von dieser Website getrennt. Die umbenannten Repositorys sind [zandaulion.com](https://github.com/zandaulion/zandaulion.com), [bitey](https://github.com/zandaulion/bitey) und [kerfspan](https://github.com/zandaulion/kerfspan).

Die Bank DWH Studio-Quelle und die synthetische Lagervorrichtung leben in [semantic-layer-poc](https://github.com/zandaulion/semantic-layer-poc).

Bitey behält die etablierte Seite `plate.html` bei. BP Digitizer hat eine Seite für beide Plattformen; `wbpdigitizer.html` bleibt eine Kompatibilitätsweiterleitung zu `bpdigitizer.html#web-version`.

## Lokale Vorschau

Führe diese Befehle im Stammverzeichnis des Repositorys aus. Seitengenerierung und Prüfungen verwenden nur die Python-Standardbibliothek. Für die Sprachtests wird Node.js mit dem integrierten Test-Runner benötigt. Browsertests verwenden die in der Anleitung zur Barrierefreiheit beschriebenen Entwicklungsabhängigkeiten. Ein Frontend-Bundler ist nicht erforderlich.

```sh
python scripts/build_locales.py
python -m http.server 8765 --bind 127.0.0.1
```

Öffnen Sie [die lokale Homepage](http://127.0.0.1:8765/index.html) oder verwenden Sie [explizites Englisch](http://127.0.0.1:8765/index.html?lang=en-US) oder [Rumänisch](http://127.0.0.1:8765/ro/index.html), um die automatische Sprachauswahl zu umgehen.

Der generierte HTML ist auch für das direkte Durchsuchen von Dateien konzipiert. Öffnen Sie `index.html`, keinen Sprachordner. Die Navigation verwendet explizite Dateinamen, um Verzeichnislisten zu vermeiden. Sprachskripte sind gewöhnliche Skripte und keine ES-Module. Die lokale HTTP-Vorschau ist die empfohlene Methode zur Überprüfung von Änderungen.

## Sprachen und Navigation

| Sprache | Gebietsschema | Homepage |
| --- | --- | --- |
| Englisch | `en-US` | `/index.html?lang=en-US` |
| Arabisch | `ar` | `/ar/index.html` |
| Chinesisch, vereinfacht | `zh-CN` | `/zh-cn/index.html` |
| Französisch | `fr-FR` | `/fr/index.html` |
| Deutsch | `de-DE` | `/de/index.html` |
| Hindi | `hi-IN` | `/hi/index.html` |
| Japanisch | `ja-JP` | `/ja/index.html` |
| Koreanisch | `ko-KR` | `/ko/index.html` |
| Portugiesisch, Brasilien | `pt-BR` | `/pt-br/index.html` |
| Rumänisch | `ro` | `/ro/index.html` |
| Spanisch | `es-ES` | `/es/index.html` |
| Ukrainisch | `uk` | `/uk/index.html` |

Übersetzte Projektseiten behalten denselben Dateinamen unter dem Sprachpräfix, z. B. `/fr/kerfloom.html` oder `/ja/plate.html`. Bei der Sprachumschaltung bleiben das aktuelle Projekt und der Abschnittsanker erhalten. Links zu Sammlungen und verwandten Projekten bleiben in der ausgewählten Sprache. Jede Homepage und Projektseite verfügt über eine Sprachdeklaration, eine kanonische URL und wechselseitige `hreflang`-Links.

Ein expliziter Sprachpfad, wie z. B. `/ro/`, hat immer Vorrang. Nur auf der Haupteintragsseite (`/` oder `/index.html`) folgt die Auswahl dieser Reihenfolge:

1. Eine unterstützte explizite `?lang=`-Auswahl.
2. Eine gespeicherte Spracheinstellung.
3. Die erste unterstützte Browsereinstellung von `navigator.languages`.
4. Englisch, wenn keine unterstützte Sprache übereinstimmt.

Regionale Varianten entsprechen ihrer Basissprache: `fr-CA` wählt beispielsweise Französisch aus. Englische Links enthalten `?lang=en-US`, sodass eine explizite Auswahl auch dann funktioniert, wenn der Browserspeicher nicht verfügbar ist. Einstiegsseitenumleitungen behalten Abschnittsanker und andere Abfrageparameter bei. Projekt- und Datenschutz-URLs werden niemals basierend auf der Browsersprache umgeleitet.

Homepage-Sprachlinks sind im HTML vorhanden und funktionieren auch ohne JavaScript. Projektkopfzeilen, ihre Sprachauswahl, Galeriesteuerelemente und der Sankey-Editor verwenden JavaScript. Projektlinks zu lokalen Dateien enthalten die ausgewählte Sprache in der URL, da Browser möglicherweise den Speicher für jede Datei isolieren.

## Seiten bearbeiten und erzeugen

| Was zu ändern ist | Quelle zum Bearbeiten |
| --- | --- |
| Barrierefreiheit und Browsertests | [Anleitung zur Barrierefreiheit](scripts/ACCESSIBILITY.md) |
| Suche, Teilen und Fehlerseiten | [Anleitung zu Auffindbarkeit und Teilen](scripts/DISCOVERY.md) |
| Quelldateien und Varianten responsiver Bilder | [Anleitung zur Bildaufbereitung](scripts/IMAGES.md) |
| Homepage-Layout | `templates/home.html` |
| Homepagetext in jeder Sprache | `locales/<locale>.json` |
| Englischer Projektinhalt und Layout | Root-Projekt HTML-Dateien, z. B. `kerfloom.html` |
| Übersetzte Projektinhalte | `locales/projects/<locale>/<project>.json` |
| Galerie-Steuerelemente und Editor-Meldungen | `locales/projects/<locale>/common.json` |
| Wiederverwendbare Übersetzungskorrekturen | `locales/projects/overrides.json` |
| Unterstützte Gebietsschemata und URL-Präfixe | `scripts/site_locales.py` |
| Projektabdeckung und Übersetzungserstellung | `scripts/project_locales.py` |
| Gemeinsame Präsentation | `workshop.css` und `project.css` |
| Sammlung, Projekt und Sprachverhalten | `workshop.js`, `project.js` und `language.js` |
| Verhalten des Sankey-Editors | `sankey.js` |

Nachdem Sie Quellinhalte oder Kataloge bearbeitet haben, generieren Sie die Site neu:

```sh
python scripts/build_locales.py
```

Der Generator erzeugt 12 Startseiten, 319 übersetzte Projektseiten und `language-data.js`. Er pflegt außerdem die kanonischen und alternativsprachigen Links auf den 29 englischen Projektseiten. Nehmen Sie die generierten Dateien zusammen mit ihren Quellen in den Commit auf; GitHub Pages liefert sie direkt aus, ohne den Python-Generator auszuführen.

Bearbeiten Sie generierte Homepages, übersetzte HTML oder `language-data.js` nicht direkt: Durch die Neugenerierung werden diese Änderungen ersetzt. Homepage-Kataloge müssen übereinstimmende, nicht leere Schlüssel haben. Projektkataloge verwenden Quelltext als Schlüssel, daher erfordern Änderungen an der englischen Kopie entsprechende Übersetzungsaktualisierungen. Fehlende Übersetzungen schlagen beim Build fehl.

### Übersetzungen pflegen

Projektübersetzungsentwürfe wurden mit dem Übersetzungsdienst von Google erstellt, anschließend wurden gemeinsame Formulierungen, Galeriesteuerungen, Produktnamen und ausgewählte technische Ausdrücke verfeinert. Frühere rumänische Übersetzungen wurden beibehalten. Die Überprüfung durch einen Muttersprachler ist immer noch nützlich, insbesondere für die Fachterminologie. App-Namen, Screenshots und technische Kennungen behalten ihre ursprüngliche Form.

Das optionale Autorenskript kann fehlende Übersetzungen für ein Gebietsschema vorbereiten:

```sh
python scripts/translate_projects.py --fetch --language ro
```

Lassen Sie `--language ro` weg, um alle übersetzten Gebietsschemas zu verarbeiten. Das Flag `--fetch` ermöglicht das Senden fehlender öffentlicher Projekttexte an den Übersetzungsdienst von Google. Vorhandene Kataloge werden wiederverwendet, Produktnamen werden geschützt und `overrides.json`-Korrekturen werden angewendet. Ohne `--fetch` meldet das Skript fehlende Zeichenfolgen und aktualisiert Kataloge nur dort, wo alle erforderlichen Übersetzungen bereits verfügbar sind. Es handelt sich nicht um eine schreibgeschützte Prüfung.

Einige gemeinsame Ausdrücke kommen auch in projektbezogenen Katalogen vor. Fügen Sie konsistente Formulierungskorrekturen in `overrides.json` ein und führen Sie das Vorbereitungsskript aus, um sie projektübergreifend anzuwenden. Erstellen Sie dann HTML neu. Überprüfen Sie die erstellten Übersetzungen vor der Veröffentlichung. Der Ordner `.translation-cache/` wird von Git ignoriert. Normale Builds und die bereitgestellte Website rufen niemals einen Übersetzungsdienst auf.

## Prüfungen vor der Veröffentlichung

Der Workflow [Site checks](.github/workflows/site-checks.yml) läuft bei jedem Push und Pull Request und lässt sich auch manuell starten. Er prüft generierte Seiten und README-Übersetzungen, Links und ausgelieferte Datenschutzhinweise und führt die Sprachtests aus. Die Bereitstellung über GitHub Pages bleibt ein separater Workflow.

Führen Sie bei laufendem lokalen Vorschauserver diese Befehle in einem anderen Terminal aus:

```sh
python scripts/build_locales.py --check
python scripts/build_readmes.py --check
python scripts/build_images.py --check
python -m unittest discover -s scripts -p 'test_*.py'
python scripts/check_site.py --url http://127.0.0.1:8765
node --test scripts/test_language.cjs
```

- Die Build-Prüfung erkennt veraltete generierte Ausgaben und fehlende Übersetzungen.
- Die Website-Prüfung umfasst alle 379 HTML-Seiten: 12 Startseiten, 348 Projektseiten, zehn Datenschutzhinweise, sieben Seiten mit Nutzungsbedingungen, eine Kompatibilitätsweiterleitung und die 404-Seite. Es überprüft lokale Links, Assets, doppelte IDs außerhalb des beibehaltenen Datenschutz-Markups, Metadaten der Projektsprache, wechselseitige SEO-Links und die arabische Richtung. Mit `--url` werden auch HTTP-Antworten überprüft und zugestellte Datenschutzhinweise mit ihren Quelldateien verglichen.
- Die Sprachtests umfassen Präferenzpriorität, regionale Übereinstimmung, blockierten Speicher, Datei- und Unterverzeichnisstämme, Umleitungsverhalten und Abschnittserhaltung.

Führen Sie für Offline-Linkprüfungen `python scripts/check_site.py` ohne `--url` aus. Überprüfen Sie auch die betroffenen Seiten im Browser: mobiles Layout, arabische Ausrichtung, Sprachumschaltung, Tastatursteuerung in der Galerie und Interaktionen mit dem Editor.

## Veröffentlichung

Die Live-Site ist [zandaulion.com](https://zandaulion.com/), veröffentlicht von `main` bis GitHub Pages. `CNAME` behält die benutzerdefinierte Domänenkonfiguration bei.

Nachdem Sie die Site generiert und überprüft haben, übernehmen Sie die Quelle und die generierten Änderungen und pushen `main`. Warten Sie, bis der Workflow für die Erstellung und Bereitstellung von **pages build and deployment** abgeschlossen ist, und überprüfen Sie dann die geänderten URLs in der Live-Domäne. Behalten Sie die vorhandenen Projekt- und Datenschutzrouten beim Umbenennen von Apps oder deren Repositorys bei.

Die Site verwendet statische Assets und gewöhnliche Skripte. Schriftarten werden von Google Fonts geladen, und der Sankey-Editor lädt Apache ECharts von jsDelivr. Zur Laufzeit ist kein Übersetzungsdienst erforderlich.

## Stabile Datenschutz-URLs

Diese URLs sind bereits bei Google Play registriert. **Sie dürfen sie im Rahmen der Website-Lokalisierung nicht umbenennen, verschieben oder entfernen oder ihre Inhalte neu schreiben.**

- `/bitey-privacy.html`
- `/bpdigitizer-privacy.html`
- `/gravitygarden-privacy.html`
- `/gravitytdg-privacy.html`
- `/gravitywarp-privacy.html`
- `/orbitpuzzles-privacy.html`
- `/palebluedot-privacy.html`
- `/plate-privacy.html`

Die Mitteilungen bleiben in englischer Sprache und behalten ihre ursprüngliche Präsentation und die gemeinsamen `index.css`/`main.js`-Assets bei. Änderungen an gemeinsam genutzten Assets sollten diese Seiten berücksichtigen. `scripts/check_site.py` überwacht die Pfade und kann den bereitgestellten Inhalt überprüfen.

## Repository-Struktur

```text
/
├── index.html                  # Generierte englische Homepage
├── <project>.html              # Englische Projektquellen
├── *-privacy.html              # Datenschutzhinweise in englischer Sprache beibehalten
├── wbpdigitizer.html           # Kompatibilitätsweiterleitung
├── templates/home.html         # Geteilte Homepage-Vorlage
├── README.*.md                 # Übersetzte README-Dateien
├── locales/                    # Website- und README-Übersetzungskataloge
├── ar/, de/, ro/, ...           # Generierte Sprachhomepages und Projektseiten
├── scripts/                    # Erstellung, Übersetzungsvorbereitung, Kontrollen, Tests
├── language-data.js            # Generierte Navigations- und UI-Wörterbücher
├── language.js                 # Sprachauswahl und Navigation
├── workshop.css / workshop.js  # Werkstattpräsentation und Sammelverhalten
├── project.css / project.js    # Projektpräsentation, Kopf-/Fußzeile, Galerien
├── sankey.js                   # Interaktiver Diagrammeditor
├── sample_sankey.json          # Beispieldiagrammdaten
├── index.css / main.js         # Ursprüngliche freigegebene Assets, die für Datenschutzseiten aufbewahrt werden
├── assets/                     # Markenartwork, Projektgrafiken, Screenshots
├── CNAME                       # Benutzerdefinierte GitHub Pages-Domäne
└── LICENSE
```

## Lizenz und Markenmaterialien

Der Quellcode ist unter der Lizenz **GNU General Public License v3.0 (GPL-3.0)** lizenziert. Siehe [LICENSE](LICENSE).

**Ausnahme für Marken und Markenmaterialien:** Der Name „Zandaulion“, die Markenidentität und alle Logobilddateien unter `assets/brand/` fallen **nicht** unter die GPL-Lizenz. Alle Rechte an diesen Marken und visuellen Markenmaterialien bleiben vorbehalten. Ohne Genehmigung dürfen sie weder in abgeleiteten Werken noch zur Kennzeichnung eigener Projekte verwendet werden.

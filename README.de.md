# paper-ink-ui

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | Deutsch | [Português (Brasil)](README.pt-BR.md)

Fünf Vorlagen für Webseiten und ein Design-Skill, den du einem KI-Assistenten geben kannst.

Das Projekt bündelt gemeinsame Ideen aus Google Material 3, Apples Human Interface Guidelines, Microsoft Fluent 2, IBM Carbon und Ant Design, in eigenen Worten neu formuliert. Der Stil heißt „Papier und Tinte“ (纸墨): warmer Papierhintergrund, Überschriften mit Serifen und feine Linien, jeweils in Hell und Dunkel.

> Die Demoseiten und `SKILL.md` gibt es derzeit nur auf Chinesisch. Auch die Schriftgrößen sind auf chinesischen Text abgestimmt.

## Ansehen

Lade das Repository herunter und öffne `index.html` per Doppelklick. Es muss nichts installiert werden. Auch auf GitHub Pages läuft es direkt.

## Die fünf Vorlagen

| Datei | Wozu jemand die Seite öffnet | Wichtigstes Vorbild |
|---|---|---|
| `templates/a-today.html` | Erfahren, was jetzt zu tun ist | Apple |
| `templates/b-split.html` | Aus vielen Einträgen einen auswählen und genau lesen | Google |
| `templates/c-desk.html` | Über längere Zeit aktiv arbeiten | Microsoft |
| `templates/d-report.html` | Eine Reihe von Zahlen verstehen | IBM |
| `templates/e-ledger.html` | Viele Datensätze suchen, prüfen und bearbeiten | Ant Design |

## Verwendung

- **Wenn du die Seite selbst baust:** Binde `paper.css` ein, kopiere den Inhalt von `<main>` aus der passenden Vorlage und setze deine echten Daten ein. Um das Aussehen zu ändern, passe nur die Variablen in `:root` an.
- **Wenn du mit einem KI-Assistenten arbeitest:** Verwende den ganzen Ordner als Skill, oder lass ihn zuerst `SKILL.md` lesen und sage dann: „Nimm Vorlage A für die Startseite.“

## Was die fünf Richtlinien verbindet

1. Pro Bereich nur eine Hauptaktion.
2. Durch Abstände gruppieren und weniger Rahmen verwenden.
3. Akzentfarben sparsam einsetzen und Bedeutung nie allein über Farbe vermitteln.
4. Alle Größen aus einer gemeinsamen Skala wählen.
5. Texte kurz und konkret halten und bei Fehlern sagen, was zu tun ist.

Wo sich die Richtlinien unterscheiden, richtet sich das Projekt nach der Lesbarkeit chinesischer Texte und langen Arbeitssitzungen: 15 px für die Oberfläche, 17 px für lange Texte, Abstände ab 4 px und Klickflächen von 44 px (48 px auf Touchscreens).

## Quellen und Hinweise

Die Originale findest du auf den offiziellen Websites:

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

Dieses Repository enthält keine Originaltexte, Bilder, Schriften, Symbole oder Logos dieser fünf Richtlinien. Alle Namen und Marken gehören ihren jeweiligen Eigentümern. Das Projekt steht in keiner Verbindung zu ihnen und wird nicht von ihnen unterstützt.

## Lizenz

[MIT](LICENSE)

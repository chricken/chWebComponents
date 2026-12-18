# Overview
Eine Sammlung an Komponenten, die in verschiedenen Apps benutzt werden können.

Diese Sammlung verwendet Web Components (customElements).



# Self Care

Speichere alle Erkenntnisse, Entscheidungen dynamisch in AGENTS.md. Pflege die selst.

Speichere Änderungen und Löschungen in LOG.md

Speichere offene Punkte in TODO.md. Pflege diese Datei selbst.

# Tech

In allen Komponenten wird VanillaJS verwendet.

Alle Komponenten basieren auf der folgenden grundlegenden Struktur:

Nimm die Webcomponent in components/dummy als Vorbild.
Verwende Named Arguments.

Parameter an die Komponente sollen immer über die init-Methode übergeben werden.

Die update()-Methode soll in der Lage sein, die Komponente zu aktualisieren. Um zum Beispiel neue Daten anzuzeigen.

## Komponenten
Die gewünschten Komponenten sollen folgende Dinge umfassen.

Wenn sinnvoll, sollen sie Komponenten gegenseitig nutzen.
Für einen Custom-Alert kann es z.B. sinnvoll sein, eine Modal-Komponente zu referenzieren.

### Modal
Ein Modal-Fenster, das beliebigen Inhalt enthält.
Das Modal brauch einen Schließen-Button oben links.
Ein Hintergrund, der den Rest der Seite unklickbar macht, abdunkelt und blurt.
Klick auf den Hintergrund schließt das Modal.
Ein custom Event soll ausgelöst werden, wenn das Modal geschlossen wird.
Ein Schatten.
An das Modal sollen optional folgende Parameter an init() übergeben werden:
- title
- content
- Opacity des Hintergrunds
- width
- height

### Alert
Eine einfache Anzeige mit einem Schließen-Button.
Init()-Parameter: 
- Inhalt
- Button-Text

### Confirm
Eine einfache Anzeige mit einem Okay- und einem Abbrechen-Button.
Okay und Abbrechen sollen jeweils eigene Events feuern.
Init()-Parameter: 
- Inhalt
- Button-Texte

### Prompt
Eine Eingabe per textarea mit Okay- und einem Abbrechen-Button.
Okay und Abbrechen sollen jeweils eigene Events feuern.
Init()-Parameter: 
- Inhalt
- Button-Texte
- Default-Text für textarea

### Select
Eine Auswahl: Die init-Methode soll ein Array mit mehrere Texten bekommen.
Diese werden als Buttons angezeigt. Klick auf einen Button feuert ein Event.
Abbrechen-Button feuert ein Event. 

### Input-Elemente
Hier ein paar Input-Elemente, die eingebunden werden können sollen:

#### ch-input
Eine Eingabe per p-Tag mit dem contenteditable Attribut.
Es soll folgende Parameter erhalten:
- isMultiline: Erlaubt Zeilenumbrüche in der Eingabe
- defaultcontent
- Eventhandler für einzelne Tastenanschläge
- Eventhandler für Enter-Taste
- Eventhandler für Focus Loss
- Soll button zum Leeren bekommen
- isPasswort (Wenn Passwort, dann soll es einen Button haben, um das Passwort sichtbar zu machen)

#### ch-range
Ein Schieberegler ähnlich wie <input type="range">. Aber mit einem eigenen Textfeld, um den aktuellen Wert darzustellen.
Der Text kann editiert werden und beide Eingaben beeinflussen sich gegenseitig.
Es soll kein range sein, sondern ein flexibleres System: Ein Div-Container als Anfasser, der in einem Div-Container als Schiene bewegt werden kann.
Als Parameter kann ein einzelner Wert übergeben werden, dann gibt es einen Regler.
Es kann auch ein Array an Werten übergeben werden. Dann sollen mehrere Anfasser erscheinen und auch mehrere Textfelder
Parameter:
- Breite des Range
- Höhe der "Schiene"
- Größe des Anfassers
- Werte als Number oder Array of numbers

Events:
- Alle events geben immer alle Werte aus
- input-Event
- mouseup-event

#### ch-color
Farbauswahl mit folgenden Eingaben:
Eine Farbige Fläche mit der ausgewählten Farbe, 
Wird die Fläche angeklickt, dann erscheint ein Float-Fenster (beweglich) mit folgenden Eingaben:
sieben Regler: r, g, b, h, s, l, a
Drei Farbräder: 
- Eines steuert Farbwert (Winkel) und Sättigung (Abstand von der Mitte).
- Das zweite steuert Helligkeit und Blau-Wert 
- Das dritte steuert Rot und Grün

Jede Änderung einer Eingabe aktualisiert auch immer die Farbräder und die Regler.

---

# Umgesetzt (2025-01-17)

Alle 5 Komponenten wurden als Web Components (VanillaJS, Shadow DOM closed) implementiert:

| Komponente | Tag | Events | Ordner |
|---|---|---|---|
| Modal | `ch-modal` | `ch-modal-close` | `components/modal/` |
| Alert | `ch-alert` | `ch-alert-close` | `components/alert/` |
| Confirm | `ch-confirm` | `ch-confirm-ok`, `ch-confirm-cancel` | `components/confirm/` |
| Prompt | `ch-prompt` | `ch-prompt-ok` (detail.value), `ch-prompt-cancel` | `components/prompt/` |
| Select | `ch-select` | `ch-select-option` (detail.index/value), `ch-select-cancel` | `components/select/` |

**Entscheidungen:**
- Alle Komponenten folgen der dummy-Struktur (index.js + styles.css, Modal stellt das Template)
- Geschlossene Shadow Roots, Events mit `bubbles: true, composed: true` damit sie durch Shadow DOM durchdringen
- **Alert, Confirm, Prompt und Select erben von `Modal` (`extends Modal`)** — Modal wird als Basisklasse exportiert, die Unterklassen bauen ihre spezifischen Controls (Buttons, Textarea, Options) in den Modal-Content ein und rufen `super.init()` / `super.close()` auf
- `update()`-Methode bei allen Komponenten implementiert für nachträgliche Änderungen
- **Wichtig:** `dom.create()` nimmt Attribute über den Parameter `attr` (nicht `attributes`!) — sonst werden rel/href an `<link>` nicht gesetzt und CSS lädt nicht
# LOG.md

## Änderungen und Löschungen

### 2025-01-17
- **Erstellt:** `components/modal/` — Modal-Komponente (`ch-modal`) mit Schließen-Button, Backdrop, Custom Event `ch-modal-close`, init()-Parametern (title, content, backgroundOpacity, width, height)
- **Erstellt:** `components/alert/` — Alert-Komponente (`ch-alert`) mit Schließen-Button, init()-Parametern (content, buttonText), Event `ch-alert-close`
- **Erstellt:** `components/confirm/` — Confirm-Komponente (`ch-confirm`) mit OK/Abbrechen-Buttons, Events `ch-confirm-ok` und `ch-confirm-cancel`
- **Erstellt:** `components/prompt/` — Prompt-Komponente (`ch-prompt`) mit Textarea, OK/Abbrechen-Buttons, Events `ch-prompt-ok` (mit value) und `ch-prompt-cancel`
- **Erstellt:** `components/select/` — Select-Komponente (`ch-select`) mit dynamischen Options-Buttons, Events `ch-select-option` (mit index/value) und `ch-select-cancel`
- **Aktualisiert:** `index.html` — Test-Buttons für alle Komponenten hinzugefügt

### 2025-01-17 (Refactoring)
- **Geändert:** `Modal` ist jetzt `export class Modal` (Vererbung möglich)
- **Umgebaut:** `ch-alert`, `ch-confirm`, `ch-prompt`, `ch-select` erben jetzt von `Modal` (`extends Modal`) statt eigener Backdrop/Wrapper-Implementierung
- **Gelöscht:** `template.js` in alert/confirm/prompt/select (Modal-Template wird geerbt)
- **Neu:** Jede Unterklasse lädt zusätzlich eigene `styles.css` in den Shadow Root und baut ihre spezifischen Controls (Buttons, Textarea) in den Modal-Content ein

### 2025-01-17 (Bugfix CSS)
- **Behoben:** `dom.create()` erwartet den Parameter `attr`, die Templates übergaben aber `attributes` — dadurch wurden `rel`/`href` am `<link>` nie gesetzt und keine Styles geladen. Korrigiert in `modal/template.js` und `dummy/template.js` (beide link-Elemente)

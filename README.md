# Gartenmond

Gieß- und Pflegeplan für Garten und Zimmerpflanzen, für zwei Personen im gleichen Haushalt.
Läuft als Web-App auf GitHub Pages (auf Android als App installierbar), Daten liegen bei Supabase.

App: https://guerilla1821.github.io/gartenmond/

## Was die App kann

- **Gießen:** Für jeden Bereich steht, ob heute gegossen werden muss. Wer gegossen hat, hakt ab; das andere Handy sieht es sofort.
  - Draußen rechnet der Plan mit dem Wetter in Eschen (Open-Meteo): Verdunstung minus Regen seit dem letzten Gießen. Kündigt sich Regen an, darf es warten. Beete und Rasen haben von November bis März Winterruhe.
  - Drinnen gilt pro Pflanze ein Rhythmus, im Winter länger. Von März bis September schlägt die App vor, wann Dünger ins Gießwasser gehört.
- **Plan:** Rückschnitt, Düngen, Umtopfen usw. nach Jahreszeit und Mondkalender.
- **Zonen:** Bereiche im Garten und Räume in der Wohnung.
- **Katalog:** über 200 Garten- und Zimmerpflanzen.
- **Erinnerung:** Jeden Morgen gegen 7 Uhr eine Push-Nachricht aufs Handy, wenn etwas fällig ist.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | die App |
| `core.js` | Pflanzenkatalog und Gießlogik (App und täglicher Job nutzen dieselbe Datei) |
| `config.js` | Supabase-Adresse, öffentliche Schlüssel, Haushaltskonto |
| `sw.js` | Service Worker für Push-Nachrichten |
| `scripts/notify.mjs` | täglicher Job: Supabase wachhalten, Gießplan prüfen, Nachricht schicken |
| `.github/workflows/giessen.yml` | Zeitplan für den täglichen Job |
| `supabase-setup.sql` | Grundeinrichtung der Datenbank (einmalig, schon erledigt) |
| `supabase-update-giessplan.sql` | Update für Haushalt, Gießplan, Räume und Push |

## Einrichtung des Gießplans (einmalig)

### 1. Datenbank aktualisieren
Supabase → **SQL Editor** → Inhalt von `supabase-update-giessplan.sql` einfügen → **Run**.
Die Warnung zu „destructive operations“ betrifft nur das Ersetzen von Zugriffsregeln. Es werden keine Daten gelöscht.

### 2. Haushaltskonto anlegen
Supabase → **Authentication → Users → Add user → Create new user**
- E-Mail: `fbatliner+garten@hotmail.com` (muss mit `household` in `config.js` übereinstimmen)
- Passwort: ein gemeinsames Haushalts-Passwort, mindestens 10 Zeichen
- **Auto Confirm User** anhaken

Es wird keine Mail verschickt. Die Adresse ist nur der Benutzername.

Empfohlen: **Authentication → Sign In / Providers → „Allow new users to sign up“ ausschalten**, damit niemand sonst Konten anlegen kann.

### 3. Schlüssel für den täglichen Job hinterlegen
GitHub → Repository **gartenmond** → **Settings → Secrets and variables → Actions → New repository secret**

| Name | Wert |
|---|---|
| `SUPABASE_SECRET_KEY` | Supabase → **Project Settings → API Keys** → Secret key (`sb_secret_…`) |
| `VAPID_PRIVATE_KEY` | privater Push-Schlüssel (steht im Chat mit Claude, gehört nur hierhin) |

Der Secret key darf nie in `config.js` oder sonst in eine Datei im Repository.

### 4. Job testen
GitHub → **Actions → Gieß-Erinnerung → Run workflow** (mit „Testnachricht“ angehakt).
Im Protokoll steht für jeden Bereich, ob er fällig ist, und an wie viele Handys die Nachricht ging.

### 5. Auf jedem Handy
1. `https://guerilla1821.github.io/gartenmond/` in Chrome öffnen.
2. Haushalts-Passwort eingeben, eigenen Namen wählen oder anlegen.
3. **Haushalt → Gieß-Erinnerung → Einschalten**, Benachrichtigungen erlauben.
4. **Haushalt → App installieren** (oder Chrome-Menü → „App installieren“).

## Wachhalten
Kostenlose Supabase-Projekte werden nach etwa 7 Tagen ohne Zugriff pausiert. Der tägliche Job fragt die Datenbank jeden Morgen ab und verhindert das, auch ohne hinterlegte Schlüssel.
GitHub schaltet Zeitpläne nach 60 Tagen ohne Änderung im Repository ab. Der Job legt deshalb alle 45 Tage einen leeren Commit an.

Falls das Projekt trotzdem pausiert: Supabase-Dashboard öffnen → **Restore project**. Die Daten bleiben erhalten.

## Änderungen
Nach jeder Änderung auf GitHub ist die neue Version nach ein bis zwei Minuten online. Auf dem Handy die App einmal schließen und neu öffnen.

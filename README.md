# Kiddo Skin & Food Tracker

A mobile-first web app for logging food intake, daily routines, and eczema flare spots & intensity, with local-first storage (`localStorage`) and two-way sync to a Google Sheet as the source of truth.

## Features
- **Quick Mobile Logging:** Log foods (with auto-detected allergen tags), flare intensity (0–4) using an interactive front/back body map, itch score (0–10), symptoms, relief used, sleep, and environmental triggers.
- **Timeline & Search:** Day-grouped feed with filter chips (`All`, `Food`, `Flares`, `Routine`, `Unsynced`), quick editing, and CSV export/import.
- **Trends & Insights:** Daily max flare chart, most-affected body spots, configurable lag-window correlation (`24h` / `48h` / `72h`), and a one-tap summary for your pediatrician or allergist.
- **Local-First + Google Sheets Sync:** Every entry saves locally first. Connect a Google Apps Script Web App URL in the **Sync** tab to push and pull rows with your spreadsheet.

## Setup Google Sheets Sync
1. Create a new Google Sheet.
2. Open **Extensions → Apps Script**.
3. Paste the contents of [`Code.gs`](./Code.gs) and save.
4. Click **Deploy → New deployment → Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Copy the `/exec` URL and paste it into the **Sync** tab inside the app on each device. *(Do not commit your personal `/exec` URL to this repo.)*

## Add to Phone Home Screen
- **iPhone (Safari):** Tap **Share → Add to Home Screen**
- **Android (Chrome):** Tap **Menu (⋮) → Install app / Add to Home screen**

> Note: Trend correlations are pattern hints only, not medical diagnoses. Always consult your pediatrician or allergist before starting long-term elimination diets.

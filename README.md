# TPDB Curated Studios — HentaiPark Plugin

A third-party HentaiPark (`apiVersion: 2`) site plugin backed by **ThePornDB (TPDB)** REST API, strictly filtered to:

- **Brazzers** (full network & all 43 sub-sites)
- **Reality Kings** (full network & all 57 sub-sites)
- **TeamSkeet** (full network & all 175 sub-sites)

Browse latest releases with 16:9 thumbnails, search titles/performers/tags without seeing unwanted studios, save favorites/history, and jump straight to the original studio page in Safari (no video playback or downloads).

## Features

- **4 Feed Tabs:** `All 3 Latest` (merged newest releases across all 3 studios), `Brazzers`, `Reality Kings`, and `TeamSkeet`
- **Sort & Sub-site Filters:** Sort by Latest Released, Newly Added, Longest, or Oldest, and optionally drill down into any individual sub-site
- **Curated Search:** Search across all 3 studios or scope to one studio; tap any performer, tag, or sub-site on a scene detail page to run a scoped search
- **1-Tap Original Site Redirect (iPhone & cross-platform):** Tapping `Open on <Studio> ↗` on the scene detail page opens the original studio URL directly in Safari on iOS (and `detail.url` works natively on Android/Web)
- **Private Local Auth:** Your TPDB API token is entered directly in the HentaiPark app and stored only on your device — never inside the repository

## Install on iPhone (Official HentaiPark IPA — No Modified IPA Needed)

1. **Install the official iOS `.ipa`** from [twobirdsfly/Hentai-Park Releases](https://github.com/twobirdsfly/Hentai-Park/releases/latest) onto your iPhone (via AltStore, SideStore, Sideloadly, TrollStore, etc.).
2. **Host this folder on GitHub (free, ~2 minutes):**
   - Create a new GitHub repository (public, since HentaiPark fetches `index.json` over plain HTTPS — your API token is **not** stored in the repo).
   - Push `index.json` and `tpdb_curated.js` to the `main` branch.
   - Copy your raw HTTPS URL:
     ```
     https://raw.githubusercontent.com/<your-github-username>/<repo-name>/main/index.json
     ```
3. **Add the plugin in HentaiPark on iPhone:**
   - Open HentaiPark → **Sites** → **Add site** (`添加站点`).
   - Paste the `https://raw.githubusercontent.com/.../main/index.json` URL → tap **Preview** → select **TPDB Curated Studios** → tap **Install**.
4. **Sign in with your TPDB API token (one time):**
   - Open **TPDB Curated Studios** from Discover → tap **Sign in** (or open the site's gear icon → **Sign in to TPDB**).
   - Paste your API token from `https://theporndb.net/user/api-tokens`. The plugin verifies your token against `api.theporndb.net/auth/user` and stores it locally on your iPhone.

## Updating / Adding More Studios Later

1. Edit `STUDIOS` and `ALLOWED_PARENT_IDS` in `tpdb_curated.js` and bump `version` (e.g. `0.1.0` → `0.1.1`).
2. Rebuild `index.json` (updates SHA-256 checksum automatically):
   ```powershell
   node tools/build-index.mjs
   ```
3. Verify offline or live against HentaiPark's Node runtime:
   ```powershell
   node tools/verify.mjs
   # Or with live API checks:
   $env:TPDB_TOKEN = "<your-token>"; node tools/verify.mjs --live
   ```
4. Commit & push to GitHub, then tap **Check updates** in HentaiPark.

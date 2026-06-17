# SPC — Pharmaceutical Lifecycle Management website

A fast, self-contained, **multilingual** marketing site for a pharma drug-lifecycle
outsourcing company. Built with plain HTML, CSS and vanilla JavaScript — **no build
step, no dependencies**. Open `index.html` in a browser and it works.

> **SPC** is a working project name. Replace the brand wherever you see it
> (the logo in `index.html`, the `brand` strings in each locale, and `footer.note`).

---

## What's here

```
spc-website/
├── index.html          # Page structure + Slovak baseline text (data-i18n keys)
├── css/
│   └── styles.css       # All styling + design tokens (CSS variables) + responsive
├── js/
│   ├── i18n.js          # Localization engine + language switcher
│   └── main.js          # Nav, scroll reveal, contact-form handling
├── locales/
│   ├── sk.js            # 🇸🇰 Slovak — the primary market (default language)
│   └── en.js            # 🇬🇧 English — international / reference language
└── README.md
```

## Running it

- **Just open it:** double-click `index.html`. Locales are loaded as plain
  `<script>` files (assigned to `window.SPC_LOCALES`), so it works straight from
  the `file://` protocol — no server needed.
- **Or serve it** (nicer for sharing / correct caching):
  ```bash
  cd spc-website
  python3 -m http.server 8080
  # → http://localhost:8080
  ```

## Localization — how it works

- Every translatable element carries a `data-i18n="dot.path"` attribute.
- The text in `index.html` is the **Slovak baseline**, so the page is correct and
  SEO-friendly even before JavaScript runs (progressive enhancement).
- On load, `i18n.js` picks the language from: saved choice → browser language →
  default (`sk`), then swaps every `data-i18n` element.
- Translate an **attribute** (e.g. an input placeholder, meta description) with
  `data-i18n-attr="placeholder"` alongside `data-i18n`.
- Language choice is remembered in `localStorage`.

## Adding a new market / language (the important part)

A locale file carries **both** the UI translation **and** the country-specific data,
so a new market is one file:

1. **Copy** `locales/sk.js` → `locales/cs.js` (Czech), `hu.js` (Hungarian), etc.
2. **Change `meta`** — `lang`, `short` (switcher label), `nativeName`, `country`,
   `title`, `description`. Set `dir: "rtl"` for right-to-left languages (the engine
   already applies it to `<html dir>`).
3. **Translate** the strings.
4. **Swap the country-specific values** — this is what makes it a real local site,
   not just a translation:
   - `compliance.items` — the **national regulator** and standards.
     - 🇸🇰 Slovakia → **ŠÚKL** (Štátny ústav pre kontrolu liečiv)
     - 🇨🇿 Czechia → **SÚKL**
     - 🇭🇺 Hungary → **OGYÉI**
     - 🇵🇱 Poland → **URPL**
   - `contact` — local **address, phone (+country code), email, office hours**.
   - `services` / `process` — reference the local reimbursement authority
     (e.g. Ministry of Health) and any market-specific procedures.
5. **Register it** by adding one line in `index.html`, next to the others:
   ```html
   <script src="locales/cs.js"></script>
   ```
   The language switcher builds itself from whatever locales are registered —
   the new button appears automatically.

That's it. No other code changes.

## Customizing the look

All colors, spacing, radii and fonts are CSS variables at the top of
`css/styles.css` (`:root`). Change `--c-primary` / `--c-accent` to re-skin the
whole site.

## Notes / next steps

- The **contact form** is front-end only (shows a success message, no backend).
  Wire `js/main.js` → `#contactForm` to your endpoint, a form service (Formspree,
  Basin), or an email API.
- The **stats** in the hero (`200+`, `100%`, `24/7`) are illustrative placeholders.
- Fonts (Inter, Sora) load from Google Fonts with a system-font fallback, so the
  site still looks good offline.
- All icons are inline SVG — no icon library to load.

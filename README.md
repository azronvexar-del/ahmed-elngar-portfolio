# Ahmed M Elngar — Flutter Developer Portfolio

Personal portfolio of **Ahmed M Elngar** (أحمد النجار), Junior Flutter Developer.
Dark mode by default with a light-mode toggle, full English/Arabic (RTL) support
via the globe EN·AR pill, and three apps — StyliQ, Metro App and FitLife — shown
through their real screens.

**Live:** https://ahmed-elngar-portfolio-three.vercel.app/

## Project structure

```
.
├── index.html                  Markup only: intro, hero, College, Credentials,
│                               Projects, How I Build, Skills, Training, Contact.
│                               Links css/style.css and js/main.js (deferred).
│                               One tiny inline script in <head> applies the saved
│                               dark/light theme before first paint (no flash).
├── css/
│   └── style.css               All styles, section-commented. Later layers
│                               (light blueprint, dark/light mode, college +
│                               certificate files, lightbox, hero cutout)
│                               intentionally override earlier rules — keep the
│                               cascade order when editing.
├── js/
│   └── main.js                 All behaviour. Editable DATA is at the top:
│                               1) I18N dictionary (EN/AR strings),
│                               2) PROJECTS array (apps + their 4 screens each).
│                               Below that: project journey, language switch,
│                               theme toggle, credentials filter, certificate
│                               lightbox, intro.
└── assets/
    └── images/
        ├── logo.png            AE logo (favicon, nav, intro, hero badge, footer)
        ├── hero-cutout.webp    Hero portrait cutout (half-body, suit)
        ├── university.webp     Modern Academy Maadi (College section)
        ├── cert-*.webp         The 6 certificates (Credentials section)
        ├── styliq-1..4.webp    StyliQ real app screens
        ├── metro-1..4.webp     Metro App real app screens
        └── fit-1..4.webp       FitLife real app screens
```

No build step and no dependencies — plain HTML/CSS/JS. The only external
requests are Google Fonts.

## Run locally

Any static file server works. From the repo root:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly with `file://` also works, but a local server
matches production behaviour more closely.)

## How to edit content

- **Text / translations** — `js/main.js`, top of file: the `I18N` dictionary.
  Every key must exist in both `en` and `ar`. Page elements opt in with
  `data-i18n="key"` in `index.html`; the English text inside the element is the
  no-JS fallback, so keep it in sync with `I18N.en`.
- **Projects** — `js/main.js`, the `PROJECTS` array right below `I18N`.
  Each app has `name`, `tag`/`desc`/`role` (EN+AR), `stack`, `github`, and
  4 `steps`; each step points at a screenshot in `assets/images/` with its
  caption, alt text and explanation (EN+AR). To swap a screen, replace the
  image file (keep the name) or update the step's `img` path.
- **Certificates** — markup in `index.html` (Credentials section): one
  `.cert-file` block per certificate with its image from `assets/images/`,
  title, issuer and date. The full-screen lightbox reads these from the DOM,
  so adding/removing a block is all it takes. Keep the `data-cat` attribute
  (`mobile` / `office`) so the filter keeps working.
- **College section** — markup in `index.html` (Education section);
  `assets/images/university.webp` is the academy image.
- **Hero portrait / logo** — replace `assets/images/hero-cutout.webp` /
  `assets/images/logo.png` (same filenames, no code change needed).
- **Colours / layout** — `css/style.css`. Theme tokens (`--bg`, `--ink`,
  `--teal`, …) are defined at the top for light mode and redefined for
  `html[data-theme="dark"]` further down; dark is the default theme.

## Deployment

This repo (`azronvexar-del/ahmed-elngar-portfolio`, branch `main`) is linked to
a Vercel project that **auto-deploys on every push to `main`** — no build
command, the repo root is served as-is. Production:
https://ahmed-elngar-portfolio-three.vercel.app/

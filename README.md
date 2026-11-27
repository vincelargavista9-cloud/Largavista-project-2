# Kabankalan Catholic College Inc. — Landing Page

A professional, responsive institutional landing page for **Kabankalan Catholic College Inc.**,
built with HTML5, CSS3, Bootstrap 5, JavaScript, and Bootstrap Icons.

## Live preview

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
# Option 1 — Python
python -m http.server 8000

# Option 2 — Node
npx serve .

# Option 3 — PHP (XAMPP)
# Place this folder inside htdocs and visit http://localhost/Largavista-project-2/
```

Then open `http://localhost:8000` (or the XAMPP URL above).

## Project structure

```
Largavista-project-2/
├── index.html          # Single-page site: nav, hero, about, academics,
│                       # admissions, campus life, news, contact, footer
├── css/
│   └── style.css       # Custom institutional design system
├── js/
│   └── main.js         # Navbar scroll state, active links, mobile menu,
│                       # scroll-reveal animations, footer year
├── .gitignore
└── README.md
```

## Features

- Fully responsive layout with Bootstrap 5 grid
- Fixed navigation with mobile collapse menu and active-section highlighting
- Full-width photographic hero with editorial typography
- Dark/light section contrast (midnight black, crimson red, warm white)
- Academic program cards with verification disclaimers
- Admissions overview, application steps, and requirements section
- Editorial image gallery for campus life
- Sample news cards clearly labeled as demonstration content
- Contact section with a live Google Maps embed and "Open in Google Maps" link
- Smooth scrolling, scroll-reveal animations, `prefers-reduced-motion` support

## Deployment (GitHub Pages)

1. Push this repository to GitHub.
2. In the repository **Settings → Pages**, set the source to the `main` branch
   and the `/ (root)` folder.
3. The site will be available at `https://<username>.github.io/largavista-project-2/`.

No build step is required — the site is plain HTML/CSS/JS and works as-is.

## Content notes

- All imagery is representative stock photography, **not** actual KCC campus photos.
- Program listings (BSIT, BSBA, BSA) are marked as sample listings pending
  official verification.
- Admissions requirements, schedules, and deadlines are marked as subject to
  confirmation from the school.
- News cards are labeled as demonstration content.
- The Google Maps embed shows the general Kabankalan City area; an exact campus
  pin has not been verified.

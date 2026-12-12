# ViziSwap — App-specific React landing page

A React + Vite landing page built from the seven ViziSwap app screenshots and the assessment brief supplied with the project.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Component structure

```text
src/
├── components/
│   ├── AboutFeaturesSection.jsx
│   ├── AppShowcaseSection.jsx
│   ├── CtaFooter.jsx
│   ├── HeroSection.jsx
│   ├── HowItWorksSection.jsx
│   ├── MarqueeRibbon.jsx
│   ├── Navbar.jsx
│   └── UI.jsx
├── data/
│   ├── features.js
│   └── screenshots.js
├── App.jsx
├── index.css
└── main.jsx
```

## Content source

The page copy is intentionally tied to the supplied ViziSwap screens:

- Home: Send My Card and Receive a Card.
- My Card: create a digital card.
- Contacts: search and access received cards; scan a card when the list is empty.
- Settings: optional email sign-in for publishing online, delete local data, card/profile management, received contacts, clear contact history, privacy and permissions.
- Send My Card: display a QR code, preview, share, full-screen view and export QR.
- Share sheet: copy public card link, share public link, or share a `.vcf` contact file.
- Card preview: name, role, company, phone, email and address.

The app screenshots are included in `public/screenshots/`. The example identity and contact values visible in the sample preview are demo content from the supplied screenshot, not claims about the candidate.

## Deploy

Vercel: use `npm run build` and `dist` as the output directory.

Netlify: use `npm run build` and `dist` as the publish directory.

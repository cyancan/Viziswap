# ViziSwap — React landing page

A responsive landing page for **ViziSwap**, a digital business card app currently in closed testing on Google Play. Built with React and Vite as a practical assessment for the OrganiMind Web Developer Intern role.

- **Live site:** https://inquisitive-macaron-3f4414.netlify.app
- **Source code:** https://github.com/cyancan/Viziswap

## Tech stack

- React 19
- Vite
- Plain CSS (no UI framework)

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

Deploy to Vercel or Netlify with `npm run build` as the build command and `dist` as the output directory.

## Project structure

```text
src/
├── components/
│   ├── Navbar.jsx               # Sticky top navigation with mobile menu
│   ├── HeroSection.jsx          # Headline, call to action, phone preview
│   ├── MarqueeRibbon.jsx        # Decorative scrolling ribbon
│   ├── AboutFeaturesSection.jsx # What the app is, plus four feature cards
│   ├── HowItWorksSection.jsx    # Three-step flow
│   ├── AppShowcaseSection.jsx   # Card preview and screenshot gallery with lightbox
│   ├── CtaFooter.jsx            # Quote band, download call to action, footer
│   └── UI.jsx                   # Small shared pieces (Arrow, BrandMark, PhoneMockup)
├── data/
│   ├── features.js              # Feature card content
│   ├── steps.js                 # How-it-works steps
│   └── screenshots.js           # Screenshot paths, sizes, captions, alt text
├── App.jsx                      # Page assembly and scroll-reveal behaviour
├── index.css                    # Styles
└── main.jsx                     # Entry point
```

Page content lives in `src/data/`, so copy changes do not require touching component code.

## Design and development notes

**Understanding the product.** I installed the app and wrote the page only from what its screens show: creating a card, sending it with a QR code, receiving a card by scanning, sharing by public link or `.vcf` file, contacts saved for offline access, optional email sign-in, and local data controls. I avoided claims I could not confirm in the app.

**Design direction.** The page uses a dark teal and lime palette with large editorial headlines and italic accents, so it has its own identity while keeping the app's teal brand colour. The real app screenshots appear in phone frames throughout, so visitors see the actual product.

**Structure.** One component per page section, content kept in `data/`, and small shared pieces in `UI.jsx`.

**Responsive design.** Full-width sections with a container that widens with the window, a hero that scales to the window height so the headline, buttons and phone fit on one screen, and a screenshot gallery that fills the row (seven across on desktop, down to two on phones). Checked from 320px to 2560px wide with no sideways scrolling. Small decorative labels that collide on tablets and phones are hidden at those sizes.

**Accessibility.** Semantic landmarks, descriptive alt text on every screenshot, an accessible mobile menu, a screenshot lightbox that closes with Escape, decorative symbols hidden from screen readers, and reduced-motion support.

**Performance.** Screenshots are compressed WebP files with explicit dimensions (no layout shift) and lazy loading below the fold.

**AI assistance.** I used AI tools to help scaffold and iterate on the code, then reviewed, tested and edited it myself.

## Notes

- The sample name and contact details visible in the app screenshots (for example "Ada Lovelace") are demo content from the app, not real people.
- ViziSwap is in closed testing, so the Google Play link may require beta access.

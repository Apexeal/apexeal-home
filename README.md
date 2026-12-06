# Apexeal Studios — Official Website

**Beyond Beginnings.**

Official static website for **Apexeal Studios**, an independent development studio exploring ideas, creating innovative software, and developing ambitious digital experiences.

---

## Directory Structure

```text
/
├── index.html                  # Document entry, SEO meta tags, Google Fonts (Audiowide & Nova Mono)
├── metadata.json               # Studio application metadata
├── package.json                # Dependencies and build scripts
├── vite.config.ts              # Vite configuration with relative base ('./') for GitHub Pages
├── public/
│   └── .nojekyll               # Disables Jekyll processing on GitHub Pages
└── src/
    ├── main.tsx                # Application bootstrap
    ├── App.tsx                 # Root layout, accessible skip-link, route switcher
    ├── index.css               # Corporate palette tokens, typography, focus & reduced-motion rules
    ├── assets/images/          # Local hero and project visual identity imagery
    ├── lib/
    │   └── router.tsx          # Hash-based client router compatible with GitHub Pages subpaths
    ├── data/
    │   ├── studio.ts           # Studio identity, navigation links, logo & contact configuration
    │   ├── projects.ts         # Central portfolio configuration for all projects
    │   ├── news.ts             # Local news & announcements data store
    │   └── legal.ts            # Privacy Policy, Terms of Use, Copyright/IP, and Trademarks content
    ├── components/
    │   ├── Navbar.tsx          # Responsive top navigation bar with logo asset placeholder
    │   ├── Footer.tsx          # Dark corporate footer with dynamic copyright year & legal links
    │   ├── ProjectArtwork.tsx  # Resilient image display with CSS fallback surface
    │   ├── ProjectCard.tsx     # Reusable data-driven project showcase card
    │   └── NewsCard.tsx        # Reusable news & announcement card
    └── pages/
        ├── HomePage.tsx        # Hero, Studio Intro, Featured Projects, News/Contact links
        ├── ProjectsPage.tsx    # Full Project Directory with category filters
        ├── ProjectDetailPage.tsx # Dedicated internal overview page per project
        ├── AboutPage.tsx       # Who We Are, Mission, Vision, and Values
        ├── NewsPage.tsx        # News & Announcements feed (empty state + sample format toggle)
        ├── ContactPage.tsx     # General Enquiries & contact placeholders
        └── LegalPage.tsx       # Legal overview and individual document views
```

---

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

To run type-checking and create a production build:
```bash
npm run lint
npm run build
```

---

## Deploying to GitHub Pages

This project is configured for 100% static deployment on GitHub Pages—including **project subpaths** (e.g., `https://username.github.io/repository-name/`):

- `vite.config.ts` sets `base: './'` so generated asset URLs resolve relatively from any subpath.
- `src/lib/router.tsx` uses hash routing (`#/projects`, `#/about`, `#/legal/privacy`, etc.) so page refreshes and direct links never return `404` on GitHub Pages.
- `public/.nojekyll` ensures all built static files are served directly.

### Option A: Automated GitHub Actions Deployment

Create `.github/workflows/deploy.yml` in your repository:

```yaml
name: Deploy Apexeal Studios to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then in your GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.

### Option B: Manual Static Upload

Run `npm run build` and publish the contents of the generated `dist/` folder to your `gh-pages` branch or static host.

---

## Updating Content

### Adding or Updating Projects

Edit `src/data/projects.ts` and add a new object to the `PROJECTS` array. Each entry controls its own:
- `slug`, `name`, `category`, `categoryGroup` (`'Video Game' | 'Software Application'`)
- `summary`, `description`, `designFocus`, `visualDirectionSummary`
- `image` and `imageAlt`
- Optional `status` (leave `undefined` until confirmed)
- Optional `externalUrl` and `externalLabel` (leave `undefined` until a real destination exists)
- Optional `ipNotice` for third-party trademark disclosures
- `theme` tokens preserving each project's independent visual identity

### Adding News Entries

Edit `src/data/news.ts` and append `NewsEntry` objects to `NEWS_ENTRIES`. When `NEWS_ENTRIES` contains entries, the News page renders them automatically in place of the empty-state notice.

---

## Information Pending Confirmation Before Final Launch

The following items are intentionally marked as placeholders and must be supplied before final public release:

1. **Tales from a Forgotten Land Details**: Supply project details and an external URL in `src/data/projects.ts` when ready for public disclosure.
2. **Official Social Channels**: Add verified social or repository links to `contact.socialChannels` in `src/data/studio.ts` when established.
3. **Finalized Legal Texts**: Review and replace `[DRAFT PLACEHOLDER]` notices in `src/data/legal.ts` (governing jurisdiction, entity registration details if applicable, hosting/cookie disclosures, and official legal contact email).
4. **Initial News Announcements**: Populate `NEWS_ENTRIES` in `src/data/news.ts` when ready to publish the first studio updates.

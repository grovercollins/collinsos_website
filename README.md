# Collins OS — collinsos.com

Marketing site for Collins OS (practice management for small law firms). Static HTML, CSS and a
little JavaScript. **No build step, no framework.** Edit the files and push.

## Structure
```
index.html              # home page: hero, features, tour, how it works, security, roadmap, pricing, FAQ, contact
privacy/index.html      # Privacy Policy   (DRAFT, needs attorney review)
terms/index.html        # Terms of Service (DRAFT, needs attorney review)
404.html                # not-found page (GitHub Pages serves it automatically)
robots.txt, sitemap.xml # SEO
assets/
  site.css, site.js     # shared styles and the menu/contact-form script
  fonts/                # Inter + Manrope (latin, variable woff2), self-hosted (SIL OFL); no Google Fonts request
  screens/*.webp        # product screenshots of a FICTIONAL demo firm (see "Screenshots" below)
  collins-mark.png, collins-icon-512.png, favicon-48.png, apple-touch-icon.png, og-image.png
.well-known/            # Microsoft publisher-domain association (needs .nojekyll to be served)
.nojekyll               # stops GitHub Pages' Jekyll from hiding .well-known
CNAME                   # collinsos.com
```
Open decisions and placeholders are marked in the source as `TODO(Grover)`; search for them.

## Where the claims come from
Every product statement on the site traces to the CLGL repo (`Cicero3/COMPETITIVE_FEATURE_MAP.md`,
`COLLINS_MVP_CHECKLIST.md`, `PRODUCT_INTEGRATIONS.md`) or to the product-mode PRs (#5–#13). Rule of thumb:
if a feature is not live for a new firm on app.collinsos.com, it goes under "What's on the way" and is
labelled "Early access", "Coming soon" or "Planned". No testimonials, customer logos, metrics or
certifications are shown, because none are documented.

## Screenshots
`assets/screens/` were captured from a local build of the product-mode branches (a made-up firm,
"Lakeview Family Law", with made-up clients). They show the product-mode UI. Re-capture them if the app's look changes. To re-capture: sign up a throwaway firm, add sample data, screenshot at 1360x860,
crop the trial banner, export 1600px-wide WebP.

## Preview locally
```
python3 -m http.server 8000     # then open http://localhost:8000
```
(Asset paths are root-absolute, so open it over http rather than as a file.)

## Deploy
GitHub Pages serves this repo. At the time of writing the Pages source is the branch
`claude/new-website-deployment-qyy92u` (not `main`): check **Settings → Pages**. The `CNAME` sets
`collinsos.com`. DNS: A records for the apex to GitHub Pages IPs `185.199.108.153`, `.109.153`,
`.110.153`, `.111.153`; a CNAME for `www` to `grovercollins.github.io`. Enable **Enforce HTTPS**.

## Secret scanning
This is a public repo. Do not commit API keys, OAuth client secrets, database URLs, or tokens.

GitHub secret scanning and push protection should be enabled under **Settings → Code security**
(GitHub may label this **Advanced Security** / **Secret Protection**). Both are free for public repos.

Local scan of git history (install [gitleaks](https://github.com/gitleaks/gitleaks/releases) first):
```
gitleaks git --redact --config .gitleaks.toml --log-opts="--all"
```

Optional pre-commit hook (opt-in, once per clone):
```
git config core.hooksPath .githooks
```
The hook runs `gitleaks` on staged files and refuses the commit if it is missing or finds a leak.

Pull requests also run the same scan in GitHub Actions (`.github/workflows/gitleaks.yml`).

## Checks before merging
- `npx html-validate` on the four HTML files (recommended ruleset).
- Load each page headless at desktop and mobile widths: no console errors, no horizontal overflow.
- axe-core (WCAG 2.1 A/AA + best practice): 0 violations.
- All internal links and anchors resolve; app.collinsos.com/login and /signup return 200.

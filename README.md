# ilhanbuilds — İlhan Kılıç

Portfolio version **v1.3.0**. The site uses Turkish at the root and English under `/en/`. [GitHub Pages](https://ilhanbuilds.github.io/)

## v1.3.0

Work lists 13 projects. MouseGuard ML covers mouse-movement classification and trajectory analysis. KuduzLLM covers a mobile research prototype, its local rule engine, and a separate model experiment. Both are team projects by İlhan Kılıç and Eda Karakoç. The reported measurements describe held-out tests and research-reference agreement.

A bilingual, static portfolio tracing my development from a first Python game in 2024 to mobile applications and research projects. Racker, KüpÇöz and SecureFace share the accessible carousel showcase; the newest-first project timeline keeps earlier experiments and paused work in context.

## Stack

Astro 7, strict TypeScript, Tailwind CSS 4, locally served Manrope, and small native browser scripts for theme and navigation. No UI framework, backend, analytics, or runtime API calls. GitHub Actions validates the site and deploys approved main-branch changes to GitHub Pages.

## Local development

Use Node.js 24 LTS and npm. The exact dependency versions are locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

The development server is at `http://localhost:4321`. Production checks:

```sh
npm run check
npm run lint
npm run format:check
npm run build
npm run test:content
npx playwright install chromium webkit
npm test
npm run preview
```

`npm run format` formats the source. Browser tests start the production preview automatically when it is not already running. See [development notes](docs/DEVELOPMENT.md) for the checkout-local Windows runtime and test scope.

## Content management

`src/data/projects.ts` is the single public content source. To add a project, add one typed `Project` entry with a unique ID, slug, year, timeline order, technologies, category, visibility, and both translations. Lists, detail pages, timeline cards and both language routes are generated from it. Set `featured` to an ordering number for the shared showcase.

Optional detail fields include overview, process, technical details, lessons, cover image, gallery, repository and demo URLs. Missing sections are omitted. SecureFace and Deepfake Detection are described as shared team work, without separate individual contribution sections. Status is optional when it has not been established; absence does not mean completion.

Only publish approved information. `visibility: 'private'` describes the source repository, **not access control**. All text and imported assets in this repository must be safe for a public build. Never add private code, confidential notes, personal messages, or unapproved screenshots.

## Localization

Turkish is the default at `/`; English is under `/en/`. Shared UI translations and route helpers live in `src/i18n/index.ts`; project text lives in each project’s `translations` field. The language switch links to the corresponding page and remembers the choice in localStorage. Visiting `/` with an English preference opens `/en/`; explicit localized deep links take priority and update the preference. Storage-blocked and JavaScript-disabled visitors can use normal language links.

Old `/tr/…` addresses are static noindex redirects to their root Turkish counterparts, preserving query parameters and fragments with JavaScript and providing a no-JavaScript refresh/link fallback. Previous unprefixed addresses remain valid as Turkish pages; their English counterparts now live under `/en/`. Error pages are at `/404.html` and `/en/404/`; GitHub Pages serves the root Turkish error page for unknown addresses. The sitemap lists only the 30 canonical content pages and includes language alternatives.

## Structure

```text
src/
  components/         Shared pages, navigation, projects and timeline
  data/               Public profile and project inventory
  i18n/               UI translations and route helpers
  layouts/            Document head and shared page shell
  pages/              Static entry points and generated localized routes
  styles/             Design tokens and responsive styles
  types/              Strict content contracts
tests/                Browser and built-output checks
public/               Brand/browser assets, CVs and robots.txt
docs/                 Assets, design and development notes
.github/workflows/    Validation and main-only Pages deployment
```

## Assets

Approved real project imagery lives in `src/assets/images/` and is mapped in `src/data/project-images.ts`. It includes the supplied Racker compositions, original historical screenshots, interface galleries and an About portrait. Missing approved imagery falls back to text. The shared screenshot component uses Astro optimization, responsive widths, intrinsic dimensions and lazy loading. Project screenshots preserve their native aspect ratio; covers are never forced into a landscape crop. The unchanged personal portrait is displayed as an intentional square CSS crop with a face-preserving object position. Gallery links expose only sanitized full-size images. Add localized alt text and remove sensitive data and metadata before committing. Manrope is served locally with its OFL license in `public/fonts/Manrope-OFL.txt`.

Confirmed profile links and locale-specific résumé paths are centralized in `src/data/profile.ts`. The two approved one-page PDFs are copied unchanged to `public/documents/`; Site résumé links open `/resume/` or `/en/resume/`; the preview page offers the unchanged matching PDF through explicit open and download actions. Hash tests guard their original bytes. See [the asset checklist](docs/ASSETS.md) before adding files. A technical writing section can be added as a separate content collection later; no empty blog is published.

## GitHub Pages

Target: [ilhanbuilds.github.io](https://ilhanbuilds.github.io).

In repository **Settings → Pages → Build and deployment**, choose **GitHub Actions**. The workflow validates pull requests and main pushes. Only a successful main-branch validation may deploy. The Astro configuration uses the user-site URL with no subdirectory base. Merge the feature PR only after review; creating the PR does not publish the portfolio.

Further details: [design](docs/DESIGN.md), [development](docs/DEVELOPMENT.md), [assets](docs/ASSETS.md).

For a local visual review, run `node scripts/capture-review.mjs <output-directory>` while the production preview is running. This saves localized real full-page Chromium screenshots covering every localized content/error page in both themes and desktop/mobile viewports, and a local review index outside the public site. The [v1 report](docs/V1_TR.md), [phase3](docs/PHASE_3_TR.md) and [phase2](docs/PHASE_2_TR.md) remain historical records.

The detail pages include faithful browser adaptations of IdleOyun/Calculator, the real sandboxed HCJEditor, a minimal independent 3D cube with direct layer dragging, a recorded SecureFace comparison and local symbolic Racker/Bilekten synchronization examples. The four iframe experiences load near the viewport; no AI inference or live encryption is claimed. DinoCore uses its existing external Unity demo. Source provenance and compatibility limits are documented in `docs/DEMO_*_SOURCES.md`. No new dependencies or private project sources were added.

## Current experience

The eleven projects retain their approved newest-first chronology, with a two-column desktop timeline and one mobile column. Journey aliases redirect to the matching Work page. The compact detail timeline places older projects on the left and newer projects on the right.

The existing header stays expanded at the top and becomes a fixed 64px navigation bar after about 93px of scrolling. A reserved layout shell and independent observer threshold prevent content jumps or threshold oscillation. Mobile navigation, reduced motion and native dialog layering are preserved.

Racker has a product-specific identity/Google Play CTA and four compact verified feature groups. Nine current official store images supplement the four original interface compositions; the original orange cover and icon remain unchanged. Phone SQLite is canonical; the Kotlin/Compose Wear app communicates through Wear Data Layer. Portfolio synchronization examples use temporary browser state rather than real devices.

Social metadata uses versioned 1200×630 Turkish/English PNGs under `public/branding/v1.2.0/`. Their supplied composition is preserved; the updated screen regions show the real localized Work pages; surrounding artwork is unchanged. The brand generator writes icons/manifest and cannot overwrite approved social images.

The About page combines a compact profile, verified internship, ongoing education, four focus areas, certificate preview and distinct contact purposes. Career data is centralized in `experience.ts`, `education.ts` and `certifications.ts`; static CV previews derive from the original PDFs without modifying them.

Source audit, implementation details and asset limits: [content verification](docs/CONTENT_ACCURACY_V1_1_1.md), [v1.1.1 notes](docs/V1_1_1_TR.md). Historical delivery reports remain unchanged. Current measurements, production screenshots and the owner's Turkish delivery report stay outside the public repository in `PortfolioReview/v1.1.1`.

## v1.2.0

The existing `rubikrl` ID now represents **KüpÇöz 1.0.0**, a released browser studio. Its private source is not exposed as a public link. The current studio stack and separate Double DQN research remain distinct. All three old RubikRL routes redirect to their corresponding KüpÇöz pages while preserving query/fragment. The eleven-project chronology remains unchanged.

The 7-second, 650ms showcase pauses for explicit pause, hover, focus, hidden tabs, off-screen state and reduced motion. Hidden slides are inert. Without JavaScript, all three project links remain available. The isolated cube uses its existing integer sticker model with CSS 3D projection, legal layer gestures, keyboard shortcuts and bounded zoom; no WebGL, solvers, continuous render loop or model artifacts are required.

See [v1.2.0 implementation notes](docs/V1_2_0_TR.md). Review evidence and screenshots remain outside the repository in PortfolioReview/v1.2.0.

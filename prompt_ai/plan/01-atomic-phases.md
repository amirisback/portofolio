# Atomic Phases — RuangNara Studio Portofolio

## Phase 1: Cleanup, Branding & Design System Foundation
- [x] Delete `src/app/demo-encryption/` per `GUIDELINE.md`.
- [ ] Update `.env` with `RuangNara Studio` app name, title, and description.
- [ ] Update `src/app/manifest.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts` for RuangNara Studio & portfolio routes.
- [ ] Update `src/app/globals.css` with Editorial Monochrome Stone & Warm Bronze tokens (`--primary: #292524`, dark `#fafaf9`, accent `#a16207` / dark `#eab308`, canvas `#faf9f7` / dark `#0c0a09`) and `Cormorant Garamond` serif display pairing.
- [ ] Update `src/app/layout.tsx` (load `Cormorant_Garamond` + `Geist` + `Geist_Mono`, update viewport theme colors) and `test-setup.ts` font mocks.
- [ ] Update `src/app/global-error.tsx`, `src/app/not-found.tsx`, `src/app/loading.tsx`, and `src/app/_components/error-fallback.tsx` to match editorial branding.

## Phase 2: Dictionaries, Data Layer & Visual Assets
- [ ] Expand `src/dictionaries/id.json` and `src/dictionaries/en.json` with identical nested keys while preserving all existing top-level keys (`common`, `nav`, `theme`, `home`, `metadata`, `error`, `footer`, `demo`).
- [ ] Create typed portfolio data structures in `src/types/portfolio.ts`.
- [ ] Create curated dummy JSON data in `src/data/` (`projects.json`, `testimonials.json`, `studio.json`) covering 6 architectural & interior projects across Residensial, Komersial, Hospitality, and Interior.
- [ ] Create `src/lib/portfolio.ts` pure helper functions for querying, filtering, related/next project navigation, and brief form validation.
- [ ] Craft bespoke high-resolution architectural SVG visual compositions in `public/images/` (hero + 6 project covers + gallery variations + studio portrait scene) rendered exclusively through `next/image`.

## Phase 3: Shared Editorial Components
- [ ] `src/app/_components/icons.tsx` — crisp custom inline SVG icons (zero new packages).
- [ ] `src/app/_components/site-header.tsx` — minimal editorial header with wordmark, navigation (`/karya`, `/tentang`, `/kontak`), mobile menu drawer, keeping `ThemeSwitcher` & `LanguageSwitcher` intact in repo but unrendered.
- [ ] `src/app/_components/site-footer.tsx` — architectural studio footer with Jakarta/Bandung/Bali addresses, quick links, social links, and availability note.
- [ ] `src/app/_components/project-card.tsx` — gallery card with consistent aspect ratios, category metadata, hover micro-interaction, and lightbox preview trigger.
- [ ] `src/app/_components/lightbox-modal.tsx` — accessible interactive modal lightbox (`<dialog>` / keyboard `ArrowLeft`, `ArrowRight`, `Escape`, counter, zoom toggle, caption, next/prev buttons).
- [ ] `src/app/_components/testimonial-card.tsx` — editorial quote card linked to client role and project slug.
- [ ] `src/app/_components/availability-banner.tsx` — Q1/Q2 slot availability status and project brief CTA band.

## Phase 4: App Router Pages
- [ ] `/` (`src/app/page.tsx`) — Editorial hero with signature project, specialization summary, curated featured projects, client testimonials, availability indicator & project brief CTA.
- [ ] `/karya` (`src/app/karya/page.tsx` + `src/app/karya/gallery-client.tsx`) — Responsive visual gallery (grid/editorial rhythm), instant category filter (`Semua`, `Residensial`, `Komersial`, `Hospitality`, `Interior`), search/view toggle, lightbox preview trigger.
- [ ] `/karya/[slug]` (`src/app/karya/[slug]/page.tsx` + `src/app/karya/[slug]/case-study-gallery.tsx`) — Deep case study: metadata (klien, tahun, lokasi, luas, peran), Brief & Tantangan -> Proses Eksekusi -> Galeri Visual Penuh dengan Lightbox -> Hasil & Dampak -> Testimoni Klien -> Navigasi proyek berikutnya.
- [ ] `/tentang` (`src/app/tentang/page.tsx`) — Studio profile, design philosophy, awards & publications, core team, design services & workflow timeline.
- [ ] `/kontak` (`src/app/kontak/page.tsx` + `src/app/kontak/brief-form-client.tsx`) — Validated project brief form (project type, estimated schedule, budget range, description) with confirmation state, Q1/Q2 slot availability indicator, and quick WhatsApp/Email/Instagram actions.

## Phase 5: Tests, Verification & Git Push
- [ ] Update `e2e/app.test.ts` (remove `demo-encryption/actions` import and 2 demo describe blocks; assert `manifestData.name === "RuangNara Studio"`).
- [ ] Update `playwright/app.browser.ts` (remove `demo-encryption` references, test portfolio homepage, gallery, and case study).
- [ ] Add `src/lib/__tests__/portfolio.test.ts` covering data integrity, category filtering, slug lookup, next-project navigation, and brief form validation.
- [ ] Run `bun run format`, `bun run typecheck`, `bun run lint`, `bun test`, `bun run build`.
- [ ] Commit and push to `origin master`.

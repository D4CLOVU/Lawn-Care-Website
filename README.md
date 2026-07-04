# Alamo Lawn Care — Website

A single-page, mobile-first website for a mobile lawn care business in
San Antonio, TX. Built with Next.js (App Router), TypeScript, and
Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing this site

**Everything you need to change — phone number, service areas,
services, prices, photos, and all English/Spanish text — lives in one
file:**

```
config/site.config.ts
```

Open it and follow the numbered sections:

1. **CONTACT** — the phone number used for the tap-to-call and
   tap-to-text buttons.
2. **NEIGHBORHOODS** — the list shown in the footer.
3. **SERVICES** — service names, descriptions, and prices (English +
   Spanish for each).
4. **GALLERY** — swap the 4 placeholder images in
   `public/images/gallery/` for real photos of your work. Keep the
   same file names, or edit the `src` paths in this section to match.
5. **TEXT** — every other piece of copy on the page, in `en` (English)
   and `es` (Spanish). Each English string has a matching Spanish
   string right below it.

Nothing else needs to change for a content update.

## What's on the page

- Sticky header with a language toggle (EN/ES) that switches every
  string on the page.
- Hero with a large tap-to-call and tap-to-text button, both visible
  without scrolling on a phone.
- Services & pricing.
- A 4-photo gallery.
- An about section.
- A footer listing the neighborhoods served.

No contact forms, no testimonials, and no stock photography — the
gallery ships with clearly-labeled placeholder graphics for you to
swap out.

## Verifying changes

```bash
npm run lint        # ESLint
npx tsc --noEmit    # type-check
npm run build       # production build — should complete with no errors
```

## Deploying

Deploys cleanly to [Vercel](https://vercel.com/new) (zero config) or
any Node host that supports Next.js.

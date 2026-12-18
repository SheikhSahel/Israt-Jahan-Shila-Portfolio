# Israt Jahan Shila — Creative Portfolio

A bilingual, multi-page portfolio for Israt Jahan Shila, a fashion, graphic, and 3D motion designer based in Dhaka, Bangladesh. The site presents her story, education, selected creative work, and professional Behance profile through a privacy-conscious editorial design.

## Features

- **Five portfolio pages:** Home, About, Life & Academic Journey, Creative Work, and Credentials & Connect.
- **Bilingual interface:** English is the first-visit default; visitors can switch to Bangla. Their choice is remembered in browser storage.
- **Dark and light themes:** Dark editorial styling is the default, with a persistent light-theme option.
- **Responsive layout:** Components adapt for phone, tablet, and desktop screen sizes.
- **Project gallery:** Twelve curated projects with category filters, text search, and an interactive preview modal.
- **Four project case studies:** Standalone, statically generated detail pages featuring final artwork, project-specific Behance tool listings, and visual analysis.
- **Locally hosted artwork:** Gallery thumbnails and case-study images are served by the site rather than fetched from Behance at runtime.
- **Privacy-conscious presentation:** Personal phone numbers, email addresses, home addresses, and personal social links are not published. Visitors can explore the work or connect via Behance.
- **Accessibility-minded interactions:** Skip link, visible keyboard focus, reduced-motion support, labeled controls, and keyboard support for the project preview.
- **Portfolio identity and metadata:** IJS browser-tab and Apple touch icons, page metadata, and Person structured data.

Case-study commentary describes only features visible in the published final artwork. Original briefs and process images were not available for the selected projects, so the case studies do not claim to document them. The “Aesthetic 3D background” project is a static visual and is categorized as 3D Visual Design, not 3D Motion Design.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS and custom CSS
- Framer Motion
- Lucide React
- Next.js font optimization with Plus Jakarta Sans and Hind Siliguri

## Requirements

- Node.js **20.9.0 or newer**
- npm

## Run locally

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create the optimized production build. |
| `npm run start` | Serve the production build; run `npm run build` first. |
| `npm run typecheck` | Run TypeScript without emitting files. |

There are no test or lint scripts configured in `package.json`.

## Pages and routes

| Route | Content |
| --- | --- |
| `/` | Introduction, key highlights, and links to the portfolio sections. |
| `/about` | Personal story, values, and creative disciplines. |
| `/journey` | Education and career timeline, plus travel inspiration. |
| `/work` | Searchable and filterable project gallery with Behance links. |
| `/work/if-we-were-villains-book-cover` | Book-cover case study. |
| `/work/aesthetic-3d-background` | Static 3D visual case study. |
| `/work/aesthetic-magazine-design` | Magazine design case study. |
| `/work/the-black-hole-t-shirt-design` | T-shirt graphic case study. |
| `/credentials` | Education, certifications, and privacy-respecting professional connection. |

Unknown routes show a custom 404 page.

## Content and assets

- Bilingual page copy, project data, case-study details, and the Behance profile URL are maintained in [`src/data/content.ts`](./src/data/content.ts).
- The Behance profile URL is configured with `BEHANCE_PROFILE_URL` near the top of that file.
- Gallery thumbnails are in `public/images/portfolio/`.
- Case-study artwork is in `public/images/case-studies/`.
- App icons are generated from the IJS design in `src/app/icon.svg`, with PNG variants in `src/app/`.

To add a gallery project, update `behanceProjects` in `src/data/content.ts` and add its thumbnail under `public/images/portfolio/`. To add a case study, also add its project record to `caseStudies`, provide both English and Bangla copy in `caseStudyContent`, and add its final artwork under `public/images/case-studies/`. Keep project descriptions and software listings limited to information that has been verified.

## Deployment

Deploy to a Next.js-compatible host. For production, build and start the application with:

```bash
npm run build
npm run start
```

Once a public domain is selected, set `NEXT_PUBLIC_SITE_URL` to the canonical site origin, such as `https://your-domain.example`. This value is used as the metadata base for absolute social-sharing artwork URLs. Set it in the hosting provider's environment configuration before building; for local work, it can optionally be placed in an ignored `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The deployed site should still be checked on its real domain and across target devices and browsers before launch.

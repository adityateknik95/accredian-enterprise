# Accredian Enterprise — Landing Page Clone

A responsive recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built with Next.js (App Router) and Tailwind CSS.

**Live demo:** https://accredian-enterprise-cyan.vercel.app

## Tech Stack

- Next.js 16 (App Router)
- React 19 (functional components + hooks)
- Tailwind CSS v4
- lucide-react for icons

## Getting Started

```bash
# clone the repo
git clone <repo-url>
cd accredian-enterprise

# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Approach

1. **Content first.** I went through the live Accredian Enterprise page section by section and catalogued every block — hero, track record stats, client logos, the Accredian Edge, domain expertise, course segmentation, target audiences, the CAT framework, delivery steps, FAQs, testimonials and the footer. All of that copy lives in a single file (`lib/content.js`), so components stay purely presentational and the content can be edited without touching JSX.

2. **Reusable components.** Each section is its own component under `components/`, and repeated patterns are shared — `SectionHeading` is used by every section, and card grids are driven by `.map()` over the content arrays rather than copy-pasted markup.

3. **Matching the design.** I pulled the brand colour (`#1a73e8`), heading scale and button radius from the original site and defined them as Tailwind theme tokens in `globals.css`. The original uses the Circular typeface, which isn't freely available, so I substituted Poppins from Google Fonts.

4. **Interactivity with hooks.** The stat counters animate up when scrolled into view via a custom `useCountUp` hook (IntersectionObserver + `requestAnimationFrame`). The navbar, mobile menu, FAQ tabs/accordion and enquiry form are all state-driven client components; everything else stays as server components.

5. **Lead capture (bonus).** The enquiry form POSTs to a Next.js API route (`/api/enquiry`) that validates the payload and stores submissions in `data/leads.json` when running locally. On serverless hosts the filesystem is read-only, so the route degrades gracefully to logging — swapping in a real database is a small change in one function.

## Where AI Helped

I used Claude throughout this build, as encouraged by the assignment:

- **Scaffolding and boilerplate** — project setup, Tailwind config, and first drafts of the section components.
- **Content extraction** — pulling the copy, colour values and asset URLs from the live site so the clone stays faithful.
- **Debugging** — resolving config issues (Tailwind v4 theme tokens, remote image patterns).

What I shaped and verified myself:

- The overall component architecture (content/data separated from presentation, one component per section, shared `SectionHeading`).
- Design decisions where the original couldn't be copied directly — the Edge cards, CAT framework pillars and FAQ answers are original interpretations, since the source site renders those as flat images.
- Manual testing: responsive behaviour at mobile/desktop widths, the mobile menu, FAQ interactions, and the API route's happy path and validation errors.

## Improvements With More Time

- Replace the JSON-file lead store with a proper database (Postgres via Prisma, or a simple Google Sheets integration) and an admin view for leads.
- Add scroll-triggered entrance animations (Framer Motion) to match the original's feel more closely.
- Add unit tests for the API route validation and an E2E smoke test (Playwright) for the enquiry flow.
- Self-host the client logos and hero imagery instead of referencing Accredian's CDN.
- Add an auto-rotating testimonial carousel and a scroll-spy that highlights the active nav link.

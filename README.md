# SKWEBGROWTH

Portfolio site for SKWEBGROWTH — a solo web development studio in Clyde North,
VIC building fast, booking-ready websites for local service businesses across
Melbourne's outer south-east.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Framer Motion (scroll/entrance animations)
- React Router (Home, Work, About, Contact)

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build
npm run preview  # serve the production build
```

## Where things live

- `src/data/caseStudies.ts` — case study content. Add a new entry here and it
  renders on Home and /work automatically (see the `ADD NEXT CASE STUDY HERE`
  comments).
- `src/components/Testimonials.tsx` — placeholder quotes are marked with
  `// REPLACE WITH REAL TESTIMONIAL`.
- `src/components/ContactForm.tsx` — form is not wired to a backend yet; see
  the `// TODO: connect to Resend/Supabase` comment.
- Case study images are labelled gradient placeholders — swap in real
  screenshots in `WorkCaseStudy.tsx` / `caseStudies.ts`.

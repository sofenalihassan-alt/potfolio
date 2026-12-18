# Ali Hassan — Personal Portfolio

A multi-page personal brand site for Ali Hassan — ICT Apprentice at FFC Port Qasim, freelancer and computing student.
Creative direction: **Midnight Digital Universe** — midnight surfaces, champagne-gold accents, selective glassmorphism and cinematic motion.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home — hero, introduction, expertise preview, Skill Serve feature, journey, learning, contact invitation |
| `/about` | Background, DAE achievements, transition to FFC, freelancing, values, scroll timeline, vision |
| `/expertise` | Filterable skills explorer with honest experience labels |
| `/projects` | Project portfolio with category filters |
| `/projects/$slug` | Project detail pages |
| `/experience` | Current role at FFC, education, animated milestone timeline |
| `/learning` | Interactive learning roadmap and draft notes |
| `/contact` | Validated contact form + direct channels |
| any unknown URL | Custom animated 404 |
| `/sitemap.xml`, `/robots.txt` | Generated from the request host |

## Technologies

React 19 · TypeScript · TanStack Start (file-based routing, SSR, server functions) · Vite · Tailwind CSS v4 ·
Motion (Framer Motion) · Lucide icons · react-hook-form + zod · private file storage or optional Supabase.

## Project structure

```
src/
  lib/site.ts            ← name, email, WhatsApp, social links (edit here)
  data/                  ← all page content
    projects.ts          ← projects (add / edit / remove)
    expertise.ts         ← skill categories and descriptions
    journey.ts           ← education & experience milestones
    learning.ts          ← roadmap + draft notes
  components/
    motion/              ← Reveal, Stagger, SplitText, Magnetic
    site/                ← Header, Footer, Cta, PageHeader, Timeline, ambient effects…
    home/                ← hero visual, Skill Serve preview, project previews
  lib/contact-schema.ts  ← form validation rules (shared client + server)
  lib/contact.functions.ts ← server function that stores contact messages
  routes/                ← one file per page
  styles.css             ← design tokens (colors, fonts, glass utilities, keyframes)
```

## Run locally

Use Node.js 24 and npm. From the folder containing package.json, run these commands.

```sh
npm ci
npm run dev
```

Open http://localhost:8080. To verify and run the production server, stop the dev server and run the following.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The production server uses port 3000 by default. Set PORT to change it. Deploy the complete .output folder on a Node server with node .output/server/index.mjs. Static file hosting alone cannot run the form or server-rendered routes.

## Where messages go

The default Node server appends validated submissions to `~/.alivirk/messages.jsonl` under the server account. Each line contains one message. To read them, open that file privately on the server. No email notification is sent. No previous messages are included in this archive.

For production use a persistent private disk and set CONTACT_DIR to an absolute directory outside the project and public web root. Restrict access, back it up and apply request limits at the host. Temporary disks can lose messages on redeploy.

For serverless hosting or multiple instances, use an independent Supabase project. Run `drizzle/migrations/0000_create_contact_messages.sql` once in a new database and set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in the server environment. Restart the server and confirm a test submission appears in contact_messages. Do not supply a service role key. With these variables set the form uses that database exclusively. On Vercel the build automatically selects the Vercel preset. Without both variables the contact form prepares a draft in the visitor’s email app. The visitor must send it. After adding variables, redeploy to enable direct submissions.

## Content

Edit contact details in src/lib/site.ts. Project cards and learning notes live in src/data. Four project entries are labelled placeholders. Replace draft content only with verified work. The original PNG is retained in src/assets. Both portrait views use a smaller local WebP made from it. Fonts are bundled locally.

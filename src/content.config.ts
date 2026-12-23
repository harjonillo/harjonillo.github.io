import { defineCollection, reference } from 'astro:content';
import { z } from 'astro:schema';
import { glob } from 'astro/loaders';
import { ART_MEDIA } from './lib/art';

const jobs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: z.string(), // "2023-01" — render as needed
    end: z.string(), // or "present"
    tags: z.array(z.string()).default([]),
    order: z.number(), // manual sort
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    year: z.number(),
    doi: z.string().optional(),
    authors: z.string(),
    note: z.string().optional(), // e.g. an award attached to the paper
    // Anything clickable that belongs to the paper: code, data, slides, poster.
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(), // "MIR / AUDIO ML", "META", ...
      stack: z.array(z.string()),
      repo: z.string().optional(),
      demo: z.string().optional(),
      image: image().optional(), // screenshot shown on the featured hero
      featured: z.boolean(), // featured → dark hero treatment on /projects
      order: z.number(), // manual sort of the grid cards — lower comes first
    }),
});

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    category: z.string(), // "COOKIES", "PASTA", ...
    baseServings: z.number(),
    servingUnit: z.string(), // "cookies", "servings"
    kcalPerUnit: z.number().optional(), // rough estimate per serving/cookie
    ingredients: z.array(
      z.object({
        amount: z.number(),
        unit: z.string(),
        item: z.string(),
        kcal: z.number().optional(), // est. kcal for this ingredient at baseServings; breakdown only, not rendered
      }),
    ),
  }),
});

const lists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lists' }),
  // Body is a plain Markdown checklist: `- [x]` consumed, `- [ ]` queued,
  // trailing `*` = favorite (rendered as a mauve star by rehypeFavStars).
  schema: z.object({
    title: z.string(),
    order: z.number(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    institution: z.string(),
    // Optional: a school whose name already says what it was (a high school,
    // a grade school) needs no second line.
    credential: z.string().optional(),
    start: z.string(),
    end: z.string(), // or "present"
    order: z.number(), // manual sort
    // Exactly one entry may set featured — it drives the "Current" card on
    // /research. The card stays deliberately short: summary + milestones +
    // links. The full detail lives in the body, rendered in the timeline.
    featured: z.boolean().default(false),
    // Pre-university schooling: hidden on /research until the "+" that ends
    // the timeline is clicked.
    collapsed: z.boolean().default(false),
    summary: z.string().optional(), // card-only blurb; body is the timeline version
    adviser: z.string().optional(), // rendered on the card and in the timeline
    // Curated, not a transcript — keep it to the few that say something. `note`
    // is for when the catalog title hides what the course actually was.
    coursework: z
      .array(
        z.object({
          title: z.string(),
          note: z.string().optional(),
          inProgress: z.boolean().default(false), // currently enrolled
        }),
      )
      .default([]),
    // Conference proceedings sit with the degree the work came out of, rather
    // than in the Publications list — that stays peer-reviewed journals only.
    // `href` is optional: link it even if paywalled, omit it if there's nothing
    // canonical to point at.
    proceedings: z
      .array(
        z.object({
          title: z.string(),
          venue: z.string(),
          year: z.number(),
          href: z.string().optional(),
        }),
      )
      .default([]),
    milestones: z
      .array(
        z.object({
          label: z.string(),
          date: z.string().optional(), // omit until it has actually happened
          done: z.boolean().default(false),
          note: z.string().optional(), // e.g. what an exam covered
        }),
      )
      .default([]),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
  }),
});

// Short programs, courses, and certificates that aren't degrees — SPAR, BlueDot,
// summer schools, and the like. Kept separate from `education` so the degree
// timeline stays clean.
const certificates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/certificates' }),
  schema: z.object({
    program: z.string(), // program or organization, e.g. "BlueDot Impact"
    credential: z.string(), // what it was, e.g. "AI Alignment course" / "Mentee"
    start: z.string().optional(), // omit for a single-date certificate
    end: z.string(), // completion date, or period end — "2025" / "MAR 2025"
    order: z.number(), // manual sort — lower is more recent / higher up
    // Anything clickable: the certificate itself, a project output, a writeup.
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
  }),
});

const art = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/art' }),
  // image is optional until real scans land in src/assets/art — make it
  // required once the gallery has real pieces.
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One or more of ART_MEDIA — what it's made with and what it's on:
      // `medium: oil` or `medium: [graphite, ink, paper]`. Always a list
      // once loaded.
      medium: z
        .union([z.enum(ART_MEDIA), z.array(z.enum(ART_MEDIA)).nonempty()])
        .transform((m) => (Array.isArray(m) ? m : [m])),
      year: z.number().optional(),
      image: image().optional(),
    }),
});

// Lab journal at /journal. Name files <thread>-<NNN>-<short-name>.md; the file
// id is the URL slug. Loading, sorting and checks live in src/lib/journal.ts.
const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    // "2026-11-06" or "2026-11-06 19:30". The time is shown exactly as written
    // (stored as UTC so the build machine's time zone can't shift it).
    date: z
      .union([
        z.date(),
        z
          .string()
          .regex(
            /^\d{4}-\d{2}-\d{2}( \d{1,2}:\d{2})?$/,
            'Write the date as 2026-11-06, or with a time as 2026-11-06 19:30',
          ),
      ])
      .transform((v) => {
        if (v instanceof Date) return v;
        const [day, time = '00:00'] = v.split(' ');
        const [h, m] = time.split(':');
        return new Date(`${day}T${h.padStart(2, '0')}:${m}:00Z`);
      }),
    summary: z.string(), // one line: index row, entry summary, meta description
    thread: z.string(), // must be listed in THREADS in src/lib/journal.ts
    entry: z.number().int().positive(), // number within the thread, shown as #002
    project: reference('projects').optional(), // id of a projects entry
    draft: z.boolean().default(false), // excluded from production builds
  }),
});

export const collections = { jobs, publications, projects, recipes, education, certificates, art, lists, journal };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
  Projects. One markdown file per project in src/content/projects/.
  The file name becomes the URL: masked.md -> /projects/masked/.

  Every field except title and order is optional, so a project can exist
  before its copy is written. The pages show a TODO marker for whatever is
  missing instead of hiding the gap.
*/
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // Sort position and the two-digit REF number shown on the site.
    order: z.number().int().positive(),
    // Unset means "not decided yet" and renders as a TODO marker.
    // "coming-soon" is for an announced product still in build: unlike
    // "in-progress" it has no public demo or code to link to yet.
    // "field-testing" is for a working product that testers are trying.
    status: z.enum(['concept', 'in-progress', 'coming-soon', 'field-testing', 'released', 'archived']).optional(),
    // One-line description for index lists. Unset renders as a TODO marker.
    summary: z.string().optional(),
    // Optional outbound links, shown on the project page in this order.
    // The label is the link text exactly as written; the url must be absolute.
    links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
  }),
});

export const collections = { projects };

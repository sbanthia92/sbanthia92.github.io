import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One markdown file per project. The page is built from `sections`: each is a heading,
// a one-line intro and a grid of tiles, the same layout as shubhambanthia.com/second-read. Drop screenshots in src/assets/projects/<slug>/
// and reference them relatively from frontmatter.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number().default(100), // lower = earlier
      featured: z.boolean().default(true),
      draft: z.boolean().default(false),
      href: z.string().url().optional(), // card links here (an external site) instead of /projects/<id>
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverSrc: z.string().optional(), // public path for an animated cover (GIF), served as-is; used when there is no cover
      coverAlt: z.string().default(''),
      coverFit: z.enum(['cover', 'contain']).default('cover'), // contain = show whole image on cards, no cropping
      logo: image().optional(), // small square mark above the headline and on the card
      headline: z.string().optional(), // page h1; falls back to the title
      status: z.string().optional(), // accent tag above the headline
      intro: z.string().optional(), // lead paragraph; falls back to the summary
      heroImage: image().optional(), // large image under the buttons; falls back to the cover
      heroAlt: z.string().optional(),
      sections: z.array(z.object({
        id: z.string(),
        title: z.string(),
        intro: z.string().optional(),
        cols: z.union([z.literal(2), z.literal(3), z.literal(4)]).default(2),
        tiles: z.array(z.object({
          title: z.string(),
          badge: z.string().optional(), // accent tag beside the title
          text: z.string().optional(),
          items: z.array(z.string()).default([]),
          label: z.string().optional(), // small tag above the example
          quote: z.string().optional(),
          example: z.string().optional(),
          code: z.array(z.string()).default([]), // each gets a Copy button
          note: z.string().optional(), // muted line after the code
          image: image().optional(),
          alt: z.string().default(''),
          href: z.string().optional(), // makes the whole tile a link
        })),
      })).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    url: z.string().url().optional(),
    start: z.string(), // e.g. "2022-03"
    end: z.string().optional(), // omit = present
    location: z.string().optional(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// One markdown file per article: the text is the body, the page is /articles/<file-name>.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    cover: image().optional(), // banner on the article and its card; falls back to the project's cover
    coverAlt: z.string().default(''),
    project: reference('projects').optional(), // links the article and that project's page both ways
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, experience, articles };

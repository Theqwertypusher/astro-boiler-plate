import { z } from 'zod';

const FORBIDDEN_TEXT = /lorem ipsum|\bTODO\b|\bTBD\b|REPLACE[_ ]?ME|\{\{|\}\}/i;

const copy = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((value) => !FORBIDDEN_TEXT.test(value), 'Placeholder text left in copy');

const httpsUrl = z.url({ protocol: /^https$/ });
const link = z.union([httpsUrl, z.string().regex(/^#[a-z][a-z0-9-]*$/), z.string().regex(/^tel:\+?[0-9-]+$/)]);

const cta = z.object({
  label: copy(2, 32),
  href: link,
});

export const siteSchema = z.object({
  templateDemo: z.boolean(),
  business: z.object({
    name: copy(2, 60),
    tagline: copy(10, 120),
    serviceArea: copy(2, 80),
    phone: z
      .string()
      .regex(/^\+?[0-9 ()-]{7,20}$/)
      .optional(),
  }),
  url: httpsUrl,
  seo: z.object({
    title: copy(10, 60),
    description: copy(50, 160),
  }),
  nav: z
    .array(z.object({ label: copy(2, 24), href: link }))
    .min(2)
    .max(6),
  hero: z.object({
    eyebrow: copy(2, 40).optional(),
    headline: copy(10, 70),
    subheadline: copy(20, 200),
    primaryCta: cta,
    secondaryCta: cta.optional(),
  }),
  features: z.object({
    heading: copy(5, 60),
    intro: copy(20, 200).optional(),
    items: z
      .array(z.object({ title: copy(3, 48), body: copy(20, 220) }))
      .min(3)
      .max(6),
  }),
  testimonials: z.object({
    heading: copy(5, 60),
    items: z
      .array(z.object({ quote: copy(20, 280), author: copy(2, 60), detail: copy(2, 60).optional() }))
      .min(1)
      .max(6),
  }),
  faq: z.object({
    heading: copy(5, 60),
    items: z
      .array(z.object({ question: copy(5, 120), answer: copy(10, 500) }))
      .min(3)
      .max(10),
  }),
  ctaBanner: z.object({
    heading: copy(5, 70),
    body: copy(10, 200),
    cta,
  }),
  contact: z.object({
    heading: copy(5, 60),
    intro: copy(10, 200),
    successMessage: copy(10, 160),
    turnstileSiteKey: z.string().min(10),
  }),
  footer: z.object({
    note: copy(2, 120).optional(),
  }),
});

export type Site = z.infer<typeof siteSchema>;

export function defineSite(input: z.input<typeof siteSchema>): Site {
  const result = siteSchema.safeParse(input);
  if (!result.success) {
    throw new Error(`src/site/content.ts is invalid:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

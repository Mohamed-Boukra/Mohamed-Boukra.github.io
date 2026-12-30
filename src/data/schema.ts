import { z } from 'zod';

export const RoleSchema = z.enum([
  'contestant',
  'observer',
  'organizer',
  'committee',
  'coach',
  'corrector',
  'trainer',
  'invigilator',
  'participant',
  'founder',
  'manager',
  'contributor',
]);

export type Role = z.infer<typeof RoleSchema>;

export const StatusSchema = z.enum(['verified', 'self-reported', 'needs-details']);
export type Status = z.infer<typeof StatusSchema>;

export const KindSchema = z.enum([
  'competition',
  'experience',
  'education',
  'project',
  'community',
  'repo',
]);
export type Kind = z.infer<typeof KindSchema>;

export const LinkSchema = z.object({
  label: z.string().min(1),
  url: z.url().or(z.string().startsWith('/')),
});

export const EntrySchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    kind: KindSchema,
    org: z.string().min(1),
    role: RoleSchema.optional(),
    roles: z.array(RoleSchema).optional(),
    start: z.string().optional(),
    end: z.string().optional(),
    location: z.string().optional(),
    tags: z.array(z.string()).optional(),
    links: z.array(LinkSchema).optional(),
    evidence: z.array(z.string()).optional(),
    evidenceSlot: z.string().optional(),
    source: z.string().optional(),
    featured: z.boolean().optional(),
    hidden: z.boolean().optional(),
    highlightStatus: StatusSchema.optional(),
    status: StatusSchema,
    cv: z.boolean().optional(),
    editionYear: z.number().int().optional(),
    /** Entries that describe the same real-world event share this slug (one ledger row, one edition). */
    event: z.string().regex(/^[a-z0-9-]+$/).optional(),
    /** Dated stages inside one entry, e.g. team member then coach. */
    phases: z
      .array(z.object({ key: z.enum(['team', 'coach']), start: z.string(), end: z.string() }))
      .optional(),
  })
  .refine((e) => e.kind !== 'competition' || Boolean(e.role), {
    message: 'Competition entries must specify a role',
  });

export type Entry = z.infer<typeof EntrySchema>;

export const BulletSchema = z.union([
  z.string().min(1),
  z.object({
    text: z.string().min(1),
    status: StatusSchema.optional(),
    source: z.string().optional(),
  }),
]);

export type Bullet = z.infer<typeof BulletSchema>;

export const EntryTextSchema = z.object({
  title: z.string().min(1),
  summary: z.string(),
  bullets: z.array(BulletSchema).optional(),
  highlight: z.string().optional(),
});

export type EntryText = z.infer<typeof EntryTextSchema>;

export const EntriesFileSchema = z.array(EntrySchema);
export const EntryTextsMapSchema = z.record(z.string(), EntryTextSchema);

export const IdentitySchema = z.object({
  name: z.string().min(1),
  nameAr: z.string().min(1),
  handle: z.string().min(1),
  location: z.object({
    en: z.string().min(1),
    fr: z.string().min(1),
  }),
  email: z.email(),
  phoneB64: z.string().min(1),
  phoneLocalB64: z.string().min(1),
  github: z.url(),
  linkedin: z.url(),
  siteUrl: z.url(),
  olympiadStart: z.string().regex(/^\d{4}-\d{2}$/),
  languagesSpoken: z.object({
    en: z.array(z.object({ name: z.string(), level: z.string() })),
    fr: z.array(z.object({ name: z.string(), level: z.string() })),
  }),
  skills: z.object({
    languages: z.array(z.string()),
    mobileAndBackend: z.array(z.string()),
    tools: z.array(z.string()),
    systems: z.array(z.string()),
    familiar: z.array(z.string()),
  }),
});

export type Identity = z.infer<typeof IdentitySchema>;

export const FORBIDDEN_TERMS = [
  'president',
  'directed the organization of',
  'led the national team',
  'decision-making authority',
  'gcpc',
] as const;

/** Any Algerian mobile number written in clear text, whatever the spacing. */
export const PLAIN_PHONE = /(?:\+|00)213[\s.-]*[567](?:[\s.-]*\d){8}|\b0[567](?:[\s.-]*\d){8}\b/;

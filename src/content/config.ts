import { defineCollection, z } from "astro:content";

const kpiSchema = z.object({
  value: z.string(),
  label: z.string(),
  tone: z.enum(["default", "accent", "success"]).optional(),
});

const archNodeSchema = z.union([
  z.string(),
  z.object({
    label: z.string(),
    detail: z.string().optional(),
  }),
]);

const work = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    filterGroup: z.enum(["oss-mcp", "production-ai", "local-ml", "idp-data"]),
    tier: z.enum(["flagship", "featured", "archive"]),
    visibility: z.enum(["public", "private", "client", "academic", "experiment"]),
    featured: z.boolean(),
    date: z.string(),
    repoUrl: z.string().url().optional(),
    pypiUrl: z.string().url().optional(),
    registryId: z.string().optional(),
    articleUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    stack: z.array(z.string()),
    capabilities: z.array(z.string()),
    badges: z.array(z.string()).optional(),
    kpis: z.array(kpiSchema).optional(),
    metrics: z.array(z.string()).optional(),
    order: z.number(),
    lang: z.enum(["en", "ru"]),
    canonicalSlug: z.string(),
    architecture: z.array(archNodeSchema).optional(),
  }),
});

export const collections = { work };

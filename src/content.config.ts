import { defineCollection } from 'astro:content'
import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'
import { z } from 'astro/zod'

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        mode: z.enum(['tutorial', 'how-to', 'reference', 'explanation']).optional(),
        status: z.enum(['draft']).optional(),
        published: z.boolean().optional(),
        verified: z.object({
          commit: z.string(),
          evidence: z.string().optional(),
          versions: z.string().optional(),
          generated: z.string().optional(),
        }).optional(),
      }),
    }),
  }),
}

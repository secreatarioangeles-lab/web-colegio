import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const actividades = defineCollection({
  loader: glob({ base: "./src/content/actividades", pattern: "**/*.md" }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    resumen: z.string(),
    imagen: z.string().optional(),
  }),
});

export const collections = { actividades };
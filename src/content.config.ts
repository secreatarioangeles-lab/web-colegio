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

const documentos = defineCollection({
  loader: glob({ base: "./src/content/documentos", pattern: "**/*.md" }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    categoria: z.string().default("Otros"),
    descripcion: z.string().optional(),
    archivo: z.string(),
  }),
});

export const collections = { actividades, documentos };
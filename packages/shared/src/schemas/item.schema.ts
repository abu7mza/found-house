import { z } from 'zod';

export const createItemSchema = z.object({
  title: z.string().trim().min(3).max(120),
  publicDescription: z.string().trim().min(10).max(1000),
  categoryId: z.number().int().positive(),
  areaId: z.number().int().positive(),
  foundOn: z.string().datetime(),
  privateFoundDetails: z.string().trim().max(1000).optional(),
  secretPrompt: z.string().trim().max(200).optional(),
  secretAnswer: z.string().trim().max(200).optional(),
});

export type CreateItemInput = z.infer<typeof createItemSchema>;

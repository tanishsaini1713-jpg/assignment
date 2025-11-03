import { z } from 'zod';

export const createGenerationSchema = z.object({
  prompt: z.string().min(1, 'Prompt is required'),
  style: z.string().min(1, 'Style is required'),
  imageUpload: z.string().url('Invalid image URL format').optional(),
});

export const getGenerationsSchema = z.object({
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 5))
    .pipe(z.number().int().positive().max(100)),
});




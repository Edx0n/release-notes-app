import { z } from 'zod';
export const ReleaseSchema = z.object({
  version: z.string(),
  type: z.enum(['Feature', 'Fix', 'Breaking']),
  title: z.string().min(3),
  content: z.string()
});
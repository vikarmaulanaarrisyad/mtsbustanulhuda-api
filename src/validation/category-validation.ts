import { z, ZodType } from "zod";

export class CategoryValidation {
  static readonly CREATE: ZodType = z.object({
    categoryName: z.string().min(1),
  });

  static readonly UPDATE: ZodType = z.object({
    id: z.number().positive(),
    categoryName: z.string().min(1),
    categorySlug: z.string().min(1),
  });

  static readonly SEARCH: ZodType = z.object({
    name: z.string().min(1).optional(),
    slug: z.string().min(1).optional(),
    page: z.number().min(1).positive(),
    size: z.number().min(1).positive(),
  });
}

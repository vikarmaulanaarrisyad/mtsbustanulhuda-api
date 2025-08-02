import { Category } from "@prisma/client";

export type CategoryResponse = {
  id: number;
  categoryName: string;
  categorySlug: string;
};

export type CreateCategoryRequest = {
  categoryName: string;
  categorySlug: string;
};

export type UpdateCategoryRequest = {
  id: number;
  categoryName?: string;
  categorySlug?: string;
};

export type SearchCategoryRequest = {
  name?: string;
  slug?: string;
  page: number;
  size: number;
};

export function toCategoryResponse(category: Category): CategoryResponse {
  return {
    id: category.id,
    categoryName: category.categoryName,
    categorySlug: category.categorySlug,
  };
}

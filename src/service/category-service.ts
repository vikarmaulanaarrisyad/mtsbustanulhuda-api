import {
  CategoryResponse,
  CreateCategoryRequest,
  SearchCategoryRequest,
  toCategoryResponse,
  UpdateCategoryRequest,
} from "../model/category-model";
import { CategoryValidation } from "../validation/category-validation";
import { Validation } from "../validation/validation";
import { prismaClient } from "../application/database";
import { ResponseError } from "../error/response-error";
import { Category } from "@prisma/client";

export class CategoryService {
  static async create(
    request: CreateCategoryRequest
  ): Promise<CategoryResponse> {
    const createRequest = Validation.validate(
      CategoryValidation.CREATE,
      request
    );

    const category = await prismaClient.category.create({
      data: createRequest,
    });

    return toCategoryResponse(category);
  }

  static async checkCategoryMustExists(id: number): Promise<Category> {
    const category = await prismaClient.category.findUnique({
      where: {
        id: id,
      },
    });

    if (!category) {
      throw new ResponseError(404, "Category not found");
    }
    return category;
  }

  static async get(id: number): Promise<CategoryResponse> {
    const category = await this.checkCategoryMustExists(id);

    return toCategoryResponse(category);
  }

  static async update(
    request: UpdateCategoryRequest
  ): Promise<CategoryResponse> {
    const updateRequest = Validation.validate(
      CategoryValidation.UPDATE,
      request
    );
    await this.checkCategoryMustExists(updateRequest.id);

    const category = await prismaClient.category.update({
      where: {
        id: updateRequest.id,
      },
      data: updateRequest,
    });

    return toCategoryResponse(category);
  }

  static async remove(id: number): Promise<CategoryResponse> {
    await this.checkCategoryMustExists(id);
    const category = await prismaClient.category.delete({
      where: {
        id: id,
      },
    });

    return toCategoryResponse(category);
  }

  static async search(
    request: SearchCategoryRequest
  ): Promise<Pageable<CategoryResponse>> {
    const searchRequest = Validation.validate(
      CategoryValidation.SEARCH,
      request
    );

    const filters = [];
    const skip = (searchRequest.page - 1) * searchRequest.size;

    // check if name exists
    // Tambahkan filter jika ada pencarian nama
    if (searchRequest.name) {
      filters.push({
        categoryName: {
          contains: searchRequest.name,
        },
      });
    }

    const categories = await prismaClient.category.findMany({
      where: {
        AND: filters,
      },
      take: searchRequest.size,
      skip: skip,
    });

    const total = await prismaClient.category.count({
      where: {
        AND: filters,
      },
    });

    return {
      data: categories.map(toCategoryResponse),
      paging: {
        current_page: searchRequest.page,
        total_page: Math.ceil(total / searchRequest.size),
        size: searchRequest.size,
      },
    };
  }
}

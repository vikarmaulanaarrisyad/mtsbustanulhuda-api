import { Request, Response, NextFunction } from "express";
import {
  CreateCategoryRequest,
  SearchCategoryRequest,
  UpdateCategoryRequest,
} from "../model/category-model";
import { CategoryService } from "../service/category-service";

export class CategoryController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request: CreateCategoryRequest = req.body as CreateCategoryRequest;
      const response = await CategoryService.create(request);
      res.status(200).json({
        data: response,
      });
    } catch (e) {
      next(e);
    }
  }

  static async get(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = Number(req.params.categoryId);
      const response = await CategoryService.get(categoryId);
      res.status(200).json({
        data: response,
      });
    } catch (e) {
      next(e);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const request: UpdateCategoryRequest = req.body as UpdateCategoryRequest;
      request.id = Number(req.params.categoryId);

      const response = await CategoryService.update(request);
      res.status(200).json({
        data: response,
      });
    } catch (e) {
      next(e);
    }
  }

  static async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = Number(req.params.id);
      const response = await CategoryService.remove(categoryId);
      res.status(200).json({
        data: "OK",
      });
    } catch (e) {
      next(e);
    }
  }

  static async search(req: Request, res: Response, next: NextFunction) {
    try {
      const request: SearchCategoryRequest = {
        name: req.query.name as string,
        slug: req.query.slug as string,
        page: req.query.page ? Number(req.query.page) : 1,
        size: req.query.size ? Number(req.query.size) : 10,
      };

      const response = await CategoryService.search(request);
      res.status(200).json(response);
    } catch (e) {
      next(e);
    }
  }
}

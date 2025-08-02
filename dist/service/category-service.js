"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
const category_model_1 = require("../model/category-model");
const category_validation_1 = require("../validation/category-validation");
const validation_1 = require("../validation/validation");
const database_1 = require("../application/database");
const response_error_1 = require("../error/response-error");
class CategoryService {
    static create(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const createRequest = validation_1.Validation.validate(category_validation_1.CategoryValidation.CREATE, request);
            const category = yield database_1.prismaClient.category.create({
                data: createRequest,
            });
            return (0, category_model_1.toCategoryResponse)(category);
        });
    }
    static checkCategoryMustExists(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const category = yield database_1.prismaClient.category.findUnique({
                where: {
                    id: id,
                },
            });
            if (!category) {
                throw new response_error_1.ResponseError(404, "Category not found");
            }
            return category;
        });
    }
    static get(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const category = yield this.checkCategoryMustExists(id);
            return (0, category_model_1.toCategoryResponse)(category);
        });
    }
    static update(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const updateRequest = validation_1.Validation.validate(category_validation_1.CategoryValidation.UPDATE, request);
            yield this.checkCategoryMustExists(updateRequest.id);
            const category = yield database_1.prismaClient.category.update({
                where: {
                    id: updateRequest.id,
                },
                data: updateRequest,
            });
            return (0, category_model_1.toCategoryResponse)(category);
        });
    }
    static remove(id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.checkCategoryMustExists(id);
            const category = yield database_1.prismaClient.category.delete({
                where: {
                    id: id,
                },
            });
            return (0, category_model_1.toCategoryResponse)(category);
        });
    }
    static search(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const searchRequest = validation_1.Validation.validate(category_validation_1.CategoryValidation.SEARCH, request);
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
            const categories = yield database_1.prismaClient.category.findMany({
                where: {
                    AND: filters,
                },
                take: searchRequest.size,
                skip: skip,
            });
            const total = yield database_1.prismaClient.category.count({
                where: {
                    AND: filters,
                },
            });
            return {
                data: categories.map(category_model_1.toCategoryResponse),
                paging: {
                    current_page: searchRequest.page,
                    total_page: Math.ceil(total / searchRequest.size),
                    size: searchRequest.size,
                },
            };
        });
    }
}
exports.CategoryService = CategoryService;

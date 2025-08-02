"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryValidation = void 0;
const zod_1 = require("zod");
class CategoryValidation {
}
exports.CategoryValidation = CategoryValidation;
CategoryValidation.CREATE = zod_1.z.object({
    categoryName: zod_1.z.string().min(1),
});
CategoryValidation.UPDATE = zod_1.z.object({
    id: zod_1.z.number().positive(),
    categoryName: zod_1.z.string().min(1),
    categorySlug: zod_1.z.string().min(1),
});
CategoryValidation.SEARCH = zod_1.z.object({
    name: zod_1.z.string().min(1).optional(),
    slug: zod_1.z.string().min(1).optional(),
    page: zod_1.z.number().min(1).positive(),
    size: zod_1.z.number().min(1).positive(),
});

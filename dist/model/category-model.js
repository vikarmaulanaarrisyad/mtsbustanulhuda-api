"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toCategoryResponse = toCategoryResponse;
function toCategoryResponse(category) {
    return {
        id: category.id,
        categoryName: category.categoryName,
        categorySlug: category.categorySlug,
    };
}

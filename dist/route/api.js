"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth-middleware");
const user_controller_1 = require("../controller/user-controller");
const category_controller_1 = require("../controller/category-controller");
exports.apiRouter = express_1.default.Router();
exports.apiRouter.use(auth_middleware_1.authMiddleware);
// User API
exports.apiRouter.get("/api/v1/users/current", user_controller_1.UserController.get);
exports.apiRouter.patch("/api/v1/users/current", user_controller_1.UserController.update);
exports.apiRouter.delete("/api/v1/users/current", user_controller_1.UserController.logout);
// Category API
exports.apiRouter.post("/api/v1/category", category_controller_1.CategoryController.create);
exports.apiRouter.get("/api/v1/category/:categoryId", category_controller_1.CategoryController.get);
exports.apiRouter.put("/api/v1/category/:categoryId", category_controller_1.CategoryController.update);
exports.apiRouter.delete("/api/v1/category/:categoryId", category_controller_1.CategoryController.remove);
exports.apiRouter.get("/api/v1/category", category_controller_1.CategoryController.search);

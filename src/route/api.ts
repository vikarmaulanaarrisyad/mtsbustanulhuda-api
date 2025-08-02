import express from "express";
import { authMiddleware } from "../middleware/auth-middleware";
import { UserController } from "../controller/user-controller";
import { CategoryController } from "../controller/category-controller";

export const apiRouter = express.Router();
apiRouter.use(authMiddleware);

// User API
apiRouter.get("/api/v1/users/current", UserController.get);
apiRouter.patch("/api/v1/users/current", UserController.update);
apiRouter.delete("/api/v1/users/current", UserController.logout);

// Category API
apiRouter.post("/api/v1/category", CategoryController.create);
apiRouter.get("/api/v1/category/:categoryId", CategoryController.get);
apiRouter.put("/api/v1/category/:categoryId", CategoryController.update);
apiRouter.delete("/api/v1/category/:categoryId", CategoryController.remove);
apiRouter.get("/api/v1/category", CategoryController.search);

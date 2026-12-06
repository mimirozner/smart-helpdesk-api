import express from "express";
import categoryController from "./category.controller.js";
import validate from "../../middlewares/validate.js";

import {
  createCategorySchema,
  updateCategorySchema,
} from "../../schemas/categories.schema.js";

const router = express.Router();

router.get("/", categoryController.getAllCategories);

router.get("/:id", categoryController.getCategoryById);

router.post(
  "/",
  validate(createCategorySchema),
  categoryController.createCategory
);

router.put(
  "/:id",
  validate(updateCategorySchema),
  categoryController.updateCategory
);

router.delete("/:id", categoryController.deleteCategory);

export default router;
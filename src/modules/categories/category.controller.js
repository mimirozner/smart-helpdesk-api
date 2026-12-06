
import categoryService from "./category.service.js";

// GET /categories
const getAllCategories = (req, res) => {
  const categories = categoryService.getAllCategories();

  res.status(200).json({
    success: true,
    data: categories,
  });
};

// GET /categories/:id
const getCategoryById = (req, res) => {
  const category = categoryService.getCategoryById(req.params.id);

  res.status(200).json({
    success: true,
    data: category,
  });
};

// POST /categories
const createCategory = (req, res) => {
  const newCategory = categoryService.createCategory(req.body);

  res.status(201).json({
    success: true,
    data: newCategory,
  });
};

// PUT /categories/:id
const updateCategory = (req, res) => {
  const updatedCategory = categoryService.updateCategory(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    data: updatedCategory,
  });
};

// DELETE /categories/:id
const deleteCategory = (req, res) => {
  const deletedCategory = categoryService.deleteCategory(req.params.id);

  res.status(200).json({
    success: true,
    message: "Category deleted successfully",
    data: deletedCategory,
  });
};

export default {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

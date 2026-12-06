
import categoryRepository from "./category.repository.js";
import AppError from "../../utils/AppError.js";

// Get all categories
const getAllCategories = () => {
  return categoryRepository.getAll();
};

// Get a category by ID
const getCategoryById = (id) => {
  const category = categoryRepository.getById(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return category;
};

// Create a new category
const createCategory = (categoryData) => {
  return categoryRepository.create(categoryData);
};

// Update a category
const updateCategory = (id, categoryData) => {
  const category = categoryRepository.getById(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return categoryRepository.update(id, categoryData);
};

// Delete a category
const deleteCategory = (id) => {
  const category = categoryRepository.getById(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return categoryRepository.remove(id);
};

export default {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

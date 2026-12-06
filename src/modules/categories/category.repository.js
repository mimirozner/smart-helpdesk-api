
import { randomUUID } from "crypto";

// In-memory categories data
let categories = [
  {
    id: randomUUID(),
    name: "Technical Support",
    description: "Technical problems and system issues",
  },
  {
    id: randomUUID(),
    name: "Billing",
    description: "Payments and billing questions",
  },
  {
    id: randomUUID(),
    name: "Account Access",
    description: "Login and account access problems",
  },
];

// Get all categories
const getAll = () => {
  return categories;
};

// Get category by ID
const getById = (id) => {
  return categories.find((category) => category.id === id);
};

// Create a new category
const create = (categoryData) => {
  const newCategory = {
    id: randomUUID(),
    ...categoryData,
  };

  categories.push(newCategory);

  return newCategory;
};

// Update an existing category
const update = (id, categoryData) => {
  const index = categories.findIndex(
    (category) => category.id === id
  );

  if (index === -1) {
    return null;
  }

  categories[index] = {
    ...categories[index],
    ...categoryData,
  };

  return categories[index];
};

// Delete a category
const remove = (id) => {
  const index = categories.findIndex(
    (category) => category.id === id
  );

  if (index === -1) {
    return null;
  }

  const deletedCategory = categories[index];

  categories.splice(index, 1);

  return deletedCategory;
};

export default {
  getAll,
  getById,
  create,
  update,
  remove,
};

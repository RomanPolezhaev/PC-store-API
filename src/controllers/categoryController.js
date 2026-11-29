import * as categoryService from "../services/categoryService.js";

// GET /api/categories
export async function getAllCategories(req, res, next) {
  try {
    const categories = await categoryService.getAllCategories();

    res.status(200).json({ categories });
  } catch (error) {
    next(error);
  }
}

// GET /api/categories/:id
export async function getCategoryById(req, res, next) {
  try {
    const id = Number(req.params.id);

    const category = await categoryService.getCategoryById(id);

    if (!category) {
      return res.status(404).json({
        error: "Category not found",
      });
    }

    res.status(200).json({ category });
  } catch (error) {
    next(error);
  }
}

// POST /api/categories
export async function createCategory(req, res, next) {
  try {
    const category = await categoryService.createCategory(req.body);

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/categories/:id
export async function updateCategory(req, res, next) {
  try {
    const id = Number(req.params.id);

    const category = await categoryService.updateCategory(id, req.body);

    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/categories/:id
export async function deleteCategory(req, res, next) {
  try {
    const id = Number(req.params.id);

    await categoryService.deleteCategory(id);

    res.status(200).json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}

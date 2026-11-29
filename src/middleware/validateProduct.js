export function validateProduct(req, res, next) {
  const { name, description, price, stock, categoryId } = req.body;

  const errors = [];

  // Проверка названия
  if (typeof name !== "string" || name.trim().length === 0) {
    errors.push("Product name is required");
  } else if (name.trim().length > 150) {
    errors.push("Product name must not exceed 150 characters");
  }

  // Проверка описания
  if (
    description !== undefined &&
    description !== null &&
    typeof description !== "string"
  ) {
    errors.push("Description must be a string");
  }

  // Проверка цены
  const numericPrice = typeof price === "number" ? price : Number(price);

  if (
    price === undefined ||
    price === null ||
    price === "" ||
    !Number.isFinite(numericPrice) ||
    numericPrice <= 0
  ) {
    errors.push("Price must be a positive number");
  }

  // Проверка остатка
  if (!Number.isInteger(stock) || stock < 0) {
    errors.push("Stock must be a non-negative integer");
  }

  // Проверка ID категории
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    errors.push("Category ID must be a positive integer");
  }

  // Если найдены ошибки, возвращаем 400
  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors,
    });
  }

  next();
}

export function validateOrder(req, res, next) {
  const { items } = req.body;
  const errors = [];

  if (!Array.isArray(items) || items.length === 0) {
    errors.push("Order must contain at least one item");
  } else {
    const productIds = new Set();

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      if (!item || typeof item !== "object" || Array.isArray(item)) {
        errors.push(`Item ${i + 1} must be an object`);
        continue;
      }

      if (!Number.isInteger(item.productId) || item.productId <= 0) {
        errors.push(`Item ${i + 1}: productId must be a positive integer`);
      } else {
        if (productIds.has(item.productId)) {
          errors.push(`Product ${item.productId} appears more than once`);
        }

        productIds.add(item.productId);
      }

      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        errors.push(`Item ${i + 1}: quantity must be a positive integer`);
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors,
    });
  }

  next();
}

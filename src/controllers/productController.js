import * as productService from "../services/productService.js";

// GET /api/products
export async function getAllProducts(req, res, next) {
  try {
    const products = await productService.getAllProducts();

    res.status(200).json({ products });
  } catch (error) {
    next(error);
  }
}

// GET /api/products/:id
export async function getProductById(req, res, next) {
  try {
    const id = Number(req.params.id);

    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.status(200).json({ product });
  } catch (error) {
    next(error);
  }
}

// POST /api/products
export async function createProduct(req, res, next) {
  try {
    const product = await productService.createProduct(req.body);

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/products/:id
export async function updateProduct(req, res, next) {
  try {
    const id = Number(req.params.id);

    const product = await productService.updateProduct(id, req.body);

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/products/:id
export async function deleteProduct(req, res, next) {
  try {
    const id = Number(req.params.id);

    await productService.deleteProduct(id);

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}

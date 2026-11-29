import { prisma } from "../config/prisma.js";

// Получить все товары
export async function getAllProducts() {
  return await prisma.products.findMany({
    include: {
      categories: true,
    },
    orderBy: {
      id: "asc",
    },
  });
}

// Получить товар по ID
export async function getProductById(id) {
  return await prisma.products.findUnique({
    where: { id },
    include: {
      categories: true,
    },
  });
}

// Создать товар
async function checkCategoryExists(categoryId) {
  const category = await prisma.categories.findUnique({
    where: {
      id: categoryId,
    },
  });

  if (!category) {
    const error = new Error("Category not found");
    error.statusCode = 404;
    throw error;
  }
}

export async function createProduct(data) {
  await checkCategoryExists(data.categoryId);

  return await prisma.products.create({
    data: {
      name: data.name,
      description: data.description,
      price: String(data.price),
      stock: data.stock,
      category_id: data.categoryId,
    },
    include: {
      categories: true,
    },
  });
}

// Обновить товар
export async function updateProduct(id, data) {
  await checkCategoryExists(data.categoryId);

  return await prisma.products.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
      price: String(data.price),
      stock: data.stock,
      category_id: data.categoryId,
    },
    include: {
      categories: true,
    },
  });
}

// Удалить товар
export async function deleteProduct(id) {
  return await prisma.products.delete({
    where: { id },
  });
}

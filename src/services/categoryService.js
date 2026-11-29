import { prisma } from "../config/prisma.js";

export async function getAllCategories() {
  return await prisma.categories.findMany({
    orderBy: {
      id: "asc",
    },
  });
}
export async function getCategoryById(id) {
  return await prisma.categories.findUnique({
    where: { id },
  });
}
export async function createCategory(data) {
  return await prisma.categories.create({
    data: {
      name: data.name,
      description: data.description,
    },
  });
}

// Обновить категорию
export async function updateCategory(id, data) {
  return await prisma.categories.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
    },
  });
}

// Удалить категорию
export async function deleteCategory(id) {
  const products = await prisma.products.findFirst({
    where: {
      category_id: id,
    },
    select: {
      id: true,
    },
  });

  if (products) {
    const error = new Error(
      "Cannot delete category because it contains products",
    );

    error.statusCode = 409;
    throw error;
  }

  return await prisma.categories.delete({
    where: { id },
  });
}

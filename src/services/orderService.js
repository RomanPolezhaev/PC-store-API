import { prisma } from "../config/prisma.js";

// Создать заказ
export async function createOrder(userId, items) {
  return await prisma.$transaction(async function (tx) {
    // Создаём заказ
    const order = await tx.orders.create({
      data: {
        user_id: userId,
        status: "pending",
      },
    });

    // Добавляем товары в заказ
    for (const item of items) {
      // Получаем товар из базы данных
      const product = await tx.products.findUnique({
        where: {
          id: item.productId,
        },
        select: {
          id: true,
          price: true,
          stock: true,
        },
      });

      if (!product) {
        const error = new Error(`Product with ID ${item.productId} not found`);
        error.statusCode = 404;
        throw error;
      }

      // Проверяем и уменьшаем остаток товара
      const updatedProduct = await tx.products.updateMany({
        where: {
          id: item.productId,
          stock: {
            gte: item.quantity,
          },
        },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });

      if (updatedProduct.count === 0) {
        const error = new Error(
          `Not enough stock for product ID ${item.productId}`,
        );
        error.statusCode = 409;
        throw error;
      }

      // Добавляем позицию заказа
      await tx.order_items.create({
        data: {
          order_id: order.id,
          product_id: item.productId,
          quantity: item.quantity,
          unit_price: product.price,
        },
      });
    }

    // Возвращаем созданный заказ
    return await tx.orders.findUnique({
      where: {
        id: order.id,
      },
      include: {
        order_items: {
          include: {
            products: true,
          },
        },
      },
    });
  });
}

// Получить все заказы пользователя
export async function getAllOrders(userId, role) {
  const where = role === "admin" ? {} : { user_id: userId };

  return await prisma.orders.findMany({
    where,
    include: {
      order_items: {
        include: {
          products: true,
        },
      },
    },
    orderBy: {
      created_at: "desc",
    },
  });
}

// Получить заказ по ID
export async function getOrderById(id, userId, role) {
  const where = role === "admin" ? { id } : { id, user_id: userId };

  return await prisma.orders.findFirst({
    where,
    include: {
      order_items: {
        include: {
          products: true,
        },
      },
    },
  });
}

// Изменить статус заказа
export async function updateOrderStatus(id, status) {
  const order = await prisma.orders.findUnique({
    where: { id },
  });

  if (!order) {
    const error = new Error("Order not found");
    error.statusCode = 404;
    throw error;
  }

  const transitions = {
    pending: ["processing"],
    processing: ["shipped"],
    shipped: ["completed"],
    completed: [],
    cancelled: [],
  };

  if (!transitions[order.status].includes(status)) {
    const error = new Error(
      `Cannot change status from ${order.status} to ${status}`,
    );
    error.statusCode = 409;
    throw error;
  }

  const updated = await prisma.orders.updateMany({
    where: {
      id,
      status: order.status,
    },
    data: {
      status,
    },
  });

  if (updated.count === 0) {
    const error = new Error("Order status was changed by another request");
    error.statusCode = 409;
    throw error;
  }

  return await prisma.orders.findUnique({
    where: { id },
    include: {
      order_items: {
        include: {
          products: true,
        },
      },
    },
  });
}

// Отменить заказ и вернуть товары на склад
export async function cancelOrder(id, userId, role) {
  return await prisma.$transaction(async function (tx) {
    // Ищем заказ с учётом прав пользователя
    const where = role === "admin" ? { id } : { id, user_id: userId };

    const order = await tx.orders.findFirst({
      where,
      include: {
        order_items: true,
      },
    });

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    // Проверяем, можно ли отменить заказ
    if (!["pending", "processing"].includes(order.status)) {
      const error = new Error("This order cannot be cancelled");
      error.statusCode = 409;
      throw error;
    }

    // Меняем статус только если он всё ещё допускает отмену.
    // Это не позволяет вернуть остатки повторно при двух
    // одновременных запросах на отмену.
    const updated = await tx.orders.updateMany({
      where: {
        id,
        status: {
          in: ["pending", "processing"],
        },
      },
      data: {
        status: "cancelled",
      },
    });

    if (updated.count === 0) {
      const error = new Error("Order has already been changed or cancelled");
      error.statusCode = 409;
      throw error;
    }

    // Возвращаем каждый товар на склад
    for (const item of order.order_items) {
      await tx.products.update({
        where: {
          id: item.product_id,
        },
        data: {
          stock: {
            increment: item.quantity,
          },
        },
      });
    }

    // Возвращаем обновлённый заказ
    return await tx.orders.findUnique({
      where: {
        id,
      },
      include: {
        order_items: {
          include: {
            products: true,
          },
        },
      },
    });
  });
}

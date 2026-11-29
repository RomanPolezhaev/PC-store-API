import * as orderService from "../services/orderService.js";

// POST /api/orders
export async function createOrder(req, res, next) {
  try {
    const { items } = req.body;

    const order = await orderService.createOrder(req.user.id, items);

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/orders
export async function getAllOrders(req, res, next) {
  try {
    const orders = await orderService.getAllOrders(req.user.id, req.user.role);

    res.status(200).json({
      orders,
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/orders/:id
export async function getOrderById(req, res, next) {
  try {
    const id = Number(req.params.id);

    const order = await orderService.getOrderById(
      id,
      req.user.id,
      req.user.role,
    );

    if (!order) {
      return res.status(404).json({
        error: "Order not found",
      });
    }

    res.status(200).json({
      order,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/orders/:id/status
export async function updateOrderStatus(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    const allowedStatuses = ["pending", "processing", "shipped", "completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        error: "Invalid order status",
      });
    }

    const order = await orderService.updateOrderStatus(id, status);

    res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/orders/:id/cancel
export async function cancelOrder(req, res, next) {
  try {
    const id = Number(req.params.id);

    const order = await orderService.cancelOrder(
      id,
      req.user.id,
      req.user.role,
    );

    res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
}

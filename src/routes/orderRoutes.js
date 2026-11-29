import { Router } from "express";

import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
} from "../controllers/orderController.js";

import { validateOrder } from "../middleware/validateOrder.js";
import { validateId } from "../middleware/validateId.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { requireRole } from "../middleware/requireRole.js";

const router = Router();

// Все маршруты заказов требуют авторизации
router.use(requireAuth);

// Создать заказ
router.post("/", validateOrder, createOrder);

// Получить список заказов
router.get("/", getAllOrders);

// Получить заказ по ID
router.get("/:id", validateId, getOrderById);

// Изменить статус заказа (только администратор)
router.patch("/:id/status", validateId, requireRole("admin"), updateOrderStatus);

router.patch("/:id/cancel", validateId, cancelOrder);

export default router;

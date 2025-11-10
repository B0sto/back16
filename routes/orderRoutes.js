const express = require("express");

const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
} = require("../services/orderServices");
const { isAdmin, isEditor } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.post("/", createOrder);
router.put("/:id", isEditor, updateOrder);
router.delete("/:id", isAdmin, deleteOrder);

module.exports = router;

const express = require("express");
const router = express.Router();

const orderCtrl = require("../controllers/orderctrl");
const { verifyToken } = require("../middleware/auth");
const { allowRoles } = require("../middleware/admin");

// checkout
router.post("/checkout", verifyToken, orderCtrl.checkout);

// user ดู order ตัวเอง
router.get("/my-orders", verifyToken, orderCtrl.getMyOrders);

// ดูรายละเอียด order
router.get("/:id", verifyToken, orderCtrl.getOrderDetail);

// admin เปลี่ยนสถานะ
router.put("/:id/status",
  verifyToken,
  allowRoles("admin"),
  orderCtrl.updateOrderStatus
);

module.exports = router;

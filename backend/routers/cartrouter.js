const express = require("express");
const router = express.Router();

const cartCtrl = require("../controllers/cartctrl");
const {  verifyToken } = require("../middleware/auth");

router.post("/", verifyToken, cartCtrl.addToCart);
router.get("/", verifyToken, cartCtrl.getCart);
router.put("/:id", verifyToken, cartCtrl.updateQuantity);
router.delete("/:id", verifyToken, cartCtrl.removeItem);
router.delete("/", verifyToken, cartCtrl.clearCart);

module.exports = router;

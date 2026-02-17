const cartModel = require("../models/cart_model");


// ===== เพิ่มสินค้า =====
exports.addToCart = async (req, res) => {
  try {

    const user_id = req.user.user_id;
    const { product_id, quantity } = req.body;

    if (!product_id) {
      return res.status(400).json({
        message: "กรุณาระบุ product_id"
      });
    }

    const qty = quantity || 1;

    const result = await cartModel.addToCart(user_id, product_id, qty);

    res.json(result);

  } catch (error) {
    console.log("ADD CART ERROR =", error);
    res.status(500).json({ message: error.message });
  }
};



// ===== ดึง cart =====
exports.getCart = async (req, res) => {
  try {

    const user_id = req.user.user_id;

    const cart = await cartModel.getCartByUser(user_id);

    res.json(cart);

  } catch (error) {
    console.log("GET CART ERROR =", error);
    res.status(500).json({ message: error.message });
  }
};



// ===== อัปเดตจำนวนสินค้า =====
exports.updateQuantity = async (req, res) => {
  try {

    const cart_item_id = req.params.id;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        message: "จำนวนสินค้าต้องมากกว่า 0"
      });
    }

    await cartModel.updateCartQuantity(cart_item_id, quantity);

    res.json({ message: "อัปเดตจำนวนสินค้าแล้ว" });

  } catch (error) {
    console.log("UPDATE CART ERROR =", error);
    res.status(500).json({ message: error.message });
  }
};



// ===== ลบสินค้าออกจาก cart =====
exports.removeItem = async (req, res) => {
  try {

    const cart_item_id = req.params.id;

    await cartModel.removeFromCart(cart_item_id);

    res.json({ message: "ลบสินค้าแล้ว" });

  } catch (error) {
    console.log("REMOVE CART ERROR =", error);
    res.status(500).json({ message: error.message });
  }
};



// ===== ล้าง cart =====
exports.clearCart = async (req, res) => {
  try {

    const user_id = req.user.user_id;

    await cartModel.clearCart(user_id);

    res.json({ message: "ล้างตะกร้าแล้ว" });

  } catch (error) {
    console.log("CLEAR CART ERROR =", error);
    res.status(500).json({ message: error.message });
  }
};

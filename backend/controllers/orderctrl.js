const Order = require("../models/order_model");


// ======================
// สร้าง Order (Checkout)
// ======================
exports.checkout = async (req, res) => {
  try {

    const user_id = req.user.user_id;

    const order_id = await Order.createOrder(user_id);

    res.status(201).json({
      message: "สร้าง Order สำเร็จ",
      order_id
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};



// ======================
// ดึง Order ของ User
// ======================
exports.getMyOrders = async (req, res) => {
  try {

    const user_id = req.user.user_id;

    const orders = await Order.getOrdersByUser(user_id);

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};



// ======================
// ดูรายละเอียด Order
// ======================
exports.getOrderDetail = async (req, res) => {
  try {

    const { id } = req.params;

    const items = await Order.getOrderDetail(id);

    res.json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};



// ======================
// Admin เปลี่ยนสถานะ Order
// ======================
exports.updateOrderStatus = async (req, res) => {
  try {

    const { id } = req.params;
    const { status } = req.body;

    await Order.updateStatus(id, status);

    res.json({
      message: "อัพเดตสถานะสำเร็จ"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

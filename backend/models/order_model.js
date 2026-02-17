const db = require("../config/db");

const Order = {

  // ======================
  // สร้าง Order จาก Cart
  // ======================
  async createOrder(user_id) {

    const conn = await db.getConnection();

    try {

      await conn.beginTransaction();

      // ===== ดึง cart items =====
      const cartItems = await conn.query(`
        SELECT 
          ci.product_id,
          ci.quantity,
          p.price,
          p.stock
        FROM carts c
        JOIN cart_items ci ON c.cart_id = ci.cart_id
        JOIN products p ON ci.product_id = p.product_id
        WHERE c.user_id = ?
      `, [user_id]);

      if (!cartItems || cartItems.length === 0) {
        throw new Error("Cart ว่าง");
      }

      // ===== ตรวจ stock =====
      for (const item of cartItems) {
        if (item.quantity > item.stock) {
          throw new Error("สินค้าไม่พอใน stock");
        }
      }

      // ===== คำนวณ total =====
      let total = 0;

      for (const item of cartItems) {
        total += Number(item.price) * Number(item.quantity);
      }

      // ===== สร้าง order =====
      const orderResult = await conn.query(`
        INSERT INTO orders (user_id, total_price)
        VALUES (?, ?)
      `, [user_id, total]);

      const order_id = orderResult.insertId;

      // ===== เพิ่ม order items + ตัด stock =====
      for (const item of cartItems) {

        await conn.query(`
          INSERT INTO order_items
          (order_id, product_id, quantity, price)
          VALUES (?, ?, ?, ?)
        `, [
          order_id,
          item.product_id,
          item.quantity,
          item.price
        ]);

        await conn.query(`
          UPDATE products
          SET stock = stock - ?
          WHERE product_id = ?
        `, [
          item.quantity,
          item.product_id
        ]);
      }

      // ===== ล้าง cart =====
      await conn.query(`
        DELETE ci FROM cart_items ci
        JOIN carts c ON ci.cart_id = c.cart_id
        WHERE c.user_id = ?
      `, [user_id]);

      await conn.commit();

      return order_id;

    } catch (error) {

      await conn.rollback();
      throw error;

    } finally {

      conn.release();
    }
  },



  // ======================
  // ดึง order ของ user
  // ======================
  async getOrdersByUser(user_id) {

    const rows = await db.query(`
      SELECT *
      FROM orders
      WHERE user_id = ?
      ORDER BY created_at DESC
    `, [user_id]);

    return rows;
  },



  // ======================
  // ดึงรายละเอียด order
  // ======================
  async getOrderDetail(order_id) {

    const rows = await db.query(`
      SELECT 
        oi.*,
        p.product_name,
        p.image_url
      FROM order_items oi
      JOIN products p ON oi.product_id = p.product_id
      WHERE oi.order_id = ?
    `, [order_id]);

    return rows;
  },



  // ======================
  // Admin เปลี่ยน status
  // ======================
  async updateStatus(order_id, status) {

    await db.query(`
      UPDATE orders
      SET status = ?
      WHERE order_id = ?
    `, [status, order_id]);

  }

};

module.exports = Order;

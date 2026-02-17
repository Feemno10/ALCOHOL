const db = require("../config/db");


// ===== หา cart ของ user ถ้าไม่มีให้สร้าง =====
async function getOrCreateCart(user_id) {

  const cart = await db.query(
    "SELECT cart_id FROM carts WHERE user_id = ?",
    [user_id]
  );

  if (cart.length > 0) {
    return cart[0];
  }

  const result = await db.query(
    "INSERT INTO carts (user_id) VALUES (?)",
    [user_id]
  );

  return { cart_id: result.insertId };
}



// ===== เพิ่มสินค้า =====
async function addToCart(user_id, product_id, quantity = 1) {

  if (!quantity || quantity <= 0) {
    throw new Error("Quantity ต้องมากกว่า 0");
  }

  const cart = await getOrCreateCart(user_id);

  const rows = await db.query(
    "SELECT cart_item_id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ?",
    [cart.cart_id, product_id]
  );

  // ⭐ ถ้ามีสินค้าอยู่แล้ว → เพิ่มจำนวน
  if (rows.length > 0) {

    await db.query(
      "UPDATE cart_items SET quantity = quantity + ? WHERE cart_item_id = ?",
      [quantity, rows[0].cart_item_id]
    );

    return { message: "เพิ่มจำนวนสินค้าแล้ว" };
  }

  // ⭐ ถ้ายังไม่มี → Insert ใหม่
  await db.query(
    "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)",
    [cart.cart_id, product_id, quantity]
  );

  return { message: "เพิ่มสินค้าแล้ว" };
}



// ===== ดึง cart =====
async function getCartByUser(user_id) {

  const rows = await db.query(`
    SELECT 
      ci.cart_item_id,
      ci.quantity,
      p.product_id,
      p.product_name,
      p.price,
      p.image_url,
      (ci.quantity * p.price) AS total_price
    FROM carts c
    JOIN cart_items ci ON c.cart_id = ci.cart_id
    JOIN products p ON ci.product_id = p.product_id
    WHERE c.user_id = ?
  `, [user_id]);

  return rows;
}



// ===== อัปเดตจำนวน =====
async function updateCartQuantity(cart_item_id, quantity) {

  if (!quantity || quantity <= 0) {
    throw new Error("Quantity ต้องมากกว่า 0");
  }

  await db.query(
    "UPDATE cart_items SET quantity = ? WHERE cart_item_id = ?",
    [quantity, cart_item_id]
  );

  return { message: "อัปเดตจำนวนสินค้าแล้ว" };
}



// ===== ลบสินค้า =====
async function removeFromCart(cart_item_id) {

  await db.query(
    "DELETE FROM cart_items WHERE cart_item_id = ?",
    [cart_item_id]
  );

  return { message: "ลบสินค้าแล้ว" };
}



// ===== ล้าง cart =====
async function clearCart(user_id) {

  const cart = await db.query(
    "SELECT cart_id FROM carts WHERE user_id = ?",
    [user_id]
  );

  if (cart.length === 0) return { message: "ไม่มี cart" };

  await db.query(
    "DELETE FROM cart_items WHERE cart_id = ?",
    [cart[0].cart_id]
  );

  return { message: "ล้างตะกร้าแล้ว" };
}



module.exports = {
  addToCart,
  getCartByUser,
  updateCartQuantity,
  removeFromCart,
  clearCart
};

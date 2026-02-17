const db = require("../config/db");


// =================
// GET ALL PRODUCTS
// =================
async function getAllProducts() {

  const rows = await db.query(`
    SELECT 
      p.*,
      c.name AS category_name
    FROM products p
    LEFT JOIN categories c
    ON p.category_id = c.category_id
    ORDER BY p.product_id DESC
  `);

  return rows;
}


// =================
// GET PRODUCT BY ID
// =================
async function getProductById(id){

  const rows = await db.query(`
    SELECT * FROM products
    WHERE product_id = ?
  `,[id]);

  return rows[0];
}


// =================
// CREATE PRODUCT
// =================
async function createProduct(data){

  const {
    product_name,
    description,
    price,
    stock,
    category_id,
    image_url
  } = data;

  const result = await db.query(`
    INSERT INTO products
    (product_name, description, price, stock, category_id, image_url)
    VALUES (?, ?, ?, ?, ?, ?)
  `,[
    product_name,
    description,
    price,
    stock,
    category_id,
    image_url
  ]);

  return result.insertId;
}


// =================
// UPDATE PRODUCT
// =================
async function updateProduct(id,data){

  const {
    product_name,
    description,
    price,
    stock,
    category_id,
    image_url
  } = data;

  await db.query(`
    UPDATE products
    SET product_name=?, description=?, price=?, stock=?, category_id=?, image_url=?
    WHERE product_id=?
  `,[
    product_name,
    description,
    price,
    stock,
    category_id,
    image_url,
    id
  ]);
}


// =================
// DELETE PRODUCT
// =================
async function deleteProduct(id){

  await db.query(`
    DELETE FROM products
    WHERE product_id=?
  `,[id]);
}


module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};

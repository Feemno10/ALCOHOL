const db = require("../config/db");

async function getAllCategories() {
  const rows = await db.query(`
    SELECT category_id, name, created_at
    FROM categories
    ORDER BY category_id ASC
  `);

  return rows;
}

async function getCategoryById(id) {
  const rows = await db.query(
    `
    SELECT category_id, name, created_at
    FROM categories
    WHERE category_id = ?
    `,
    [id]
  );

  return rows[0] || null;
}

async function createCategory(data) {
  const { name } = data;

  const result = await db.query(
    `
    INSERT INTO categories (name)
    VALUES (?)
    `,
    [name]
  );

  return result.insertId;
}

async function updateCategory(id, data) {
  const { name } = data;

  await db.query(
    `
    UPDATE categories
    SET name = ?
    WHERE category_id = ?
    `,
    [name, id]
  );
}

async function deleteCategory(id) {
  await db.query(
    `
    DELETE FROM categories
    WHERE category_id = ?
    `,
    [id]
  );
}

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

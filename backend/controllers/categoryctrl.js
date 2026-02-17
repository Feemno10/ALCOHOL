const categoryModel = require("../models/category_model");

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await categoryModel.getAllCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await categoryModel.getCategoryById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "ไม่พบหมวดหมู่" });
    }

    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "กรุณาระบุชื่อหมวดหมู่" });
    }

    const categoryId = await categoryModel.createCategory({ name });

    res.status(201).json({
      message: "เพิ่มหมวดหมู่สำเร็จ",
      category_id: categoryId,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { name } = req.body;

    await categoryModel.updateCategory(req.params.id, { name });

    res.json({ message: "อัปเดตหมวดหมู่สำเร็จ" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    await categoryModel.deleteCategory(req.params.id);

    res.json({ message: "ลบหมวดหมู่สำเร็จ" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

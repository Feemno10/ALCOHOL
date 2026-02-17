const productModel = require("../models/product_model");


// ======================
// GET ALL PRODUCTS
// ======================
exports.getAllProducts = async (req, res) => {
  try {

    const products = await productModel.getAllProducts();

    res.json(products || []);

  } catch (err) {
    console.error("GET PRODUCTS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// ======================
// GET PRODUCT BY ID
// ======================
exports.getProductById = async (req, res) => {
  try {

    const product = await productModel.getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "ไม่พบสินค้า"
      });
    }

    res.json(product);

  } catch (err) {
    console.error("GET PRODUCT BY ID ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// ======================
// CREATE PRODUCT
// ======================
exports.createProduct = async (req, res) => {
  try {

    let {
      product_name,
      description,
      price,
      stock,
      category_id
    } = req.body;


    // ===== แปลง TYPE =====
    price = Number(price);
    stock = Number(stock);
    category_id = Number(category_id);


    // ===== VALIDATION =====
    if (!product_name || isNaN(price)) {
      return res.status(400).json({
        message: "ข้อมูลสินค้าไม่ถูกต้อง"
      });
    }

    if (isNaN(stock)) stock = 0;


    // ===== HANDLE IMAGE =====
    let image_url = null;

    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }


    // ===== SAVE DB =====
    const newId = await productModel.createProduct({
      product_name,
      description: description || null,
      price,
      stock,
      category_id,
      image_url
    });


    res.status(201).json({
      message: "เพิ่มสินค้าสำเร็จ",
      product_id: newId
    });

  } catch (err) {
    console.error("CREATE PRODUCT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// ======================
// UPDATE PRODUCT
// ======================
exports.updateProduct = async (req, res) => {
  try {

    const id = req.params.id;

    const oldProduct = await productModel.getProductById(id);

    if (!oldProduct) {
      return res.status(404).json({
        message: "ไม่พบสินค้า"
      });
    }


    let {
      product_name,
      description,
      price,
      stock,
      category_id
    } = req.body;


    price = Number(price);
    stock = Number(stock);
    category_id = Number(category_id);

    if (isNaN(stock)) stock = 0;


    // ===== HANDLE IMAGE =====
    let image_url = oldProduct.image_url;

    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }


    await productModel.updateProduct(id, {
      product_name,
      description: description || null,
      price,
      stock,
      category_id,
      image_url
    });


    res.json({
      message: "อัปเดตสินค้าสำเร็จ"
    });

  } catch (err) {
    console.error("UPDATE PRODUCT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// ======================
// DELETE PRODUCT
// ======================
exports.deleteProduct = async (req, res) => {
  try {

    const id = req.params.id;

    const product = await productModel.getProductById(id);

    if (!product) {
      return res.status(404).json({
        message: "ไม่พบสินค้า"
      });
    }

    await productModel.deleteProduct(id);

    res.json({
      message: "ลบสินค้าเรียบร้อย"
    });

  } catch (err) {
    console.error("DELETE PRODUCT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

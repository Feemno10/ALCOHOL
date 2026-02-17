const express = require("express");
const router = express.Router();

const productCtrl = require("../controllers/productctrl");

const { verifyToken } = require("../middleware/auth");
const { allowRoles} = require("../middleware/admin");
const upload = require("../middleware/upload");


// Public
router.get("/", productCtrl.getAllProducts);
router.get("/:id", productCtrl.getProductById);


// Admin Only
router.post("/", verifyToken, allowRoles("admin"), upload.single("image"), productCtrl.createProduct);

router.put("/:id", verifyToken, allowRoles("admin"), upload.single("image"), productCtrl.updateProduct);

router.delete("/:id", verifyToken, allowRoles("admin"), productCtrl.deleteProduct);



module.exports = router;

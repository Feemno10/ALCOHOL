const express = require("express");
const router = express.Router();

const categoryCtrl = require("../controllers/categoryctrl");

const { verifyToken } = require("../middleware/auth");
const {  allowRoles } = require("../middleware/admin");


// Public
router.get("/", categoryCtrl.getAllCategories);
router.get("/:id", categoryCtrl.getCategoryById);


// Admin
router.post("/", verifyToken, allowRoles("admin"), categoryCtrl.createCategory);
router.put("/:id", verifyToken, allowRoles("admin"), categoryCtrl.updateCategory);
router.delete("/:id", verifyToken, allowRoles("admin"), categoryCtrl.deleteCategory);
module.exports = router;

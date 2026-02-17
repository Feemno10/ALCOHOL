const express = require("express");
const router = express.Router();

const userCtrl = require("../controllers/userctrl");
const { verifyToken } = require("../middleware/auth");

// โปรไฟล์
router.get("/profile", verifyToken, userCtrl.getProfile);

// แก้ไขโปรไฟล์
router.put("/profile", verifyToken, userCtrl.updateProfile);

// เปลี่ยนรหัสผ่าน
router.put("/change-password", verifyToken, userCtrl.changePassword);

// ลบบัญชี
router.delete("/delete", verifyToken, userCtrl.deleteUser);

module.exports = router;

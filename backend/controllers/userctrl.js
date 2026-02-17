const db = require("../config/db");
const bcrypt = require("bcrypt");


// =====================
// ดึงข้อมูลโปรไฟล์
// =====================
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const [user] = await db.query(
      `SELECT id, email, first_name, last_name, role, created_at
       FROM users
       WHERE id = ?`,
      [userId]
    );

    if (user.length === 0) {
      return res.status(404).json({
        message: "ไม่พบผู้ใช้"
      });
    }

    res.json(user[0]);

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};



// =====================
// แก้ไขข้อมูลโปรไฟล์
// =====================
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { first_name, last_name } = req.body;

    await db.query(
      `UPDATE users
       SET first_name = ?, last_name = ?
       WHERE id = ?`,
      [first_name, last_name, userId]
    );

    res.json({
      message: "อัปเดตโปรไฟล์สำเร็จ"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};



// =====================
// เปลี่ยนรหัสผ่าน
// =====================
exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { old_password, new_password } = req.body;

    if (!old_password || !new_password) {
      return res.status(400).json({
        message: "กรุณากรอกข้อมูลให้ครบ"
      });
    }

    // ดึง password เดิม
    const [user] = await db.query(
      "SELECT password FROM users WHERE id = ?",
      [userId]
    );

    if (user.length === 0) {
      return res.status(404).json({
        message: "ไม่พบผู้ใช้"
      });
    }

    // เช็ครหัสผ่านเดิม
    const isMatch = await bcrypt.compare(
      old_password,
      user[0].password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "รหัสผ่านเดิมไม่ถูกต้อง"
      });
    }

    // เข้ารหัสรหัสใหม่
    const hashedPassword = await bcrypt.hash(new_password, 10);

    await db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashedPassword, userId]
    );

    res.json({
      message: "เปลี่ยนรหัสผ่านสำเร็จ"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};



// =====================
// ลบบัญชีผู้ใช้
// =====================
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.user.id;

    await db.query(
      "DELETE FROM users WHERE id = ?",
      [userId]
    );

    res.json({
      message: "ลบบัญชีสำเร็จ"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

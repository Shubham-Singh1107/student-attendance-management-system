const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    markAttendance,
    getAllAttendance,
    getStudentAttendance
} = require("../controllers/attendanceController");

router.post("/", authMiddleware, markAttendance);
router.get("/", authMiddleware, getAllAttendance);
router.get("/:studentId", authMiddleware, getStudentAttendance);

module.exports = router;
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { addStudent, getAllStudents } = require("../controllers/studentController");

router.post("/", authMiddleware, addStudent);
router.get("/", authMiddleware, getAllStudents);

module.exports = router;
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { addSubject, getAllSubjects } = require("../controllers/subjectController");

router.post("/", authMiddleware, addSubject);
router.get("/", authMiddleware, getAllSubjects);

module.exports = router;
const express = require("express");
const {
  submitQuiz,
  getMyResults
} = require("../controllers/resultController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/submit", protect, submitQuiz);
router.get("/my", protect, getMyResults);

module.exports = router;
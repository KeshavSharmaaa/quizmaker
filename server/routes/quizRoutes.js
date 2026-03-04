const express = require("express");
const {
  createQuiz,
  getAllQuizzes,
  getQuizById
} = require("../controllers/quizController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createQuiz);
router.get("/", getAllQuizzes);
router.get("/:id", getQuizById);

module.exports = router;
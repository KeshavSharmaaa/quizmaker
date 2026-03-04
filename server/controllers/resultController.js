const Quiz = require("../models/Quiz");
const Result = require("../models/Result");

// ✅ Submit Quiz & Calculate Score
exports.submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;

    // Get quiz from DB
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    let score = 0;

    // Compare answers
    quiz.questions.forEach((question, index) => {
      if (question.correctAnswer === answers[index]) {
        score++;
      }
    });

    // Save result
    const result = await Result.create({
      user: req.user.id,
      quiz: quizId,
      score,
      total: quiz.questions.length
    });

    res.json({
      message: "Quiz submitted successfully",
      score,
      total: quiz.questions.length,
      resultId: result._id
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Results of Logged-in User
exports.getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user.id })
      .populate("quiz", "title");

    res.json(results);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const Quiz = require("../models/Quiz");

// ✅ Create Quiz
exports.createQuiz = async (req, res) => {
  try {
    const { title, description, timeLimit, questions } = req.body;

    const quiz = await Quiz.create({
      title,
      description,
      timeLimit,
      questions,
      createdBy: req.user.id
    });

    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Quizzes
exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().select("-questions");
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Single Quiz
exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
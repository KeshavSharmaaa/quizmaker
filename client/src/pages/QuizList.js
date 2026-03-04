import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      const res = await API.get("/quiz");
      setQuizzes(res.data);
    };

    fetchQuizzes();
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>

      {quizzes.map((quiz) => (
        <div key={quiz._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{quiz.title}</h3>
          <p>{quiz.description}</p>
          <p>Time Limit: {quiz.timeLimit} mins</p>
          <button onClick={() => navigate(`/quiz/${quiz._id}`)}>
            Take Quiz
          </button>
        </div>
      ))}
    </div>
  );
}

export default QuizList;
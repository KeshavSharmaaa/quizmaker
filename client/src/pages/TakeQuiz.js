import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await API.get(`/quiz/${id}`);
      setQuiz(res.data);
    };

    fetchQuiz();
  }, [id]);

  const handleOptionClick = (index) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = index;
    setAnswers(updatedAnswers);
  };

  const handleSubmit = async () => {
    const res = await API.post(
      "/result/submit",
      {
        quizId: id,
        answers
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    navigate("/result", { state: res.data });
  };

  if (!quiz) return <p>Loading...</p>;

  const question = quiz.questions[currentQuestion];

  return (
    <div>
      <h2>{quiz.title}</h2>
      <h3>
        Question {currentQuestion + 1} of {quiz.questions.length}
      </h3>

      <p>{question.questionText}</p>

      {question.options.map((option, index) => (
        <div key={index}>
          <button onClick={() => handleOptionClick(index)}>
            {option}
          </button>
        </div>
      ))}

      <br />

      {currentQuestion < quiz.questions.length - 1 ? (
        <button onClick={() => setCurrentQuestion(currentQuestion + 1)}>
          Next
        </button>
      ) : (
        <button onClick={handleSubmit}>Submit Quiz</button>
      )}
    </div>
  );
}

export default TakeQuiz;
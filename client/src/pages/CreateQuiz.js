import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import "../styles/main.css";

function CreateQuiz() {
  const { token } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/quiz",
      {
        title,
        description,
        timeLimit: 10,
        questions: []
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Quiz Created!");
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Create Quiz</h2>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Quiz Title"
              onChange={e => setTitle(e.target.value)}
            />
            <input
              placeholder="Description"
              onChange={e => setDescription(e.target.value)}
            />
            <button className="primary">Create</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default CreateQuiz;
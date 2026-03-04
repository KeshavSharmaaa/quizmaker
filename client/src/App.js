import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateQuiz from "./pages/CreateQuiz";
import QuizList from "./pages/QuizList";
import TakeQuiz from "./pages/TakeQuiz";
import Result from "./pages/Result";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/create"
          element={<ProtectedRoute><CreateQuiz /></ProtectedRoute>}
        />

        <Route
          path="/quizzes"
          element={<ProtectedRoute><QuizList /></ProtectedRoute>}
        />

        <Route
          path="/quiz/:id"
          element={<ProtectedRoute><TakeQuiz /></ProtectedRoute>}
        />

        <Route
          path="/result"
          element={<ProtectedRoute><Result /></ProtectedRoute>}
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
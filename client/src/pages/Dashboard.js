import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthModal from "../components/AuthModal";
import "../styles/main.css";

function Dashboard() {
  const navigate = useNavigate();
  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState("login");

  const openLogin = () => {
    setAuthType("login");
    setShowAuth(true);
  };

  const openRegister = () => {
    setAuthType("register");
    setShowAuth(true);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="card dashboard-card">
          <h2>Dashboard</h2>
          <p>Select what you want to do:</p>

          <div className="dashboard-buttons">
            <button
              className="primary"
              onClick={() => navigate("/create")}
            >
              Create Quiz
            </button>

            <button
              className="secondary"
              onClick={() => navigate("/quizzes")}
            >
              Take Quiz
            </button>
          </div>

          {/* Auth Section */}
          <div className="auth-section">
            <p>Not registered yet?</p>
            <button className="auth-register" onClick={openRegister}>
              Register
            </button>

            <p style={{ marginTop: "10px" }}>Already have an account?</p>
            <button className="auth-login" onClick={openLogin}>
              Login
            </button>
          </div>
        </div>
      </div>

      {showAuth && (
        <AuthModal
          type={authType}
          onClose={() => setShowAuth(false)}
        />
      )}
    </>
  );
}

export default Dashboard;
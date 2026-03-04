import { useState } from "react";
import Navbar from "../components/Navbar";
import AuthModal from "../components/AuthModal";
import "../styles/main.css";

function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState("register");

  const openRegister = () => {
    setAuthType("register");
    setShowAuth(true);
  };

  const openLogin = () => {
    setAuthType("login");
    setShowAuth(true);
  };

  return (
    <>
      <Navbar />

      <div className="hero-section">
        <div className="hero-content">
          <h1>
            Build. Challenge. Win. 🏆
          </h1>

          <p>
            Create powerful quizzes, compete with friends, 
            and test knowledge in a smarter way.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={openRegister}>
              Join Now
            </button>

            <button className="secondary-btn" onClick={openLogin}>
              Take Quiz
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

export default Home;
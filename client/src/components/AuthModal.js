import { useState } from "react";
import "./AuthModal.css";

function AuthModal({ type, onClose }) {
  const [isLogin, setIsLogin] = useState(type === "login");

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="close-btn" onClick={onClose}>×</span>

        <h2>{isLogin ? "Welcome Back 👋" : "Join QuizMaker 🚀"}</h2>

        {!isLogin && (
          <input type="text" placeholder="Full Name" />
        )}

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button className="auth-btn">
          {isLogin ? "Login" : "Register"}
        </button>

        <p className="switch-text">
          {isLogin ? "New user?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Create account" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
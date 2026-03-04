import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/main.css";

function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <h2 onClick={() => navigate("/")} style={{cursor:"pointer"}}>
        QuizMaker
      </h2>

      {token ? (
        <button onClick={() => { logout(); navigate("/"); }}>
          Logout
        </button>
      ) : (
        <button onClick={() => navigate("/login")}>
          Login
        </button>
      )}
    </div>
  );
}

export default Navbar;
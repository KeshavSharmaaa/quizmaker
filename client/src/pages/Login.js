import { useState } from "react";
import AuthModal from "../components/AuthModal";

function Login() {
  const [showModal, setShowModal] = useState(true);

  return (
    <>
      {showModal && (
        <AuthModal
          type="login"
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default Login;
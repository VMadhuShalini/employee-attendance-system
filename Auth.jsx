import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputBox from "../components/InputBox";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleLogin = () => {
    // For now, no validation — just navigate
    navigate("/dashboard");
  };

  const handleRegister = () => {
    // For now, no validation — just navigate
    navigate("/dashboard");
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#74ebd5,#acb6e5)"
    }}>
      <div style={{
        width: "400px",
        padding: "35px",
        borderRadius: "20px",
        background: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
      }}>
        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "space-around", marginBottom: "25px" }}>
          <button
            onClick={() => setIsLogin(true)}
            style={{
              border: "none",
              borderBottom: isLogin ? "3px solid #4a6cff" : "none",
              background: "transparent",
              fontWeight: "bold",
              cursor: "pointer",
              padding: "10px",
              fontSize: "16px"
            }}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            style={{
              border: "none",
              borderBottom: !isLogin ? "3px solid #4a6cff" : "none",
              background: "transparent",
              fontWeight: "bold",
              cursor: "pointer",
              padding: "10px",
              fontSize: "16px"
            }}
          >
            Register
          </button>
        </div>

        {/* Form */}
        {isLogin ? (
          <div>
            <InputBox label="Email" type="email" />
            <InputBox label="Password" type="password" />
            <button style={btnStyle} onClick={handleLogin}>Login</button>
          </div>
        ) : (
          <div>
            <InputBox label="Full Name" type="text" />
            <InputBox label="Email" type="email" />
            <InputBox label="Password" type="password" />
            <InputBox label="Confirm Password" type="password" />
            <button style={btnStyle} onClick={handleRegister}>Register</button>
          </div>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  border: "none",
  borderRadius: "10px",
  background: "#4a6cff",
  color: "white",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s"
};
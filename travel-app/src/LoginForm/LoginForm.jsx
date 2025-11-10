import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginForm.css";

function LoginForm() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (name && password) {
      navigate("/places");
    } else {
      alert("Please fill in both fields!");
    }
  };

  return (
    <div className="loginform-container">
      <h2 className="loginform-title">Login to ExploreWorld</h2>

      <form onSubmit={handleLogin} className="loginform-form">
        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="loginform-input"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="loginform-input"
        />

        <button type="submit" className="loginform-btn">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;

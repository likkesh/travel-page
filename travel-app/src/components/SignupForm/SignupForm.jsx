import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignupForm.css";

function SignupForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (username && email && password) {
      navigate("/places");
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <div className="signup-container">
      <h2 className="signup-title">Create Your ExploreWorld Account</h2>

      <form onSubmit={handleSignup} className="signup-form">
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="signup-input"
        />

        <input
          type="email"
          placeholder="Enter Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="signup-input"
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="signup-input"
        />

        <button type="submit" className="signup-btn">
          Create Account
        </button>
      </form>
    </div>
  );
}

export default SignupForm;

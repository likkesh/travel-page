import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  return (
    <div className="login-container">
      <h2 className="login-heading">Do you already have an account?</h2>

      <div className="login-buttons">
        <Link to="/loginform">
          <button className="yes-btn">Yes, Login</button>
        </Link>

        <Link to="/signupform">
          <button className="no-btn">No, Create Account</button>
        </Link>
      </div>
    </div>
  );
}

export default Login;

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <img src="/logo.png" alt="Travel Logo" className="home-logo" />
      <h1 className="home-title">ExploreWorld</h1>
      <p className="home-tagline">Discover beautiful places around the globe 🌍</p>

      <Link to="/login">
        <button className="home-login-btn">Login</button>
      </Link>
    </div>
  );
}

export default Home;

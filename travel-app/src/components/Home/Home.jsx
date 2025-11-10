import { Link } from "react-router-dom";
import "./Home.css";
import explore from "../../assets/exploretoday1.png";


function Home() {
  return (
    <div className="home-container">
     <img src={explore} alt="Travel Logo" className="home-logo" />

      <h1 className="home-title">ExploreToday</h1>
      <p className="home-tagline">Discover beautiful places around the globe 🌍</p>

      <Link to="/login">
        <button className="home-login-btn">Login</button>
      </Link>
    </div>
  );
}

export default Home;

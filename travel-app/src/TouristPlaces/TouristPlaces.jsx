import "./TouristPlaces.css";

function TouristPlaces() {
  return (
    <div className="places-container">
      <h1 className="places-title">Top Tourist Places 🌏</h1>

      <div className="places-grid">
        <div className="place-card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg"
            alt="Taj Mahal"
          />
          <h3>Taj Mahal</h3>
          <p>Agra, India — One of the Seven Wonders of the World.</p>
        </div>

        <div className="place-card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/02/Baga_Beach_Goa.jpg"
            alt="Goa"
          />
          <h3>Goa Beaches</h3>
          <p>Goa, India — Relax and enjoy the sun and sea.</p>
        </div>

        <div className="place-card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/12/Manali_mountains.jpg"
            alt="Manali"
          />
          <h3>Manali Hills</h3>
          <p>Himachal Pradesh — A paradise for nature and adventure lovers.</p>
        </div>

        <div className="place-card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/0e/Amber_Fort_Jaipur_India.jpg"
            alt="Jaipur"
          />
          <h3>Jaipur Forts</h3>
          <p>Rajasthan — Explore royal architecture and culture.</p>
        </div>
      </div>
    </div>
  );
}

export default TouristPlaces;

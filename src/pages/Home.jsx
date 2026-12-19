import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>Medical Camp Registration Portal</h1>

        <p>
          Your Health, Our Priority. Join our medical camps and take a step
          towards a healthier life.
        </p>

        <Link to="/camp-details" className="hero-btn">
          Explore Medical Camps
        </Link>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Our Medical Camp</h2>

        <p>
          Our Medical Camp Registration Portal helps people explore upcoming
          medical camps and register easily for healthcare services.
        </p>
      </section>

      {/* Available Medical Camps Section */}
      <section className="camps">
        <h2>Available Medical Camps</h2>

        <div className="camp-container">
          <div className="camp-card">
            <h3>General Health Checkup</h3>
            <p>Get basic health screening and consultation.</p>
            <Link to="/camp-details">View Details</Link>
          </div>

          <div className="camp-card">
            <h3>Eye Checkup Camp</h3>
            <p>Get your vision checked by eye care professionals.</p>
            <Link to="/camp-details">View Details</Link>
          </div>

          <div className="camp-card">
            <h3>Dental Checkup Camp</h3>
            <p>Take care of your oral health with dental screening.</p>
            <Link to="/camp-details">View Details</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

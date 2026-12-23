import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}

      <section className="hero">
        <p className="hero-tagline">YOUR HEALTH, OUR PRIORITY</p>

        <h1>
          Quality Healthcare <br />
          Within Your Reach
        </h1>

        <p>
          Discover nearby medical camps, connect with healthcare professionals,
          and take the first step towards a healthier life.
        </p>

        <div className="hero-buttons">
          <Link to="/camp-details" className="hero-btn">
            Explore Camps
          </Link>

          <Link to="/registration" className="hero-btn secondary-btn">
            Register Now
          </Link>
        </div>
      </section>

      {/* About Section */}

      <section className="about">
        <p className="about-tagline">ABOUT US</p>

        <h2>Making Healthcare Accessible to Everyone</h2>

        <p>
          Our Medical Camp Registration Portal makes it easy to discover
          upcoming medical camps and register for healthcare services. We aim to
          connect communities with accessible healthcare opportunities.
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

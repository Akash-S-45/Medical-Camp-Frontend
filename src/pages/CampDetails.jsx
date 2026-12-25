import { Link } from "react-router-dom";

function CampDetails() {
  return (
    <div className="camp-details">
      <div className="details-header">
        <p className="details-tagline">FIND THE RIGHT CARE FOR YOU</p>
        <h1>Upcoming Medical Camps</h1>
        <blockquote>
          Explore our healthcare programs and register for a camp that suits
          your needs.
        </blockquote>
      </div>

      <div className="details-container">
        <div className="details-card">
          <h2>General Health Checkup</h2>
          <p>
            <strong>Date:</strong> 10 January 2027
          </p>
          <p>
            <strong>Location:</strong> T. Nagar, Chennai
          </p>
          <p>
            <strong>Services:</strong> General health screening and
            consultation.
          </p>
          <Link to="/registration">Register Now</Link>
        </div>

        <div className="details-card">
          <h2>Eye Checkup Camp</h2>
          <p>
            <strong>Date:</strong> 17 January 2027
          </p>
          <p>
            <strong>Location:</strong> Anna Nagar, Chennai
          </p>
          <p>
            <strong>Services:</strong> Vision testing and eye consultation.
          </p>
          <Link to="/registration">Register Now</Link>
        </div>

        <div className="details-card">
          <h2>Dental Checkup Camp</h2>
          <p>
            <strong>Date:</strong> 24 January 2027
          </p>
          <p>
            <strong>Location:</strong> Velachery, Chennai
          </p>
          <p>
            <strong>Services:</strong> Dental screening and oral health
            consultation.
          </p>
          <Link to="/registration">Register Now</Link>
        </div>
      </div>
    </div>
  );
}

export default CampDetails;

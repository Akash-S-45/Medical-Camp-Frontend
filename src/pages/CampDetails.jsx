
import { Link } from "react-router-dom";

function CampDetails() {
  return (
    <div className="camp-details">
      <h1>Medical Camp Details</h1>
      <p>Explore our upcoming medical camps.</p>

      <div className="details-container">

        <div className="details-card">
          <h2>General Health Checkup</h2>
          <p><strong>Date:</strong> To be announced</p>
          <p><strong>Location:</strong> To be announced</p>
          <p><strong>Services:</strong> General health screening and consultation.</p>
          <Link to="/registration">Register Now</Link>
        </div>

        <div className="details-card">
          <h2>Eye Checkup Camp</h2>
          <p><strong>Date:</strong> To be announced</p>
          <p><strong>Location:</strong> To be announced</p>
          <p><strong>Services:</strong> Vision testing and eye consultation.</p>
          <Link to="/registration">Register Now</Link>
        </div>

        <div className="details-card">
          <h2>Dental Checkup Camp</h2>
          <p><strong>Date:</strong> To be announced</p>
          <p><strong>Location:</strong> To be announced</p>
          <p><strong>Services:</strong> Dental screening and oral health consultation.</p>
          <Link to="/registration">Register Now</Link>
        </div>

      </div>
    </div>
  );
}

export default CampDetails;


import { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    camp: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);
    console.log(formData);
  }

  return (
    <div className="registration">
      <h1>Medical Camp Registration</h1>
      <p>Register for your preferred medical camp.</p>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label htmlFor="camp">Select Medical Camp</label>
        <select
          id="camp"
          name="camp"
          value={formData.camp}
          onChange={handleChange}
          required
        >
          <option value="">Choose a camp</option>
          <option value="General Health Checkup">
            General Health Checkup
          </option>
          <option value="Eye Checkup Camp">
            Eye Checkup Camp
          </option>
          <option value="Dental Checkup Camp">
            Dental Checkup Camp
          </option>
        </select>

        <button type="submit">
          Submit Registration
        </button>

        {submitted && (
          <p className="success-message" role="status">
            Registration submitted successfully!
          </p>
        )}

      </form>
    </div>
  );
}

export default Registration;

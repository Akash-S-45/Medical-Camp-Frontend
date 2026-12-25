import { toast } from "react-toastify";
import { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    camp: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setSubmitted(false);
  }

  const [isOpen, setIsOpen] = useState(false);

  function handleCampSelect(camp) {
    setFormData({
      ...formData,
      camp: camp,
    });

    setIsOpen(false);
    setSubmitted(false);
  }

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.camp
    ) {
      toast.error("Please fill all the fields!");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      toast.success("Registration successful!");

      console.log(formData);

      setFormData({
        name: "",
        email: "",
        phone: "",
        camp: "",
      });

      setIsSubmitting(false);
    }, 1500);
  }

  return (
    <div className="registration">
      <h1>Medical Camp Registration</h1>
      <p>Register for your preferred medical camp.</p>

      <form onSubmit={handleSubmit} noValidate>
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
        <div className="custom-select">
          <button
            type="button"
            className="select-button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
          >
            {formData.camp || "Choose a camp"}
            <span>{formData.camp ? "" : "▼"}</span>
          </button>

          {isOpen && (
            <div className="select-options">
              {[
                "General Health Checkup",
                "Eye Checkup Camp",
                "Dental Checkup Camp",
              ].map((camp) => (
                <div
                  key={camp}
                  className="select-option"
                  onClick={() => handleCampSelect(camp)}
                >
                  {camp}
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="loader"></span>
              Submitting...
            </>
          ) : (
            "Submit"
          )}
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

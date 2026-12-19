
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="contact">
      <h1>Contact Us</h1>
      <p>Have any questions? Get in touch with us.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          placeholder="Write your message"
          rows="5"
          required
        />

        <button type="submit">Send Message</button>

        {submitted && (
          <p className="success-message" role="status">
            Message submitted successfully!
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;

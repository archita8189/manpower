
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      "New Business Enquiry - Aashra Manpower"
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}`
    );

    window.location.href =
      `mailto:contact@aashramanpower.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact" id="contact">

      <div className="contact-info">
        <p className="contact-tag">LET'S CONNECT</p>

        <h2>
          Let's Build
          <span> Together.</span>
        </h2>

        <p>
          Looking for dependable manpower solutions?
          Tell us about your workforce requirements.
        </p>

        <div className="contact-note">
          AASHRA MANPOWER SOLUTIONS
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          required
        />

        <label>Company Name</label>
        <input
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Your company"
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@company.com"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Your phone number"
          required
        />

        <label>Service Required</label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
        >
          <option value="">Select a service</option>
          <option>Industrial & Factory Manpower</option>
          <option>Warehouse & Logistics Staff</option>
          <option>Payroll Management</option>
        </select>

        <label>Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your requirements"
          rows="4"
        />

        <button type="submit">
          SEND ENQUIRY ↗
        </button>

      </form>
    </section>
  );
}

export default Contact;

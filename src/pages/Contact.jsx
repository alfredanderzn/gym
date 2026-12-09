import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Membership",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const body = `
Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

${form.message}
    `;

    window.location.href = `mailto:info@example.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <style>{`
        .contact-page {
          background: #f1eee8;
          padding: 100px 8%;
          font-family: 'DM Sans', sans-serif;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
        }

        .contact-info h1 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(75px, 10vw, 125px);
          line-height: .85;
          margin: 20px 0;
        }

        .contact-info h1 span { color: #531526; }

        .contact-info p {
          max-width: 400px;
          line-height: 1.9;
          color: #777;
          font-size: 14px;
        }

        .contact-detail {
          margin-top: 35px;
          border-top: 1px solid #d4ccc3;
          padding-top: 20px;
        }

        .contact-detail strong {
          font-size: 11px;
          letter-spacing: 2px;
        }

        .contact-form {
          background: white;
          padding: 40px;
        }

        .contact-form label {
          display: block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          margin: 20px 0 9px;
        }

        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          width: 100%;
          padding: 15px;
          border: 1px solid #ddd6ce;
          background: #f8f6f2;
          font: inherit;
          font-size: 13px;
          outline-color: #531526;
        }

        .contact-form textarea {
          min-height: 130px;
          resize: vertical;
        }

        .contact-form button {
          width: 100%;
          border: 0;
          background: #531526;
          color: white;
          padding: 18px;
          margin-top: 25px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
        }

        @media(max-width: 750px) {
          .contact-layout { grid-template-columns: 1fr; gap: 40px; }
          .contact-form { padding: 25px; }
        }
      `}</style>

      <section className="contact-page">
        <div className="contact-layout">
          <div className="contact-info">
            <div className="home-eyebrow">LET'S CONNECT</div>

            <h1>
              START
              <br />
              SOMETHING
              <br />
              <span>STRONG.</span>
            </h1>

            <p>
              Have questions about memberships, training programs or our
              facilities? Send us a message.
            </p>

            <div className="contact-detail">
              <strong>GENERAL ENQUIRIES</strong>
              <p>info@example.com</p>
            </div>

            <div className="contact-detail">
              <strong>LOCATION</strong>
              <p>Gym address to be confirmed.</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>GET IN TOUCH.</h2>

            <label htmlFor="contact-name">FULL NAME</label>
            <input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />

            <label htmlFor="contact-email">EMAIL ADDRESS</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@email.com"
            />

            <label htmlFor="contact-subject">SUBJECT</label>
            <select
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
            >
              <option>Membership</option>
              <option>Training</option>
              <option>Facilities</option>
              <option>Other</option>
            </select>

            <label htmlFor="contact-message">MESSAGE</label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              placeholder="Tell us what you're looking for..."
            />

            <button type="submit">SEND MESSAGE ↗</button>
          </form>
        </div>
      </section>
    </>
  );
}

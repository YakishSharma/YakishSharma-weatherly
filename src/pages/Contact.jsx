import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="content-page contact-page">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Contact <span>us.</span></h1>
      <p className="lead">Have a question or suggestion? Send a message using the form below.</p>
      <form className="contact-form panel" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={updateField} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={updateField} required />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={updateField} required />
        </div>
        <button className="submit-button" type="submit">Send message</button>
        {submitted && <p className="success" role="status">Thank you. Your message has been received in this demo.</p>}
        <p className="source-note">This demonstration form validates input in the browser; it does not send data to a server.</p>
      </form>
    </section>
  );
}
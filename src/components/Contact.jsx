import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // No backend: opens the visitor's email client with the message prefilled
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`
  }

  return (
    <main className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-text">
          <h1>Contact</h1>
          <p>
            Have a question, an idea for a project, or just want to say hi?
            Reach out using the form or any of the links below.
          </p>
        </div>
      </section>

      {/* Info + Form */}
      <section className="contact-body">
        <div className="contact-info">
          <h2>Get in Touch</h2>

          <div className="contact-block">
            <h3>Email</h3>
            <p>
              <a href="mailto:22lokek@gmail.com">22lokek@gmail.com</a>
            </p>
          </div>

          <div className="contact-block">
            <h3>GitHub</h3>
            <p>
              <a href="https://github.com/EricL22">github.com/EricL22</a>
            </p>
          </div>

          <div className="contact-block">
            <h3>LinkedIn</h3>
            <p>
              <a href="https://www.linkedin.com/in/eric-lok-264a1189">
                linkedin.com/in/eric-lok-264a1189
              </a>
            </p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="6"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </section>
    </main>
  )
}

export default Contact

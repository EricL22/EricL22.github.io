import { useState } from 'react'
import './Contact.css'

const EMAIL = '22lokek@gmail.com'

// To add a contact method, add an entry here.
const links = [
  { label: 'Email', text: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: 'GitHub',
    text: 'github.com/EricL22',
    href: 'https://github.com/EricL22',
    external: true,
  },
  {
    label: 'LinkedIn',
    text: 'linkedin.com/in/eric-lok-264a1189',
    href: 'https://www.linkedin.com/in/eric-lok-264a1189',
    external: true,
  },
]

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // No backend: opens the visitor's email client with the message prefilled
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <main className="ct">
      {/* Hero */}
      <section className="ct-hero">
        <div className="ct-container">
          <p className="ct-eyebrow">Get in Touch</p>
          <h1>Contact</h1>
          <p className="ct-lead">
            Have a question, an idea for a project, or just want to say hi?
            Reach out using the form or any of the links.
          </p>
        </div>
      </section>

      {/* Links + Form */}
      <section className="ct-body">
        <div className="ct-container ct-grid">
          <div className="ct-info">
            <h2>Find me online</h2>

            <ul className="ct-methods">
              {links.map((link) => (
                <li key={link.label} className="ct-method">
                  <h3>{link.label}</h3>
                  <a
                    href={link.href}
                    {...(link.external && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="ct-form" onSubmit={handleSubmit}>
            <h2>Send a message</h2>

            <div className="ct-field">
              <label htmlFor="ct-name">Name</label>
              <input
                id="ct-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ct-field">
              <label htmlFor="ct-email">Email</label>
              <input
                id="ct-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ct-field">
              <label htmlFor="ct-message">Message</label>
              <textarea
                id="ct-message"
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="ct-submit">
              Send Message
            </button>
            <p className="ct-note">
              This opens your email app with the message ready to send.
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Contact

import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="contact-info">
          <span className="section-label">Get in Touch</span>
          <h2>Reserve Your Table</h2>
          <p>Experience the taste of Georgia. Book your table or reach out for private events.</p>
          <div className="contact-details">
            <div className="contact-item">
              <strong>Address</strong>
              <span>12 Rustaveli Avenue, Tbilisi</span>
            </div>
            <div className="contact-item">
              <strong>Phone</strong>
              <span>+995 32 123 45 67</span>
            </div>
            <div className="contact-item">
              <strong>Email</strong>
              <span>hello@georgianhouse.ge</span>
            </div>
            <div className="contact-item">
              <strong>Hours</strong>
              <span>Mon–Sun: 11:00 – 23:00</span>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact-success">
              <h3>Thank You!</h3>
              <p>We'll get back to you shortly.</p>
              <button className="btn btn-primary" onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
              </div>
              <input type="text" placeholder="Number of Guests" required />
              <input type="date" required />
              <textarea rows={4} placeholder="Special Requests" />
              <button type="submit" className="btn btn-primary">Reserve Now</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

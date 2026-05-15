import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Georgian House</h3>
          <p>Authentic Georgian cuisine served with warmth and tradition since 2014.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-links">
          <h4>Follow Us</h4>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">TripAdvisor</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Georgian House. All rights reserved.</p>
      </div>
    </footer>
  )
}

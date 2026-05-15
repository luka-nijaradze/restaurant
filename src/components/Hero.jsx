import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">Welcome to</span>
        <h1 className="hero-title">Georgian House</h1>
        <p className="hero-subtitle">
          Authentic Georgian cuisine in the heart of the city.
          Experience the rich flavors of the Caucasus.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn btn-primary">View Menu</a>
          <a href="#contact" className="btn btn-outline">Reserve a Table</a>
        </div>
      </div>
    </section>
  )
}

import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="about-text">
          <span className="section-label">Our Story</span>
          <h2>Where Tradition Meets Taste</h2>
          <p>
            At Georgian House, we bring the warmth and hospitality of Georgia to your plate.
            Our recipes have been passed down through generations, crafted with love and
            the finest ingredients.
          </p>
          <p>
            From our signature khachapuri to hearty khinkali, every dish tells a story of
            the Caucasus mountains and the vibrant culture of Georgia.
          </p>
          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">12+</span>
              <span className="stat-label">Years of Service</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Authentic Dishes</span>
            </div>
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Happy Guests</span>
            </div>
          </div>
        </div>
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
            alt="Interior of Georgian House restaurant"
          />
        </div>
      </div>
    </section>
  )
}


function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <span className="tag">🍅 MADE FOR STUDENTS</span>

        <h1>
          Eat Healthy.
          <br />
          Spend <span>Smart.</span>
        </h1>

        <p>
          Delicious food doesn't have to be expensive!
          Discover easy recipes, affordable meals and
          healthy eating ideas made especially for students.
        </p>

        <div className="hero-buttons">
          <a href="#recipes" className="main-btn">
            Explore Recipes →
          </a>

          <a href="#about" className="text-btn">
            Discover More
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h2>100+</h2>
            <p>Easy Recipes</p>
          </div>

          <div>
            <h2>₹50</h2>
            <p>Starting Meals</p>
          </div>

          <div>
            <h2>100%</h2>
            <p>Student Friendly</p>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000"
          alt="Healthy food bowl"
        />

        <div className="floating-card">
          <span>🥗</span>
          <div>
            <h4>Eat Better</h4>
            <p>Live Healthier!</p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;

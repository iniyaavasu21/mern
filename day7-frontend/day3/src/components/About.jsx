
function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=900"
          alt="Fresh vegetables and healthy ingredients"
        />
      </div>

      <div className="about-content">
        <span className="tag">ABOUT BUDGETBITES</span>

        <h2>
          Good Food Shouldn't
          Cost a Fortune!
        </h2>

        <p>
          College life is busy, and managing food expenses
          can be difficult. BudgetBites helps students
          discover delicious and affordable food options.
        </p>

        <p>
          Learn simple cooking methods, understand nutrition
          and make smarter food choices without spending
          too much money.
        </p>

        <div className="about-points">
          <p>✓ Affordable everyday recipes</p>
          <p>✓ Simple cooking instructions</p>
          <p>✓ Healthy food choices</p>
          <p>✓ Student-friendly meal ideas</p>
        </div>

        <a href="#recipes" className="main-btn">
          Explore Our Recipes →
        </a>
      </div>

    </section>
  );
}

export default About;

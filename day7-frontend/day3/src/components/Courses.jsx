
function Courses() {

  const recipes = [
    {
      id: 1,
      name: "Healthy Breakfast Bowl",
      price: "₹40",
      category: "Breakfast",
      time: "10 mins",
      image: "photo-1512621776951-a57141f2eefd",
      description: "Fresh vegetables, fruits and healthy ingredients."
    },
    {
      id: 2,
      name: "Vegetable Sandwich",
      price: "₹30",
      category: "Snacks",
      time: "10 mins",
      image: "photo-1528735602780-2552fd46c7af",
      description: "A quick and tasty sandwich for busy students."
    },
    {
      id: 3,
      name: "Healthy Rice Bowl",
      price: "₹50",
      category: "Lunch",
      time: "20 mins",
      image: "photo-1512058564366-18510be2db19",
      description: "A filling rice meal with fresh vegetables."
    },
    {
      id: 4,
      name: "Fruit Salad",
      price: "₹35",
      category: "Healthy",
      time: "5 mins",
      image: "photo-1490474418585-ba9bad8fd0ea",
      description: "A refreshing combination of seasonal fruits."
    },
    {
      id: 5,
      name: "Masala Pasta",
      price: "₹45",
      category: "Dinner",
      time: "15 mins",
      image: "photo-1473093295043-cdd812d0e601",
      description: "Delicious pasta with vegetables and spices."
    },
    {
      id: 6,
      name: "Fresh Smoothie",
      price: "₹25",
      category: "Drinks",
      time: "5 mins",
      image: "photo-1505252585461-04db1eb84625",
      description: "A refreshing drink made with fresh fruits."
    }
  ];

  return (
    <section className="recipes" id="recipes">

      <div className="section-title">
        <span className="tag">TASTY AND AFFORDABLE</span>
        <h2>Explore Our Recipes</h2>
        <p>
          Simple, delicious and budget-friendly meals
          for your everyday college life.
        </p>
      </div>

      <div className="recipe-grid">

        {recipes.map((recipe) => (

          <div className="recipe-card" key={recipe.id}>

            <div className="recipe-image">
              <img
                src={`https://images.unsplash.com/${recipe.image}?w=600`}
                alt={recipe.name}
              />
              <span className="price">{recipe.price}</span>
            </div>

            <div className="recipe-details">

              <span className="category">
                {recipe.category}
              </span>

              <h3>{recipe.name}</h3>

              <p>{recipe.description}</p>

              <div className="recipe-bottom">
                <span>⏱ {recipe.time}</span>
                <a href="#budget">View Details →</a>
              </div>

            </div>
          </div>

        ))}

      </div>

    </section>
  );
}

export default Courses;

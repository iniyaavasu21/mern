
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Budget<span>Bites.</span>
      </a>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#recipes">Recipes</a></li>
        <li><a href="#budget">Budget Meals</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#recipes" className="nav-button">
        Explore Food →
      </a>
    </nav>
  );
}

export default Navbar;

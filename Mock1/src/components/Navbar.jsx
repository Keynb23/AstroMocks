import "./CompStyles.css";

export const Navbar = () => {
  return (
    <nav className="app-navbar">
      <div className="app-navbar-logo">
        <span>AstroMocks</span>
      </div>
      <ul className="app-navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#missions">Missions</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        AASHRA<span>.</span>
        <small>MANPOWER SOLUTIONS</small>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        LET'S TALK ↗
      </a>

    </nav>
  );
}

export default Navbar;

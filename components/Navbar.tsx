export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">

        <a href="/" className="logo-text">
          NIRT
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="/booking" className="nav-button">
          Book a Consultation
        </a>

      </div>
    </header>
  );
}
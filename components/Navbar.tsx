import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">

        <Link href="/" className="logo-text">
          NIRT
        </Link>

        <nav className="nav-links">
          <Link href="/">Home</Link>

          <Link href="/#about">About</Link>

          <Link href="/#services">Services</Link>

          <Link href="/#testimonials">Testimonials</Link>

          <Link href="/#contact">Contact</Link>
        </nav>

        <Link href="/booking" className="nav-button">
          Book a Consultation
        </Link>

      </div>
    </header>
  );
}
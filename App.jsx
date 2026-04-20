import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">My School</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Admissions</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero */}
      <header className="hero">
        
        <h2>Welcome to My School</h2>
        <p>We build bright futures through quality education.</p>
      </header>

      {/* Content */}
      <section className="section">
        <div className="card">
          <h3>About Us</h3>
          <p>We provide a safe and modern learning environment.</p>
        </div>

        <div className="card">
          <h3>Admissions</h3>
          <p>Join our community and start your journey today.</p>
        </div>

        <div className="card">
          <h3>Contact</h3>
          <p>Email: info@myschool.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 My School. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
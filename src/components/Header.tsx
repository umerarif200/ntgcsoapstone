import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import { BsMoon, BsSun } from "react-icons/bs";
import logo from "./logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Apply theme on load
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const Nav = () => (
    <>
      <NavLink className="navlink" to="/">Home</NavLink>
      <NavLink className="navlink" to="/products">Products</NavLink>
      <NavLink className="navlink" to="/about">About</NavLink>
      <NavLink className="navlink" to="/quality">Quality</NavLink>
      <NavLink className="navlink" to="/industries">Industries</NavLink>
      <NavLink className="navlink" to="/contact">Contact</NavLink>
      <NavLink className="navlink" to="/FAQs">FAQs</NavLink>
    </>
  );

  return (
    <header className={`header ${theme}`}>
      <div className="container nav flex">
        {/* Logo & Brand */}
        <Link to="/" className="brands" aria-label="NTGC Powders Inc.">
          <div className="logo">
            <img className="logoh" src={logo} alt="Company Logo" />
          </div>
          <strong className="brand-name">New Tanawal Grinding Company</strong>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navlinks"><Nav /></nav>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label="Toggle Dark/Light Mode"
        >
          {theme === "light" ? <BsMoon /> : <BsSun />}
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-toggle"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <FiMenu />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="container mobile-menu" onClick={() => setOpen(false)}>
          <Nav />
        </div>
      )}

      {/* Theme and Responsive Styles */}
      <style>{`
        :root {
          --bg-color-light: #ffffff;
          --text-color-light: #000000;
          --bg-color-dark: #000000;
          --text-color-dark: #ffffff;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 16px;
        }

        .nav.flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 75px;
        }

        .brands {
          display: flex;
          gap: 8px;
          text-decoration: none;
          align-items: center;
          color: inherit;
        }

        .logo {
          display: flex;
          align-items: center;
        }

        .logoh {
          max-height: 50px;
          width: auto;
        }

        .brand-name {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .navlinks {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .navlink {
          text-decoration: none;
          font-size: 1rem;
          padding: 8px;
          transition: color 0.3s;
        }

        .navlink:hover {
          text-decoration: underline;
        }

        .theme-toggle {
          background: none;
          border: none;
          font-size: 1.4rem;
          cursor: pointer;
          color: inherit;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.6rem;
          cursor: pointer;
          color: inherit;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 16px;
          padding: 16px;
          background-color: inherit;
          border-top: 1px solid rgba(128, 128, 128, 0.2);
        }

        /* Default Theme Colors */
        [data-theme="light"] {
          background-color: var(--bg-color-light);
          color: var(--text-color-light);
        }
        [data-theme="dark"] {
          background-color: var(--bg-color-dark);
          color: var(--text-color-dark);
        }

        /* Header specific theme colors */
        .header.light {
          background-color: var(--bg-color-light);
          color: var(--text-color-light);
        }
        .header.dark {
          background-color: var(--bg-color-dark);
          color: var(--text-color-dark);
        }

        .header.light .navlink {
          color: var(--text-color-light);
        }
        .header.dark .navlink {
          color: var(--text-color-dark);
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          .navlinks {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }

          .mobile-menu {
            display: flex;
          }

          .logoh {
            max-height: 40px; /* Smaller logo for mobile */
          }

          .brand-name {
            font-size: 1rem;
          }

          .nav.flex {
            padding: 0 12px; /* Add padding to prevent touching edges */
          }
        }

        @media (max-width: 480px) {
          .logoh {
            max-height: 32px; /* Even smaller logo for very small screens */
          }

          .brand-name {
            font-size: 0.9rem;
          }

          .theme-toggle {
            font-size: 1.2rem;
          }

          .mobile-toggle {
            font-size: 1.4rem;
          }
        }
      `}</style>
    </header>
  );
}
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Classes", path: "/classes" },
    { name: "Membership", path: "/membership" },
    { name: "Trainers", path: "/trainers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <style>{`
        .nav {
          height: 82px;
          padding: 0 7%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #f1eee8;
          position: relative;
          z-index: 100;
          font-family: 'DM Sans', sans-serif;
        }

        .nav-logo {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 30px;
          font-weight: 900;
          text-decoration: none;
          color: #171615;
        }

        .nav-logo span { color: #531526; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-links a {
          text-decoration: none;
          color: #171615;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .nav-links a.active {
          color: #531526;
        }

        .nav-cta {
          background: #531526;
          color: white !important;
          padding: 15px 22px;
        }

        .nav-toggle {
          display: none;
          border: 0;
          background: transparent;
          font-size: 26px;
          cursor: pointer;
        }

        @media(max-width: 760px) {
          .nav { height: 72px; }

          .nav-toggle { display: block; }

          .nav-links {
            display: none;
            position: absolute;
            top: 72px;
            left: 0;
            width: 100%;
            padding: 30px 7%;
            background: #f1eee8;
            flex-direction: column;
            align-items: stretch;
          }

          .nav-links.open { display: flex; }
        }
      `}</style>

      <nav className="nav">
        <Link to="/" className="nav-logo">
          ATHLETIC<span>.</span>
        </Link>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "×" : "☰"}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/membership"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            JOIN THE CLUB ↗
          </Link>
        </div>
      </nav>
    </>
  );
}

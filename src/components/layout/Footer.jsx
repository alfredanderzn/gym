import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: #35101b;
          color: #f1eee8;
          padding: 65px 8% 25px;
          font-family: 'DM Sans', sans-serif;
        }

        .footer-main {
          display: flex;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
          padding-bottom: 55px;
        }

        .footer-logo {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 38px;
          font-weight: 900;
        }

        .footer-logo span { color: #bd8795; }

        .footer-description {
          max-width: 280px;
          font-size: 13px;
          line-height: 1.8;
          color: #c9aeb5;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .footer-links a {
          color: #f1eee8;
          text-decoration: none;
          font-size: 12px;
        }

        .footer-bottom {
          border-top: 1px solid #70404d;
          padding-top: 25px;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
          font-size: 10px;
          letter-spacing: 1px;
          color: #c9aeb5;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <div className="footer-logo">
              ATHLETIC<span>.</span>
            </div>

            <p className="footer-description">
              A different approach to training. Built through discipline,
              strength and consistency.
            </p>
          </div>

          <div className="footer-links">
            <strong>EXPLORE</strong>
            <Link to="/">Home</Link>
            <Link to="/classes">Classes</Link>
            <Link to="/membership">Membership</Link>
          </div>

          <div className="footer-links">
            <strong>CONNECT</strong>
            <Link to="/trainers">Our trainers</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ATHLETIC CLUB</span>
          <span>TRAIN HARD. LIVE WITH PURPOSE.</span>
        </div>
      </footer>
    </>
  );
}

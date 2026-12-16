export default function Home() {
  return (
    <>
      <style>{`
        .home {
          background: #f1eee8;
          color: #171615;
          font-family: 'DM Sans', sans-serif;
        }

        .home-hero {
          min-height: 700px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 8%;
          color: white;
          background:
            linear-gradient(90deg, rgba(15,12,13,.9), transparent),
            url('/images/img1.png') center/cover;
        }

        .home-hero h1 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(80px, 12vw, 155px);
          line-height: .82;
          margin: 25px 0;
          font-weight: 900;
        }

        .home-hero h1 span { color: #bd8795; }

        .home-eyebrow {
          color: #bd8795;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: 700;
        }

        .home-hero p {
          max-width: 410px;
          line-height: 1.9;
          color: #ddd;
        }

        .home-button {
          display: inline-block;
          background: #531526;
          color: white;
          padding: 18px 25px;
          margin-top: 20px;
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .home-intro {
          padding: 120px 10%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .home-intro h2 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(60px, 8vw, 100px);
          line-height: .9;
          margin: 0;
        }

        .home-intro h2 span { color: #531526; }

        .home-intro p {
          color: #777;
          line-height: 2;
          font-size: 14px;
        }

        .home-feature {
          background: #531526;
          color: white;
          padding: 100px 8%;
        }

        .home-feature h2 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(60px, 9vw, 110px);
          line-height: .85;
        }

        .home-feature img {
          width: 100%;
          height: 480px;
          object-fit: cover;
        }

        .home-bottom {
          padding: 110px 8%;
          background: #171615;
          color: white;
        }

        .home-bottom h2 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(65px, 10vw, 120px);
          line-height: .9;
        }

        .home-bottom span { color: #bd8795; }

        @media(max-width: 700px) {
          .home-hero { min-height: 620px; }
          .home-intro { grid-template-columns: 1fr; padding: 80px 7%; }
          .home-feature { padding: 75px 7%; }
          .home-feature img { height: 300px; }
        }
      `}</style>

      <div className="home">
        <section className="home-hero">
          <div>
            <div className="home-eyebrow">MORE THAN A TRAINING SPACE</div>

            <h1>
              BUILT
              <br />
              THROUGH
              <br />
              <span>DISCIPLINE.</span>
            </h1>

            <p>
              Train with intention. Move with purpose. Build strength beyond the
              ordinary. Your Power. Your Discipline. Your Commitment.
            </p>

            <a href="/classes" className="home-button">
              DISCOVER TRAINING ↗
            </a>
          </div>
        </section>

        <section className="home-intro">
          <h2>
            NOT HERE
            <br />
            TO <span>FIT IN.</span>
          </h2>

          <p>
            We believe that strength is built through consistency. Every session
            is a decision to challenge yourself and move forward. This is more
            than a gym. It is a culture.
          </p>
        </section>

        <section className="home-feature">
          <div className="home-eyebrow">01 / THE EXPERIENCE. </div>
          <h2>
            FIND YOUR
            <br />
            OWN STRENGTH.
          </h2>

          <img src="/images/img2.png" alt="Gym interior" />
        </section>

        <section className="home-bottom">
          <div className="home-eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
          <h2>
            MAKE IT
            <br />
            <span>HAPPEN.</span>
          </h2>

          <a href="/membership" className="home-button">
            EXPLORE MEMBERSHIP ↗
          </a>
        </section>
      </div>
    </>
  );
}

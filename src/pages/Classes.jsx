const classes = [
  {
    number: "01",
    title: "STRENGTH",
    description:
      "Progressive resistance training focused on building strength and muscle.",
    image: "/images/img3.png",
    duration: "60 MIN",
  },
  {
    number: "02",
    title: "CONDITIONING",
    description:
      "Improve endurance, cardiovascular capacity and athletic performance.",
    image: "/images/img4.png",
    duration: "45 MIN",
  },
  {
    number: "03",
    title: "FUNCTIONAL",
    description:
      "Movement-based training designed to challenge your entire body.",
    image: "/images/img5.png",
    duration: "50 MIN",
  },
];

export default function Classes() {
  return (
    <>
      <style>{`
        .classes-page {
          background: #f1eee8;
          padding: 100px 8%;
          font-family: 'DM Sans', sans-serif;
        }

        .classes-heading {
          background: #531526;
          color: white;
          padding: 75px 8%;
          margin: -100px -9.5% 80px;
        }

        .classes-heading h1 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(75px, 12vw, 140px);
          line-height: .85;
          margin: 25px 0;
        }

        .classes-heading p {
          max-width: 430px;
          color: #e3cdd2;
          line-height: 1.8;
        }

        .classes-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 45px 25px;
        }

        .class-item:first-child { grid-row: span 2; }

        .class-item img {
          width: 100%;
          height: 280px;
          object-fit: cover;
        }

        .class-item:first-child img { height: 590px; }

        .class-meta {
          color: #531526;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
          margin-top: 20px;
        }

        .class-item h2 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 45px;
          margin: 10px 0;
        }

        .class-item p {
          color: #777;
          font-size: 13px;
          line-height: 1.8;
          max-width: 400px;
        }

        @media(max-width: 700px) {
          .classes-list { grid-template-columns: 1fr; }
          .class-item:first-child { grid-row: auto; }
          .class-item:first-child img { height: 300px; }
          .classes-heading { margin-bottom: 55px; }
        }
      `}</style>

      <div className="classes-page">
        <header className="classes-heading">
          <div className="home-eyebrow">TRAINING PROGRAMS / 001</div>
          <h1>
            FIND YOUR
            <br />
            DISCIPLINE.
          </h1>
          <p>
            Different goals. Different approaches. One commitment: becoming
            stronger.
          </p>
        </header>

        <div className="classes-list">
          {classes.map((item) => (
            <article className="class-item" key={item.number}>
              <img src={item.image} alt={item.title} />

              <div className="class-meta">
                {item.number} / {item.duration}
              </div>

              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

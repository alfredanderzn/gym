const trainers = [
  {
    name: "JACK FILLS",
    specialty: "STRENGTH BEST COACH",
    image: "/src/assets/images/img1.png",
    number: "01",
  },
  {
    name: "CARLOS BELCAST",
    specialty: "CONDITIONING COACH",
    image: "/src/assets/images/imgtrain2.png",
    number: "02",
  },
  {
    name: "DAVID LAID",
    specialty: "FITNESS COACH",
    image: "/src/assets/images/imgtrain3.png",
    number: "03",
  },
  {
    name: "MATIS MALLIS",
    specialty: "STRENGTH COACH",
    image: "/src/assets/images/imgtrain4.png",
    number: "04",
  },
  {
    name: "GRISHA",
    specialty: "CONDITIONING COACH",
    image: "/src/assets/images/imgtrain5.png",
    number: "05",
  },
  {
    name: "BRAYAN LOPEZ",
    specialty: "FITNESS COACH",
    image: "/src/assets/images/imgtrain6.png",
    number: "06",
  },
];

export default function Trainers() {
  return (
    <>
      <style>{`
        .trainers-page {
          background: #f1eee8;
          padding: 100px 8%;
          font-family: 'DM Sans', sans-serif;
        }

        .trainers-header {
          margin-bottom: 65px;
        }

        .trainers-header h1 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(75px, 11vw, 135px);
          line-height: .85;
          margin: 20px 0;
        }

        .trainers-header p {
          max-width: 430px;
          line-height: 1.8;
          color: #777;
        }

        .trainers-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .trainer-card img {
          width: 100%;
          height: 430px;
          object-fit: cover;
          background: #d6d0c8;
        }

        .trainer-number {
          color: #531526;
          font-size: 11px;
          font-weight: 700;
          margin-top: 20px;
        }

        .trainer-card h2 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 35px;
          margin: 8px 0;
        }

        .trainer-card p {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #8c777d;
        }

        @media(max-width: 800px) {
          .trainers-grid { grid-template-columns: 1fr 1fr; }
        }

        @media(max-width: 520px) {
          .trainers-grid { grid-template-columns: 1fr; }
          .trainer-card img { height: 400px; }
        }
      `}</style>

      <section className="trainers-page">
        <header className="trainers-header">
          <div className="home-eyebrow">THE PEOPLE BEHIND THE PROCESS</div>
          <h1>
            MEET YOUR
            <br />
            COACHES.
          </h1>
          <p>
            Guidance, experience and a commitment to help you reach your
            potential.
          </p>
        </header>

        <div className="trainers-grid">
          {trainers.map((trainer) => (
            <article className="trainer-card" key={trainer.number}>
              <img src={trainer.image} alt={trainer.name} />
              <div className="trainer-number">/ {trainer.number}</div>
              <h2>{trainer.name}</h2>
              <p>{trainer.specialty}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

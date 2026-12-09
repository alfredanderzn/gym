const plans = [
  {
    name: "ESSENTIAL",
    price: "599",
    period: "MONTHLY",
    features: ["Gym floor access", "Locker room access", "Standard equipment"],
  },
  {
    name: "PERFORMANCE",
    price: "899",
    period: "MONTHLY",
    featured: true,
    features: [
      "Unlimited gym access",
      "Group classes",
      "Training assessment",
      "Priority booking",
    ],
  },
  {
    name: "ELITE",
    price: "1,299",
    period: "MONTHLY",
    features: [
      "All Performance benefits",
      "Personal training session",
      "Premium amenities",
      "Exclusive events",
    ],
  },
];

export default function Membership() {
  return (
    <>
      <style>{`
        .membership-page {
          background: #f1eee8;
          padding: 100px 8%;
          font-family: 'DM Sans', sans-serif;
        }

        .membership-header {
          text-align: center;
          margin-bottom: 75px;
        }

        .membership-header h1 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(65px, 10vw, 115px);
          line-height: .9;
          margin: 20px 0;
        }

        .membership-header p {
          color: #777;
          line-height: 1.8;
        }

        .membership-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          align-items: stretch;
        }

        .membership-card {
          padding: 40px 28px;
          border: 1px solid #d6d0c8;
          display: flex;
          flex-direction: column;
        }

        .membership-card.featured {
          background: #531526;
          color: white;
          transform: translateY(-15px);
        }

        .membership-card h2 {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 38px;
        }

        .membership-price {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 65px;
          font-weight: 800;
        }

        .membership-price small {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
        }

        .membership-card ul {
          list-style: none;
          padding: 0;
          margin: 35px 0;
          flex: 1;
        }

        .membership-card li {
          padding: 14px 0;
          border-bottom: 1px solid #a59b9144;
          font-size: 12px;
        }

        .membership-card a {
          display: block;
          text-align: center;
          padding: 17px;
          background: #531526;
          color: white;
          text-decoration: none;
          font-size: 11px;
          font-weight: 700;
        }

        .membership-card.featured a {
          background: #f1eee8;
          color: #531526;
        }

        @media(max-width: 800px) {
          .membership-grid { grid-template-columns: 1fr; }
          .membership-card.featured { transform: none; }
        }
      `}</style>

      <section className="membership-page">
        <header className="membership-header">
          <div className="home-eyebrow">INVEST IN YOURSELF</div>
          <h1>
            YOUR COMMITMENT.
            <br />
            YOUR MEMBERSHIP.
          </h1>
          <p>Choose the experience that matches your ambition.</p>
        </header>

        <div className="membership-grid">
          {plans.map((plan) => (
            <article
              className={`membership-card ${plan.featured ? "featured" : ""}`}
              key={plan.name}
            >
              <div className="home-eyebrow">{plan.name}</div>
              <h2>{plan.name}</h2>

              <div className="membership-price">
                ${plan.price}
                <small> MXN</small>
              </div>

              <small>{plan.period}</small>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>✓ &nbsp; {feature}</li>
                ))}
              </ul>

              <a href="/contact">CHOOSE PLAN ↗</a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

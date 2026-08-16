export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div>
          <span className="section-label">ABOUT NIRT</span>

          <h1>
            Nutrition care that is
            <br />
            personal, practical,
            <br />
            and evidence-based.
          </h1>
        </div>

        <div className="about-copy">
          <p>
            NIRT provides personalised nutrition guidance based on individual
            health needs, lifestyle, goals, and preferences.
          </p>

          <p>
            Our approach focuses on realistic and sustainable changes rather
            than complicated diets or one-size-fits-all plans.
          </p>
        </div>
      </section>

      <section className="about-details">
        <div className="about-logo">
          <img src="/logo.png" alt="NIRT logo" />
        </div>

        <div>
          <span className="section-label">OUR APPROACH</span>

          <h2>Nutrition that fits real life.</h2>

          <p>
            Every person has different needs. NIRT focuses on practical
            nutrition strategies that can become part of your everyday life.
          </p>

          <p>
            Consultations are designed around your individual goals,
            preferences, health history, and lifestyle.
          </p>

          <a href="/booking" className="green-button">
            Book a consultation
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
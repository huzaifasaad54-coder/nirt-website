export default function Services() {
  const services = [
    {
      number: "01",
      title: "Weight Gain",
      text: "Personalised nutrition plans designed to support healthy weight gain through balanced meals, nourishing foods, and sustainable eating habits tailored to your individual needs.",
    },
    {
      number: "02",
      title: "Weight Loss",
      text: "Thoughtfully tailored nutrition strategies to help you achieve a healthier weight while maintaining energy, nourishment, and long-term well-being.",
    },
    {
      number: "03",
      title: "Corporate Wellness",
      text: "Support a healthier, more productive workplace with personalised nutrition and wellness programs designed for you. We provide nutrition strategies that promote better health, energy, and overall well-being.",
    },
  ];

  return (
    <section id="services" className="section services-section">
      <div className="section-inner">

        <p className="section-label green-label">
          SERVICES
        </p>

        <h2 className="section-title">
          Nutrition support designed around your needs.
        </h2>

        <p className="section-text">
          Personalised nutrition guidance designed to support
          your goals, lifestyle, and long-term wellbeing.
        </p>

        <div className="services-grid">

          {services.map((service) => (
            <div
              className="service-card"
              key={service.number}
            >
              <span className="service-number">
                {service.number}
              </span>

              <h3>
                {service.title}
              </h3>

              <p>
                {service.text}
              </p>

              <a
                href="/booking"
                className="service-link"
              >
                Book a consultation →
              </a>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
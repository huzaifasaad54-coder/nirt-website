export default function Services() {
  const services = [
    {
      number: "01",
      title: "Weight Gain",
      text: "Personalised nutrition guidance to support healthy and sustainable weight gain based on your individual needs.",
    },
    {
      number: "02",
      title: "Weight Loss",
      text: "Practical nutrition strategies focused on sustainable lifestyle changes and your personal health goals.",
    },
    {
      number: "03",
      title: "Corporate Wellness",
      text: "Nutrition education, wellness programmes, and practical guidance designed for organisations and teams.",
    },
    {
      number: "04",
      title: "Online Consultation",
      text: "Professional personalised nutrition consultations from wherever you are.",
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
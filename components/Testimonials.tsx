export default function Testimonials() {
  const testimonials = [
    {
      text: "The guidance was practical and easy to follow. I finally feel like I have a sustainable approach to nutrition.",
      name: "Client",
    },
    {
      text: "The personalised support made a huge difference to how I understand my food and health goals.",
      name: "Client",
    },
    {
      text: "Professional, supportive, and focused on realistic changes that fit my lifestyle.",
      name: "Client",
    },
  ];

  return (
    <section id="testimonials" className="section testimonials-section">

      <div className="section-inner">

        <p className="section-label green-label">
          CLIENT EXPERIENCES
        </p>

        <h2 className="section-title">
          Trusted guidance. Personalised care.
        </h2>

        <div className="testimonial-grid">

          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>

              <div className="quote-mark">
                “
              </div>

              <p>
                {testimonial.text}
              </p>

              <strong>
                {testimonial.name}
              </strong>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
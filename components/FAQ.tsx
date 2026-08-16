export default function FAQ() {
  const questions = [
    "Do you provide online consultations?",
    "What happens during a consultation?",
    "Are personalised meal plans included?",
    "Do you work with international clients?",
    "How do follow-up consultations work?",
  ];

  return (
    <section className="section faq-section">

      <div className="faq-inner">

        <div>
          <p className="section-label green-label">
            FAQ
          </p>

          <h2 className="section-title">
            Questions before getting started?
          </h2>
        </div>

        <div className="faq-list">

          {questions.map((question, index) => (
            <div className="faq-item" key={index}>
              <span>{question}</span>
              <span className="faq-plus">+</span>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
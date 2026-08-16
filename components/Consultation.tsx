"use client";

import { useState } from "react";

export default function Consultation() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="booking-page">
      <section className="booking-hero">
        <div className="booking-intro">
          <span className="section-label">NIRT • ONLINE CONSULTATION</span>

          <h1>
            Start your journey
            <br />
            toward better nutrition.
          </h1>

          <p>
            Personalised, evidence-based nutrition guidance designed around
            your health, lifestyle, goals, and everyday life.
          </p>

          <div className="booking-points">
            <div>
              <strong>01</strong>
              <span>Choose your consultation</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Complete your assessment</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Meet with your dietitian</span>
            </div>

            <div>
              <strong>04</strong>
              <span>Receive your personalised plan</span>
            </div>
          </div>
        </div>

        <div className="booking-card">
          <div className="booking-card-top">
            <span>BOOK A CONSULTATION</span>
            <span className="green-dot"></span>
          </div>

          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>

              <h2>Thank you.</h2>

              <p>
                Your consultation request has been received. We will contact
                you with the next available appointment.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>What would you like help with?</label>

                <select required defaultValue="">
                  <option value="" disabled>
                    Select an area
                  </option>

                  <option>Weight Management</option>
                  <option>Clinical Nutrition</option>
                  <option>Family Nutrition</option>
                  <option>Sports Nutrition</option>
                  <option>Women's Health</option>
                  <option>General Nutrition</option>
                </select>
              </div>

              <div className="form-group">
                <label>Tell us a little about your goals</label>

                <textarea
                  placeholder="Tell us what you would like support with..."
                  rows={5}
                />
              </div>

              <button type="submit" className="booking-submit">
                Request a consultation
                <span>→</span>
              </button>
            </form>
          )}

          <p className="booking-note">
            Online consultations available for clients internationally.
          </p>
        </div>
      </section>
    </main>
  );
}
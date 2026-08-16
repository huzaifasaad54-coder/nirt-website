"use client";

import { useState } from "react";
import { createClient } from "@/lib/client";

export default function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase.from("bookings").insert([
      {
        client_name: form.name,
        client_email: form.email,
        client_phone: form.phone,
        service: form.service,
        preferred_date: form.date,
        preferred_time: form.time,
        message: form.message,
        status: "pending",
      },
    ]);

    if (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <main className="booking-page">
        <div className="booking-container">

          <a href="/" className="booking-back">
            ← Back to NIRT
          </a>

          <div className="booking-success">
            <p className="section-label green-label">
              NIRT · CONSULTATION
            </p>

            <h1>
              Booking <span>received.</span>
            </h1>

            <p>
              Thank you for choosing NIRT. Your consultation request
              has been successfully received. We will review your
              request and get back to you shortly.
            </p>

            <a href="/" className="primary-button">
              Back to NIRT
            </a>
          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="booking-page">

      <div className="booking-container">

        {/* BACK */}
        <a href="/" className="booking-back">
          ← Back to NIRT
        </a>

        {/* HEADER */}
        <div className="booking-header">

          <p className="section-label green-label">
            NIRT · CONSULTATION
          </p>

          <h1>
            Book a <span>consultation.</span>
          </h1>

          <p>
            Take the first step towards a healthier and more
            personalised approach to nutrition.
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="booking-form"
        >

          <div className="booking-grid">

            {/* NAME */}
            <div className="booking-field">
              <label htmlFor="name">
                Full name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>

            {/* EMAIL */}
            <div className="booking-field">
              <label htmlFor="email">
                Email address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            {/* PHONE */}
            <div className="booking-field">
              <label htmlFor="phone">
                Phone / WhatsApp
              </label>

              <input
                id="phone"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+92..."
                required
              />
            </div>

            {/* SERVICE */}
            <div className="booking-field">
              <label htmlFor="service">
                What can we help you with?
              </label>

              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option value="Weight Gain">
                  Weight Gain
                </option>

                <option value="Weight Loss">
                  Weight Loss
                </option>

                <option value="Corporate Wellness">
                  Corporate Wellness
                </option>

                <option value="Online Consultation">
                  Online Consultation
                </option>
              </select>
            </div>

            {/* DATE */}
            <div className="booking-field">
              <label htmlFor="date">
                Preferred date
              </label>

              <input
                id="date"
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            {/* TIME */}
            <div className="booking-field">
              <label htmlFor="time">
                Preferred time
              </label>

              <input
                id="time"
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* MESSAGE */}
          <div className="booking-field">
            <label htmlFor="message">
              Tell us a little about your goals
            </label>

            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us anything you'd like us to know..."
              rows={6}
            />
          </div>

          {/* ERROR */}
          {error && (
            <div className="booking-error">
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            className="booking-submit"
            disabled={loading}
          >
            {loading
              ? "Sending request..."
              : "Book a consultation →"}
          </button>

          <p className="booking-note">
            Your information will only be used to arrange your
            consultation with NIRT.
          </p>

        </form>

      </div>

    </main>
  );
}
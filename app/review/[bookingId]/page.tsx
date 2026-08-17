"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/client";
import { useParams } from "next/navigation";

type Booking = {
  id: string;
  client_name: string;
  client_email: string;
  status: string;
};

export default function ReviewPage() {
  const params = useParams();
  const bookingId = params.bookingId as string;

  const [booking, setBooking] = useState<Booking | null>(null);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBooking() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("bookings")
        .select("id, client_name, client_email, status")
        .eq("id", bookingId)
        .single();

      if (error || !data) {
        console.error("BOOKING ERROR:", error);

        setError("We couldn't find this consultation.");
        setLoading(false);
        return;
      }

      if (data.status !== "completed") {
        setError(
          "This review form is available after your consultation has been completed."
        );
        setLoading(false);
        return;
      }

      setBooking(data);
      setName(data.client_name);
      setLoading(false);
    }

    if (bookingId) {
      loadBooking();
    }
  }, [bookingId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!booking) return;

    setSubmitting(true);
    setError("");

    const supabase = createClient();

    const { error } = await supabase.from("reviews").insert([
      {
        booking_id: booking.id,
        name: name,
        review: review,
        rating: rating,
        approved: false,
      },
    ]);

    if (error) {
      console.error("REVIEW ERROR MESSAGE:", error.message);
      console.error("REVIEW ERROR DETAILS:", error.details);
      console.error("REVIEW ERROR HINT:", error.hint);
      console.error("REVIEW ERROR CODE:", error.code);

      setError(
        `Review could not be submitted. ${error.message}`
      );

      setSubmitting(false);
      return;
    }

    setSubmitted(true);
    setSubmitting(false);
  }

  if (loading) {
    return (
      <main className="booking-page">
        <div className="booking-container">
          <p>Checking your consultation...</p>
        </div>
      </main>
    );
  }

  if (error && !booking) {
    return (
      <main className="booking-page">
        <div className="booking-container">

          <a href="/" className="booking-back">
            ← Back to NIRT
          </a>

          <div className="booking-success">

            <p className="section-label green-label">
              NIRT · REVIEW
            </p>

            <h1>
              Review <span>unavailable.</span>
            </h1>

            <p>{error}</p>

            <a href="/" className="primary-button">
              Back to NIRT
            </a>

          </div>

        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="booking-page">
        <div className="booking-container">

          <div className="booking-success">

            <p className="section-label green-label">
              NIRT · THANK YOU
            </p>

            <h1>
              Thank you for <span>your feedback.</span>
            </h1>

            <p>
              Your review has been received and is waiting for
              approval. Once approved, it may appear in the
              NIRT testimonials.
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

        <a href="/" className="booking-back">
          ← Back to NIRT
        </a>

        <div className="booking-header">

          <p className="section-label green-label">
            NIRT · YOUR EXPERIENCE
          </p>

          <h1>
            Share your <span>experience.</span>
          </h1>

          <p>
            Thank you for choosing NIRT. We'd love to hear about
            your experience with us.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="booking-form"
        >

          <div className="booking-field">

            <label htmlFor="name">
              Your name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />

          </div>

          <div className="booking-field">

            <label htmlFor="rating">
              Your rating
            </label>

            <select
              id="rating"
              value={rating}
              onChange={(e) =>
                setRating(Number(e.target.value))
              }
            >
              <option value={5}>★★★★★</option>
              <option value={4}>★★★★☆</option>
              <option value={3}>★★★☆☆</option>
              <option value={2}>★★☆☆☆</option>
              <option value={1}>★☆☆☆☆</option>
            </select>

          </div>

          <div className="booking-field">

            <label htmlFor="review">
              Your experience
            </label>

            <textarea
              id="review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Tell us about your experience..."
              rows={7}
              required
            />

          </div>

          {error && (
            <div className="booking-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="booking-submit"
            disabled={submitting}
          >
            {submitting
              ? "Submitting review..."
              : "Submit Review →"}
          </button>

          <p className="booking-note">
            Your review will be checked before it appears
            on the NIRT website.
          </p>

        </form>

      </div>

    </main>
  );
}
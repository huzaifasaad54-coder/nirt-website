"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Review = {
  id: string;
  name: string;
  review: string;
  rating: number;
};

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadReviews() {
    const { data, error } = await supabase
      .from("reviews")
      .select("id, name, review, rating")
      .eq("approved", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading reviews:", error);
      setLoading(false);
      return;
    }

    setReviews(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadReviews();
  }, []);

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="section-inner">

        <p className="section-label">
          TESTIMONIALS
        </p>

        <h2 className="section-title">
          Real experiences from our clients.
        </h2>

        <p className="section-text">
          Genuine feedback from people who have worked with NIRT.
        </p>

        {loading ? (
          <p className="section-text">
            Loading reviews...
          </p>
        ) : reviews.length > 0 ? (
          <div className="testimonials-grid">
            {reviews.map((item) => (
              <div
                key={item.id}
                className="testimonial-card"
              >
                <div className="testimonial-rating">
                  {"★".repeat(item.rating)}
                  {"☆".repeat(5 - item.rating)}
                </div>

                <p className="testimonial-review">
                  "{item.review}"
                </p>

                <p className="testimonial-name">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="testimonial-placeholder">
            <h3>
              Client testimonials coming soon.
            </h3>

            <p>
              Genuine feedback from our clients will appear here.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
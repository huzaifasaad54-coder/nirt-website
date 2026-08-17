"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/client";
import { useRouter } from "next/navigation";

type Booking = {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  service: string;
  preferred_date: string;
  preferred_time: string;
  message: string | null;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  created_at: string;
};

type Review = {
  id: string;
  name: string;
  review: string;
  rating: number;
  approved: boolean;
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      router.push("/login");
      return;
    }

    setUserEmail(user.email || "");

    await Promise.all([
      loadBookings(),
      loadReviews(),
    ]);

    setLoading(false);
  }

  async function loadBookings() {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("preferred_date", { ascending: true });

    if (error) {
      console.error("LOAD BOOKINGS ERROR:", error);
      return;
    }

    setBookings(data || []);
  }

  async function loadReviews() {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("LOAD REVIEWS ERROR:", error);
      return;
    }

    setReviews(data || []);
  }

  async function updateStatus(
    id: string,
    status: "confirmed" | "completed" | "cancelled"
  ) {
    const { error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("UPDATE ERROR:", error);
      alert(`Update failed:\n${error.message}`);
      return;
    }

    await loadBookings();
  }

  async function approveReview(id: string) {
    const { error } = await supabase
      .from("reviews")
      .update({ approved: true })
      .eq("id", id);

    if (error) {
      console.error("APPROVE REVIEW ERROR:", error);
      alert(`Could not approve review:\n${error.message}`);
      return;
    }

    await loadReviews();
  }

  async function rejectReview(id: string) {
    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("REJECT REVIEW ERROR:", error);
      alert(`Could not reject review:\n${error.message}`);
      return;
    }

    await loadReviews();
  }

  async function removeApproval(id: string) {
    const { error } = await supabase
      .from("reviews")
      .update({ approved: false })
      .eq("id", id);

    if (error) {
      console.error("REMOVE APPROVAL ERROR:", error);
      alert(`Could not remove approval:\n${error.message}`);
      return;
    }

    await loadReviews();
  }

  async function requestReview(bookingId: string) {
    const reviewLink =
      `${window.location.origin}/review/${bookingId}`;

    try {
      await navigator.clipboard.writeText(reviewLink);

      setCopiedId(bookingId);

      setTimeout(() => {
        setCopiedId(null);
      }, 2500);
    } catch {
      alert(`Review link:\n${reviewLink}`);
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  const pending = bookings.filter(
    (booking) => booking.status === "pending"
  );

  const confirmed = bookings.filter(
    (booking) => booking.status === "confirmed"
  );

  const completed = bookings.filter(
    (booking) => booking.status === "completed"
  );

  const cancelled = bookings.filter(
    (booking) => booking.status === "cancelled"
  );

  const pendingReviews = reviews.filter(
    (review) => !review.approved
  );

  if (loading) {
    return (
      <main className="dashboard-loading">
        <p>Loading NIRT dashboard...</p>
      </main>
    );
  }

  return (
    <main className="dashboard-page">

      <header className="dashboard-header">
        <div>
          <a href="/" className="dashboard-logo">
            NIRT
          </a>

          <p className="dashboard-label">
            PRIVATE DASHBOARD
          </p>

          <h1>
            Welcome <span>back.</span>
          </h1>

          <p className="dashboard-email">
            Signed in as {userEmail}
          </p>
        </div>

        <button
          onClick={logout}
          className="dashboard-logout"
        >
          Sign out
        </button>
      </header>

      <section className="dashboard-stats">

        <div className="stat-card">
          <span>Pending</span>
          <strong>{pending.length}</strong>
        </div>

        <div className="stat-card">
          <span>Confirmed</span>
          <strong>{confirmed.length}</strong>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <strong>{completed.length}</strong>
        </div>

        <div className="stat-card">
          <span>Reviews</span>
          <strong>{pendingReviews.length}</strong>
        </div>

      </section>

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <p className="dashboard-label">
              APPOINTMENTS
            </p>

            <h2>
              Consultation requests
            </h2>
          </div>

          <button
            onClick={loadBookings}
            className="refresh-button"
          >
            Refresh
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-dashboard">
            <div>✓</div>

            <h3>
              No bookings yet
            </h3>

            <p>
              New consultation requests will appear here.
            </p>
          </div>
        ) : (
          <div className="booking-list">

            {bookings.map((booking) => (
              <article
                className="dashboard-booking"
                key={booking.id}
              >

                <div className="booking-main">

                  <div className="booking-top">

                    <div>
                      <p className="booking-status-label">
                        {booking.status.toUpperCase()}
                      </p>

                      <h3>
                        {booking.client_name}
                      </h3>
                    </div>

                    <span
                      className={`status-badge ${booking.status}`}
                    >
                      {booking.status}
                    </span>

                  </div>

                  <div className="booking-details">

                    <div>
                      <span>Service</span>
                      <strong>
                        {booking.service}
                      </strong>
                    </div>

                    <div>
                      <span>Date</span>
                      <strong>
                        {booking.preferred_date}
                      </strong>
                    </div>

                    <div>
                      <span>Time</span>
                      <strong>
                        {booking.preferred_time}
                      </strong>
                    </div>

                    <div>
                      <span>Email</span>
                      <strong>
                        {booking.client_email}
                      </strong>
                    </div>

                    {booking.client_phone && (
                      <div>
                        <span>
                          Phone / WhatsApp
                        </span>

                        <strong>
                          {booking.client_phone}
                        </strong>
                      </div>
                    )}

                  </div>

                  {booking.message && (
                    <div className="client-message">
                      <span>
                        Client message
                      </span>

                      <p>
                        {booking.message}
                      </p>
                    </div>
                  )}

                </div>

                {booking.status === "pending" && (
                  <div className="booking-actions">

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "confirmed"
                        )
                      }
                      className="confirm-button"
                    >
                      Confirm
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "cancelled"
                        )
                      }
                      className="cancel-button"
                    >
                      Cancel
                    </button>

                  </div>
                )}

                {booking.status === "confirmed" && (
                  <div className="booking-actions">

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "completed"
                        )
                      }
                      className="confirm-button"
                    >
                      Mark Completed
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "cancelled"
                        )
                      }
                      className="cancel-button"
                    >
                      Cancel
                    </button>

                  </div>
                )}

                {booking.status === "completed" && (
                  <div className="booking-actions">

                    <button
                      onClick={() =>
                        requestReview(booking.id)
                      }
                      className="confirm-button"
                    >
                      {copiedId === booking.id
                        ? "Review Link Copied ✓"
                        : "Request Review"}
                    </button>

                  </div>
                )}

              </article>
            ))}

          </div>
        )}

      </section>

      <section className="dashboard-section">

        <div className="section-heading">

          <div>
            <p className="dashboard-label">
              CLIENT REVIEWS
            </p>

            <h2>
              Review approvals
            </h2>

            <p>
              {pendingReviews.length} review
              {pendingReviews.length === 1
                ? ""
                : "s"} waiting for approval.
            </p>
          </div>

          <button
            onClick={loadReviews}
            className="refresh-button"
          >
            Refresh
          </button>

        </div>

        {reviews.length === 0 ? (

          <div className="empty-dashboard">

            <div>★</div>

            <h3>
              No reviews yet
            </h3>

            <p>
              Customer reviews will appear here.
            </p>

          </div>

        ) : (

          <div className="booking-list">

            {reviews.map((review) => (

              <article
                className="dashboard-booking"
                key={review.id}
              >

                <div className="booking-main">

                  <div className="booking-top">

                    <div>

                      <p className="booking-status-label">
                        {review.approved
                          ? "APPROVED"
                          : "WAITING FOR APPROVAL"}
                      </p>

                      <h3>
                        {review.name}
                      </h3>

                    </div>

                    <span
                      className={`status-badge ${
                        review.approved
                          ? "confirmed"
                          : "pending"
                      }`}
                    >
                      {review.approved
                        ? "Approved"
                        : "Pending"}
                    </span>

                  </div>

                  <div className="booking-details">

                    <div>

                      <span>
                        Rating
                      </span>

                      <strong>
                        {"★".repeat(review.rating)}
                        {"☆".repeat(
                          5 - review.rating
                        )}
                      </strong>

                    </div>

                    <div>

                      <span>
                        Submitted
                      </span>

                      <strong>
                        {new Date(
                          review.created_at
                        ).toLocaleDateString()}
                      </strong>

                    </div>

                  </div>

                  <div className="client-message">

                    <span>
                      Client experience
                    </span>

                    <p>
                      {review.review}
                    </p>

                  </div>

                </div>

                {!review.approved && (
                  <div className="booking-actions">

                    <button
                      onClick={() =>
                        approveReview(review.id)
                      }
                      className="confirm-button"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        rejectReview(review.id)
                      }
                      className="cancel-button"
                    >
                      Reject
                    </button>

                  </div>
                )}

                {review.approved && (
                  <div className="booking-actions">

                    <button
                      onClick={() =>
                        removeApproval(review.id)
                      }
                      className="cancel-button"
                    >
                      Remove Approval
                    </button>

                  </div>
                )}

              </article>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}
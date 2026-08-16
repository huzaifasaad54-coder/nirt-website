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
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");

  const supabase = createClient();

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    setUserEmail(user.email || "");
    loadBookings();
  }

  async function loadBookings() {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("preferred_date", { ascending: true });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    setBookings(data || []);
    setLoading(false);
  }

  async function updateStatus(
    id: string,
    status: "confirmed" | "cancelled"
  ) {
    const { error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    loadBookings();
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

  const cancelled = bookings.filter(
    (booking) => booking.status === "cancelled"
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
          <span>Cancelled</span>
          <strong>{cancelled.length}</strong>
        </div>

        <div className="stat-card">
          <span>Total</span>
          <strong>{bookings.length}</strong>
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

            <h3>No bookings yet</h3>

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
                      <strong>{booking.service}</strong>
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
                        <span>Phone / WhatsApp</span>
                        <strong>
                          {booking.client_phone}
                        </strong>
                      </div>
                    )}

                  </div>

                  {booking.message && (
                    <div className="client-message">
                      <span>Client message</span>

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

              </article>

            ))}

          </div>
        )}

      </section>

    </main>
  );
}
"use client";

import { useParams } from "next/navigation";

export default function ReviewPage() {
  const params = useParams();

  return (
    <main style={{ padding: "40px" }}>
      <h1>Booking Review ✅</h1>

      <p>
        Booking ID: {params.bookingId}
      </p>
    </main>
  );
}
"use client";

export default function About() {
  const handleMeetDietitian = () => {
    window.location.href = "/booking";
  };

  return (
    <section
      id="about"
      style={{
        padding: "120px 6%",
        background: "#ffffff",
        color: "#111111",
        borderTop: "1px solid #e5e7e5",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "100px",
          alignItems: "center",
        }}
      >

        {/* LEFT */}
        <div>
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "5px",
              color: "#2f6f49",
            }}
          >
            ABOUT NIRT
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "clamp(42px, 5vw, 72px)",
              lineHeight: 1.05,
              letterSpacing: "-2px",
              fontWeight: 650,
              maxWidth: "700px",
            }}
          >
            Nutrition care that is personal, practical, and evidence-based.
          </h2>
        </div>

        {/* RIGHT */}
        <div>
          <p
            style={{
              margin: "0 0 32px",
              fontSize: "20px",
              lineHeight: 1.7,
              color: "#4b5563",
              maxWidth: "620px",
            }}
          >
            NIRT provides personalised nutrition guidance based on individual
            health needs, lifestyle, goals, and preferences.
          </p>

          <p
            style={{
              margin: "0 0 36px",
              fontSize: "20px",
              lineHeight: 1.7,
              color: "#4b5563",
              maxWidth: "620px",
            }}
          >
            Our approach focuses on realistic and sustainable changes rather
            than complicated diets or one-size-fits-all plans.
          </p>

          <button
            onClick={handleMeetDietitian}
            style={{
              border: "none",
              background: "#2f6f49",
              color: "#ffffff",
              padding: "16px 30px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#24583a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2f6f49";
            }}
          >
            Meet the dietitian
          </button>
        </div>

      </div>

      {/* MOBILE */}
      <style jsx>{`
        @media (max-width: 800px) {
          section {
            padding: 80px 24px !important;
          }

          section > div {
            grid-template-columns: 1fr !important;
            gap: 50px !important;
          }
        }
      `}</style>

    </section>
  );
}
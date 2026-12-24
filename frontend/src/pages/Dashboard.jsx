const cardStyle = {
  padding: "24px",
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "14px",
};

function Dashboard({ events, registrations }) {
  return (
    <section>
      <p style={{ margin: "0 0 8px", color: "#4f46e5", fontWeight: 700 }}>
        CAMPUS OVERVIEW
      </p>
      <h1 style={{ margin: "0 0 10px", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
        Campus events, together.
      </h1>
      <p style={{ margin: "0 0 28px", color: "#64748b" }}>
        Manage upcoming events and keep track of student registrations.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        <article style={cardStyle}>
          <p style={{ margin: "0 0 10px", color: "#64748b" }}>Total events</p>
          <strong style={{ fontSize: "2.4rem", color: "#3730a3" }}>
            {events.length}
          </strong>
        </article>
        <article style={cardStyle}>
          <p style={{ margin: "0 0 10px", color: "#64748b" }}>
            Total registrations
          </p>
          <strong style={{ fontSize: "2.4rem", color: "#3730a3" }}>
            {registrations.length}
          </strong>
        </article>
      </div>
    </section>
  );
}

export default Dashboard;

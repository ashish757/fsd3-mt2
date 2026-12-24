const cardStyle = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "20px",
  padding: "20px",
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
};

function EventList({ events, onDelete }) {
  if (events.length === 0) {
    return <p style={{ color: "#64748b" }}>No events to display.</p>;
  }

  return (
    <div style={{ display: "grid", gap: "14px" }}>
      {events.map((event) => (
        <article key={event._id} style={cardStyle}>
          <div>
            <p
              style={{
                margin: "0 0 6px",
                color: "#4f46e5",
                fontSize: "0.8rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {event.category}
            </p>
            <h3 style={{ margin: "0 0 8px" }}>{event.title}</h3>
            <p style={{ margin: "0 0 12px", color: "#64748b" }}>
              {event.description}
            </p>
            <p style={{ margin: "4px 0", color: "#475569" }}>
              {event.venue} · {new Date(event.eventDate).toLocaleString()}
            </p>
            <p style={{ margin: "4px 0", color: "#475569" }}>
              Maximum participants: {event.maxParticipants}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onDelete(event._id)}
            aria-label={`Delete ${event.title}`}
            style={{
              flexShrink: 0,
              border: "1px solid #fecaca",
              borderRadius: "8px",
              padding: "9px 12px",
              background: "#fff7f7",
              color: "#b91c1c",
              fontWeight: 700,
            }}
          >
            Delete
          </button>
        </article>
      ))}
    </div>
  );
}

export default EventList;

import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

function Events({
  events,
  searchTerm,
  onSearchChange,
  onSearch,
  onCreateEvent,
  onDeleteEvent,
}) {
  return (
    <section>
      <p style={{ margin: "0 0 8px", color: "#4f46e5", fontWeight: 700 }}>
        EVENT MANAGEMENT
      </p>
      <h1 style={{ margin: "0 0 24px" }}>Manage events</h1>
      <h2 style={{ margin: "0 0 14px" }}>Create an event</h2>
      <EventForm onSubmit={onCreateEvent} />
      <div
        style={{
          display: "flex",
          alignItems: "end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "14px",
          margin: "36px 0 16px",
        }}
      >
        <h2 style={{ margin: 0 }}>Upcoming events</h2>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSearch();
          }}
          style={{ display: "flex", gap: "8px" }}
        >
          <label htmlFor="event-search" style={{ position: "absolute", left: "-10000px" }}>
            Search events by title
          </label>
          <input
            id="event-search"
            type="search"
            placeholder="Search by title"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            style={{
              width: "min(280px, 65vw)",
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              padding: "10px 12px",
            }}
          />
          <button
            type="submit"
            style={{
              border: 0,
              borderRadius: "8px",
              padding: "10px 14px",
              background: "#e0e7ff",
              color: "#3730a3",
              fontWeight: 700,
            }}
          >
            Search
          </button>
        </form>
      </div>
      <EventList events={events} onDelete={onDeleteEvent} />
    </section>
  );
}

export default Events;

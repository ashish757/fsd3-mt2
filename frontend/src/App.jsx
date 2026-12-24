import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import { addEvent, fetchEvents, removeEvent } from "./services/event.service.js";
import {
  createRegistration,
  fetchRegistrations,
} from "./services/registration.service.js";

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const loadData = async () => {
    const [eventData, registrationData] = await Promise.all([
      fetchEvents(),
      fetchRegistrations(),
    ]);
    setEvents(eventData);
    setRegistrations(registrationData);
  };

  useEffect(() => {
    loadData().catch((error) => {
      setErrorMessage(error.message || "Unable to load campus data.");
    });
  }, []);

  const handleSearch = async () => {
    setErrorMessage("");
    try {
      setEvents(await fetchEvents(searchTerm));
    } catch (error) {
      setErrorMessage(error.message || "Unable to search events.");
    }
  };

  const handleCreateEvent = async (eventData) => {
    await addEvent(eventData);
    setSearchTerm("");
    setEvents(await fetchEvents());
  };

  const handleDeleteEvent = async (eventId) => {
    setErrorMessage("");
    try {
      await removeEvent(eventId);
      setEvents(await fetchEvents(searchTerm));
      setRegistrations(await fetchRegistrations());
    } catch (error) {
      setErrorMessage(error.message || "Unable to delete event.");
    }
  };

  const handleCreateRegistration = async (registrationData) => {
    await createRegistration(registrationData);
    setRegistrations(await fetchRegistrations());
  };

  const currentPath = window.location.pathname;
  let page;

  if (currentPath === "/events") {
    page = (
      <Events
        events={events}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearch={handleSearch}
        onCreateEvent={handleCreateEvent}
        onDeleteEvent={handleDeleteEvent}
      />
    );
  } else if (currentPath === "/registrations") {
    page = (
      <Registrations
        events={events}
        registrations={registrations}
        onCreateRegistration={handleCreateRegistration}
      />
    );
  } else {
    page = <Dashboard events={events} registrations={registrations} />;
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        {errorMessage && (
          <p
            role="alert"
            style={{
              margin: "0 0 20px",
              padding: "12px 16px",
              border: "1px solid #fecaca",
              borderRadius: "8px",
              background: "#fff7f7",
              color: "#b91c1c",
            }}
          >
            {errorMessage}
          </p>
        )}
        {page}
      </main>
      <footer
        style={{
          padding: "20px",
          borderTop: "1px solid #e2e8f0",
          background: "#ffffff",
          color: "#64748b",
          textAlign: "center",
          fontSize: "0.9rem",
        }}
      >
        Ashish Raj Singh | Roll Number: &lt;REPLACE_WITH_ROLL_NUMBER&gt;
      </footer>
    </div>
  );
}

export default App;

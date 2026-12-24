import { useState } from "react";

const eventCategories = ["Workshop", "Seminar", "Hackathon", "Competition"];
const initialForm = {
  title: "",
  description: "",
  category: "",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

const inputStyle = {
  width: "100%",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  padding: "11px 12px",
  color: "#172033",
  background: "#ffffff",
};

const labelStyle = {
  display: "grid",
  gap: "7px",
  color: "#334155",
  fontSize: "0.9rem",
  fontWeight: 600,
};

function EventForm({ onSubmit }) {
  const [formData, setFormData] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    setFormData((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }));
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      await onSubmit({
        ...formData,
        maxParticipants: Number(formData.maxParticipants),
      });
      setFormData(initialForm);
      setSuccessMessage("Event created successfully.");
    } catch (error) {
      setErrorMessage(error.message || "Unable to create event.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={submitForm}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
        gap: "18px",
        padding: "24px",
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "14px",
      }}
    >
      <label style={labelStyle}>
        Event title
        <input
          name="title"
          value={formData.title}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={labelStyle}>
        Category
        <select
          name="category"
          value={formData.category}
          onChange={updateField}
          required
          style={inputStyle}
        >
          <option value="">Choose a category</option>
          {eventCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <label style={labelStyle}>
        Venue
        <input
          name="venue"
          value={formData.venue}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={labelStyle}>
        Event date
        <input
          name="eventDate"
          type="datetime-local"
          value={formData.eventDate}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={labelStyle}>
        Maximum participants
        <input
          name="maxParticipants"
          type="number"
          min="1"
          value={formData.maxParticipants}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={{ ...labelStyle, gridColumn: "1 / -1" }}>
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={updateField}
          rows="3"
          required
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </label>
      <div style={{ gridColumn: "1 / -1" }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            border: 0,
            borderRadius: "8px",
            padding: "11px 18px",
            background: "#4f46e5",
            color: "#ffffff",
            fontWeight: 700,
          }}
        >
          {isSubmitting ? "Creating..." : "Create event"}
        </button>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        {successMessage && <p role="status">{successMessage}</p>}
      </div>
    </form>
  );
}

export default EventForm;

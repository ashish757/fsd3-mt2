import { useState } from "react";

const initialForm = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "",
  eventId: "",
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

function RegistrationForm({ events, onSubmit }) {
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
      await onSubmit(formData);
      setFormData(initialForm);
      setSuccessMessage("Registration completed successfully.");
    } catch (error) {
      setErrorMessage(error.message || "Unable to complete registration.");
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
        Student name
        <input
          name="studentName"
          value={formData.studentName}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={labelStyle}>
        Roll number
        <input
          name="rollNumber"
          value={formData.rollNumber}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={labelStyle}>
        Email
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={labelStyle}>
        Department
        <input
          name="department"
          value={formData.department}
          onChange={updateField}
          required
          style={inputStyle}
        />
      </label>
      <label style={{ ...labelStyle, gridColumn: "1 / -1" }}>
        Event
        <select
          name="eventId"
          value={formData.eventId}
          onChange={updateField}
          required
          disabled={events.length === 0}
          style={inputStyle}
        >
          <option value="">Choose an event</option>
          {events.map((event) => (
            <option key={event._id} value={event._id}>
              {event.title} — {event.category}
            </option>
          ))}
        </select>
      </label>
      <div style={{ gridColumn: "1 / -1" }}>
        <button
          type="submit"
          disabled={isSubmitting || events.length === 0}
          style={{
            border: 0,
            borderRadius: "8px",
            padding: "11px 18px",
            background: "#4f46e5",
            color: "#ffffff",
            fontWeight: 700,
          }}
        >
          {isSubmitting ? "Registering..." : "Register student"}
        </button>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        {successMessage && <p role="status">{successMessage}</p>}
      </div>
    </form>
  );
}

export default RegistrationForm;

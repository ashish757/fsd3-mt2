import RegistrationForm from "../components/RegistrationForm.jsx";

const tableCellStyle = {
  padding: "13px 15px",
  borderBottom: "1px solid #e2e8f0",
  textAlign: "left",
  whiteSpace: "nowrap",
};

function Registrations({ events, registrations, onCreateRegistration }) {
  return (
    <section>
      <p style={{ margin: "0 0 8px", color: "#4f46e5", fontWeight: 700 }}>
        STUDENT SIGN-UP
      </p>
      <h1 style={{ margin: "0 0 24px" }}>Registrations</h1>
      <h2 style={{ margin: "0 0 14px" }}>Register for an event</h2>
      <RegistrationForm events={events} onSubmit={onCreateRegistration} />
      <h2 style={{ margin: "36px 0 14px" }}>Registered students</h2>
      {registrations.length === 0 ? (
        <p style={{ color: "#64748b" }}>No student registrations yet.</p>
      ) : (
        <div
          style={{
            overflowX: "auto",
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "#64748b", fontSize: "0.85rem" }}>
                <th scope="col" style={tableCellStyle}>Student</th>
                <th scope="col" style={tableCellStyle}>Roll number</th>
                <th scope="col" style={tableCellStyle}>Email</th>
                <th scope="col" style={tableCellStyle}>Department</th>
                <th scope="col" style={tableCellStyle}>Event</th>
                <th scope="col" style={tableCellStyle}>Category</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((registration) => (
                <tr key={registration._id}>
                  <td style={tableCellStyle}>{registration.studentName}</td>
                  <td style={tableCellStyle}>{registration.rollNumber}</td>
                  <td style={tableCellStyle}>{registration.email}</td>
                  <td style={tableCellStyle}>{registration.department}</td>
                  <td style={tableCellStyle}>
                    {registration.eventId?.title || "Event removed"}
                  </td>
                  <td style={tableCellStyle}>
                    {registration.eventId?.category || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Registrations;

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const readResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Registration request failed");
  }
  return data;
};

export const fetchRegistrations = async () => {
  const response = await fetch(`${apiUrl}/registrations`);
  return readResponse(response);
};

export const createRegistration = async (registrationData) => {
  const response = await fetch(`${apiUrl}/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registrationData),
  });
  return readResponse(response);
};

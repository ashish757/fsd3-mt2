const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const readResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Event request failed");
  }
  return data;
};

export const fetchEvents = async (search = "") => {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  const response = await fetch(`${apiUrl}/events${query}`);
  return readResponse(response);
};

export const addEvent = async (eventData) => {
  const response = await fetch(`${apiUrl}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData),
  });
  return readResponse(response);
};

export const removeEvent = async (eventId) => {
  const response = await fetch(`${apiUrl}/events/${encodeURIComponent(eventId)}`, {
    method: "DELETE",
  });
  return readResponse(response);
};

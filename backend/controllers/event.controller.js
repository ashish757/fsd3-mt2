import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

const eventFields = [
  "title",
  "description",
  "category",
  "venue",
  "eventDate",
  "maxParticipants",
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createEvent = async (request, response) => {
  const body = request.body ?? {};
  const missingFields = eventFields.filter(
    (field) =>
      body[field] === undefined ||
      body[field] === null ||
      body[field] === "",
  );

  if (missingFields.length > 0) {
    return response.status(400).json({
      message: "All event fields are required",
      fields: missingFields,
    });
  }

  const { category, eventDate, maxParticipants } = body;

  if (
    !["Workshop", "Seminar", "Hackathon", "Competition"].includes(category)
  ) {
    return response.status(400).json({ message: "Invalid event category" });
  }

  if (Number.isNaN(Date.parse(eventDate))) {
    return response.status(400).json({ message: "Invalid event date" });
  }

  if (!Number.isInteger(Number(maxParticipants)) || Number(maxParticipants) < 1) {
    return response
      .status(400)
      .json({ message: "Maximum participants must be a positive integer" });
  }

  const event = await Event.create(
    Object.fromEntries(eventFields.map((field) => [field, body[field]])),
  );

  return response.status(201).json(event);
};

export const getAllEvents = async (request, response) => {
  const search = request.query.search;
  if (search !== undefined && typeof search !== "string") {
    return response.status(400).json({ message: "Invalid search query" });
  }

  const query = search
    ? { title: { $regex: escapeRegex(search), $options: "i" } }
    : {};
  const events = await Event.find(query).sort({ eventDate: 1 });

  return response.json(events);
};

export const deleteEvent = async (request, response) => {
  const { id } = request.params;

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ message: "Invalid event ID" });
  }

  const event = await Event.findByIdAndDelete(id);

  if (!event) {
    return response.status(404).json({ message: "Event not found" });
  }

  await Registration.deleteMany({ eventId: event._id });

  return response.json({ message: "Event and registrations deleted" });
};

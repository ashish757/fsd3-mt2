import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

const registrationFields = [
  "studentName",
  "rollNumber",
  "email",
  "department",
  "eventId",
];

export const registerStudent = async (request, response) => {
  const body = request.body ?? {};
  const missingFields = registrationFields.filter(
    (field) =>
      body[field] === undefined ||
      body[field] === null ||
      String(body[field]).trim() === "",
  );

  if (missingFields.length > 0) {
    return response.status(400).json({
      message: "All registration fields are required",
      fields: missingFields,
    });
  }

  if (
    registrationFields
      .filter((field) => field !== "eventId")
      .some((field) => typeof body[field] !== "string")
  ) {
    return response
      .status(400)
      .json({ message: "Student details must be strings" });
  }

  if (!mongoose.isValidObjectId(body.eventId)) {
    return response.status(400).json({ message: "Invalid event ID" });
  }

  const event = await Event.findById(body.eventId);

  if (!event) {
    return response.status(404).json({ message: "Event not found" });
  }

  const studentName = body.studentName.trim();
  const rollNumber = body.rollNumber.trim();
  const email = body.email.trim().toLowerCase();
  const department = body.department.trim();
  const duplicate = await Registration.findOne({
    eventId: event._id,
    $or: [{ rollNumber }, { email }],
  });

  if (duplicate) {
    return response.status(409).json({
      message: "This student is already registered for the event",
    });
  }

  const registration = await Registration.create({
    studentName,
    rollNumber,
    email,
    department,
    eventId: event._id,
  });

  await registration.populate("eventId");

  return response.status(201).json(registration);
};

export const getAllRegistrations = async (request, response) => {
  const registrations = await Registration.find()
    .populate("eventId")
    .sort({ createdAt: -1 });

  return response.json(registrations);
};

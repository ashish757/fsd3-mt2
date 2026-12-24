import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["Workshop", "Seminar", "Hackathon", "Competition"],
      required: true,
    },
    venue: { type: String, required: true },
    eventDate: { type: Date, required: true },
    maxParticipants: { type: Number, required: true },
  },
  { timestamps: true },
);

const Event = mongoose.model("Event", eventSchema);

export default Event;

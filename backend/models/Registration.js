import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    rollNumber: { type: String, required: true },
    email: { type: String, required: true },
    department: { type: String, required: true },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
  },
  { timestamps: true },
);

registrationSchema.index({ rollNumber: 1, eventId: 1 }, { unique: true });

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;

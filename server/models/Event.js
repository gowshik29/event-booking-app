import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    time: { type: String, default: "" },
    venue: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    seats: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);

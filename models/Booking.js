
import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    guestEmails: {
      type: [String],
      default: [],
    },

    notes: {
      type: String,
      default: "",
    },

    meetingDate: {
      type: String,
      required: true,
    },

    meetingTime: {
      type: String,
      required: true,
    },

    timezone: {
      type: String,
      default: "Asia/Dhaka",
    },

    duration: {
      type: Number,
      default: 15,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

BookingSchema.index(
  { meetingDate: 1, meetingTime: 1 },
  { unique: true }
);

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);

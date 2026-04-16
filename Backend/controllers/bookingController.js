// controllers/registration.js

import Registration from "../models/registration.js";
import Event from "../models/events.js";


export const getMyBookings = async (req, res) => {
  try {
    const registrations = await Registration.find({
      user: req.user._id,
      status: "registered", // only active
    })
      .populate("event")
      .sort({ createdAt: -1 });

    res.status(200).json({ registrations });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch registrations" });
  }
};


export const cancelBooking = async (req, res) => {
  try {
    const reg = await Registration.findById(req.params.id);

    if (!reg) {
      return res.status(404).json({ message: "Registration not found" });
    }

    if (reg.status === "cancelled") {
      return res.status(400).json({ message: "Already cancelled" });
    }

    reg.status = "cancelled";
    await reg.save();

    await Event.findByIdAndUpdate(reg.event, {
      $inc: { availableSeats: 1 },
    });

    res.status(200).json({ message: "Registration cancelled" });

  } catch (err) {
    res.status(500).json({ message: "Cancel failed" });
  }
};
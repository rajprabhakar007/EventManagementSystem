import Event from "../models/events.js";
//import Booking from "../models/booking.js";
import User from "../models/users.js";
import Registration from "../models/registration.js"

export const createEvent = async (req, res) => {
  console.log("hi there");

  try {
    console.log(req.user.role);

    if (req.user.role !== "organizer") {
      return res.status(403).json({
        success: false,
        message: "Only organizers can create events",
      });
    }

    const {
      title,
      description,
      date,
      time,
      location,
      category,
      price,
      totalSeats,
    } = req.body;


    const imageUrl = req.file?.path;


    if (
      !title ||
      !description ||
      !date ||
      !time ||
      !location ||
      !category ||
      price === undefined ||
      !totalSeats ||
      !imageUrl // 👈 ADD THIS
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields including image are required",
      });
    }

    const event = await Event.create({
      title,
      description,
      date,
      time,
      location,
      category,
      price,
      totalSeats,
      availableSeats: totalSeats,
      organizer: req.user._id,
      image: imageUrl, 
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event,
    });

  } catch (error) {
    console.error("Create Event Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getMyEvents = async (req, res) => {
    console.log(req.user.role);
  try {

    if (req.user.role !== "organizer") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }


    const events = await Event.find({
      organizer: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: events,
    });

  } catch (error) {
    console.error("Get My Events Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};




export const getEventDetails = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    const registrations = await Registration.find({
      event: req.params.id,
      status: "registered", // 🔥 VERY IMPORTANT
    }).populate("user");

    const attendees = registrations.map((r) => ({
      _id: r._id,
      name: r.user.name,
      email: r.user.email,
      bookedAt: r.createdAt,
    }));

    res.json({ event, attendees });

  } catch (err) {
    res.status(500).json({ message: "Error fetching event" });
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: events,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const registerForEvent = async (req, res) => {
  try {
    const userId = req.user._id;
    const eventId = req.params.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableSeats <= 0) {
      return res.status(400).json({ message: "Event full" });
    }

    // ✅ check active registration only
    const existing = await Registration.findOne({
      user: userId,
      event: eventId,
      status: "registered",
    });

    if (existing) {
      return res.status(400).json({
        message: "Already registered",
      });
    }

    // 🔥 check cancelled registration
    const cancelled = await Registration.findOne({
      user: userId,
      event: eventId,
      status: "cancelled",
    });

    if (cancelled) {
      cancelled.status = "registered";
      await cancelled.save();
    } else {
      await Registration.create({
        user: userId,
        event: eventId,
      });
    }

    // update event
    event.availableSeats -= 1;
    event.registrationsCount += 1;

    await event.save();

    res.status(200).json({
      success: true,
      message: "Registered successfully",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // ✅ Only organizer can delete
    if (
      req.user.role !== "organizer" ||
      event.organizer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }


    // ✅ Delete related registrations
    await Registration.deleteMany({ event: eventId });

    // ✅ Delete event
    await Event.findByIdAndDelete(eventId);

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
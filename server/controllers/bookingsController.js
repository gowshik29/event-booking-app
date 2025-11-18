import Booking from "../models/Booking.js";
import Event from "../models/Event.js";

export const createBooking = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const currentCount = await Booking.countDocuments({ user: userId });
    if (currentCount >= 3) {
      return res
        .status(400)
        .json({ message: "You have booked already." });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.seats <= 0) {
      return res.status(400).json({ message: "No seats left" });
    }

    const existingBooking = await Booking.findOne({
      user: userId,
      event: eventId,
    });
    if (existingBooking) {
      return res
        .status(400)
        .json({ message: "You have booked already." });
    }

    event.seats -= 1;
    await event.save();

    const booking = await Booking.create({ user: userId, event: eventId });
    await booking.populate("event");

    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
};

export const getUserBookings = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const bookings = await Booking.find({ user: userId })
      .populate("event")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

export const deleteBooking = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const bookingId = req.params.id;

    const booking = await Booking.findOne({ _id: bookingId, user: userId });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const event = await Event.findById(booking.event);
    if (event) {
      event.seats += 1;
      await event.save();
    }

    await booking.deleteOne();
    res.json({ message: "Booking cancelled" });
  } catch (error) {
    next(error);
  }
};

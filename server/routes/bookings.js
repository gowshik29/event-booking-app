import express from "express";
import {
  createBooking,
  getUserBookings,
  deleteBooking,
} from "../controllers/bookingsController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, createBooking);
router.get("/", auth, getUserBookings);
router.delete("/:id", auth, deleteBooking);

export default router;


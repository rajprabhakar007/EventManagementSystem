import express from "express";
import { getMyBookings, cancelBooking } from "../controllers/bookingController.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.get("/my", auth, getMyBookings);
router.delete("/cancel/:id", auth, cancelBooking);

export default router;
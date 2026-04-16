import express from "express";
import { getMyEvents, createEvent } from "../controllers/eventController.js";
import { getEventDetails , registerForEvent } from "../controllers/eventController.js";
import auth from "../middlewares/auth.js";
import {
  getAllEvents
} from "../controllers/eventController.js";
const router = express.Router();
import upload from "../middlewares/multer.js";
import { deleteEvent } from "../controllers/eventController.js";

router.get("/getMyEvents", auth, getMyEvents);
router.get("/getAllEvents", auth, getAllEvents);
router.get("/:id", getEventDetails);
//router.get("/:id", auth, getEventById);
router.post("/:id/register", auth, registerForEvent);

router.post("/createEvent", auth, upload.single("image"), createEvent);
router.delete("/delete/:id", auth, deleteEvent);

export default router;
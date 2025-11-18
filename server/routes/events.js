import express from "express";
import { getEvents, getEvent } from "../controllers/eventsController.js";

const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getEvent);

export default router;

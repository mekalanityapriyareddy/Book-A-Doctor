import express from "express";
import {
  bookAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  cancelAppointment,
} from "../controllers/appointmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ MUST HAVE protect FIRST
router.post("/book", protect, bookAppointment);

router.get("/patient", protect, getPatientAppointments);

router.get("/doctor", protect, getDoctorAppointments);

router.put("/cancel/:id", protect, cancelAppointment);

export default router;